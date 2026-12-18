import {ImageResponse} from '@vercel/og';
import {getReport} from './_lib/db.js';

export const config={runtime:'edge'};

const money=(n:number)=>'$'+Math.round(n).toLocaleString('en-US');
const el=(type:string,style:Record<string,string|number>,children:unknown)=>({type,props:{style,children}});

export default async function handler(req:Request){
 const id=new URL(req.url).searchParams.get('id')??'';
 let annual=0,current=0,optimized=0;
 try{
  const row=await getReport(id);
  if(row){annual=Number(row.annual_savings);current=Number(row.current_monthly);optimized=Number(row.optimized_monthly);}
 }catch{/* fall back to a generic card */}
 const tree=el('div',{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',background:'#0b1220',color:'#e8edf7',padding:64},[
  el('div',{fontSize:34,color:'#a6f06c',display:'flex'},'meterline · LLM cost optimizer'),
  el('div',{display:'flex',flexDirection:'column'},[
   el('div',{fontSize:40,color:'#9fb0cc',display:'flex'},'Potential annual savings'),
   el('div',{fontSize:140,fontWeight:700,color:'#a6f06c',display:'flex'},annual>0?money(annual):'See yours')
  ]),
  el('div',{fontSize:34,color:'#9fb0cc',display:'flex'},current>0?`${money(current)}/mo today → ${money(optimized)}/mo optimized`:'Free LLM cost estimate, no login')
 ]);
 return new ImageResponse(tree as never,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=3600'}});
}