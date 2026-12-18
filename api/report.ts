import {z} from 'zod';
import {calculateAudit} from '../src/lib/engine.js';
import {IntakeSchema} from '../src/lib/intake.js';
import {insert} from './_lib/db.js';

declare const process:{env:Record<string,string|undefined>};

type Req={method?:string;headers:Record<string,string|string[]|undefined>;body?:unknown;socket?:{remoteAddress?:string}};
type Res={status:(c:number)=>Res;json:(b:unknown)=>void};

const Body=z.object({
 workloads:IntakeSchema.shape.workloads,
 email:z.string().email().max(200).optional(),
 company:z.string().max(100).optional(),
 role:z.string().max(100).optional(),
 spendBand:z.string().max(40).optional(),
 intent:z.enum(['report','price-alert']).default('report')
});

const PER_IP_PER_HOUR=10;
const hits=new Map<string,number[]>();
const first=(v:string|string[]|undefined)=>Array.isArray(v)?v[0]:v;
const clientIp=(req:Req)=>(first(req.headers['x-forwarded-for'])?.split(',')[0]??req.socket?.remoteAddress??'unknown').trim();
const limited=(ip:string)=>{const now=Date.now();const r=(hits.get(ip)??[]).filter(t=>now-t<3_600_000);if(r.length>=PER_IP_PER_HOUR)return true;r.push(now);hits.set(ip,r);return false;};

async function sendEmail(to:string,link:string,annual:number):Promise<boolean>{
 const key=process.env.RESEND_API_KEY;
 if(!key)return false;
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
  body:JSON.stringify({from:process.env.EMAIL_FROM??'Meterline <onboarding@resend.dev>',to:[to],subject:'Your Meterline LLM cost report',
   html:`<p>Your report: <a href="${encodeURI(link)}">${encodeURI(link)}</a></p><p>Estimated annual savings: $${Math.round(annual).toLocaleString('en-US')}</p><p>Estimates are directional. Verify prices and test quality before switching models.</p>`})});
 if(!r.ok){console.error('resend failed:',r.status,(await r.text()).slice(0,200));return false;}
 return true;
}

export default async function handler(req:Req,res:Res){
 if(req.method!=='POST')return res.status(405).json({ok:false,message:'Use POST.'});
 if(limited(clientIp(req)))return res.status(429).json({ok:false,message:'Too many requests. Try again later.'});
 const raw=typeof req.body==='string'?(()=>{try{return JSON.parse(req.body as string);}catch{return null;}})():req.body;
 const parsed=Body.safeParse(raw);
 if(!parsed.success)return res.status(400).json({ok:false,message:'Please check the form and try again.'});
 const b=parsed.data;
 try{
  const audit=calculateAudit(b.workloads.map((w,i)=>({...w,id:`w${i}`})));
  const id=crypto.randomUUID().replace(/-/g,'').slice(0,10);
  await insert('reports',{id,workloads:b.workloads,current_monthly:audit.currentMonthly,optimized_monthly:audit.optimizedMonthly,annual_savings:audit.annualSavings});
  if(b.email)await insert('leads',{report_id:id,email:b.email,company:b.company??null,role:b.role??null,spend_band:b.spendBand??null,intent:b.intent});
  const host=first(req.headers['x-forwarded-host'])??first(req.headers.host)??'';
  const base=process.env.PUBLIC_BASE_URL??`https://${host}`;
  const link=`${base}/r/${id}`;
  const emailSent=b.email?await sendEmail(b.email,link,audit.annualSavings):false;
  return res.status(200).json({ok:true,id,url:link,emailSent});
 }catch(e){
  console.error('report failed:',e instanceof Error?e.message:String(e));
  return res.status(500).json({ok:false,message:'Could not save the report. Please try again.'});
 }
}