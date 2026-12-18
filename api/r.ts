import {calculateAudit} from '../src/lib/engine.js';
import type {Workload} from '../src/lib/engine.js';
import {getReport} from './_lib/db.js';

declare const process:{env:Record<string,string|undefined>};

type Req={query?:Record<string,string|string[]|undefined>;headers:Record<string,string|string[]|undefined>};
type Res={status:(c:number)=>Res;setHeader:(k:string,v:string)=>void;send:(b:string)=>void};

const first=(v:string|string[]|undefined)=>Array.isArray(v)?v[0]:v;
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] as string));
const money=(n:number)=>'$'+Math.round(n).toLocaleString('en-US');

export default async function handler(req:Req,res:Res){
 const id=first(req.query?.id)??'';
 const host=first(req.headers['x-forwarded-host'])??first(req.headers.host)??'';
 const base=process.env.PUBLIC_BASE_URL??`https://${host}`;
 res.setHeader('Content-Type','text/html; charset=utf-8');
 let row=null;
 try{row=await getReport(id);}catch(e){console.error('share page failed:',e instanceof Error?e.message:String(e));}
 if(!row)return res.status(404).send(`<!doctype html><meta charset="utf-8"><title>Report not found</title><body style="font-family:sans-serif;background:#0b1220;color:#e8edf7;padding:40px"><h1>Report not found</h1><p><a style="color:#a6f06c" href="${esc(base)}">Run your own estimate</a></p>`);
 const audit=calculateAudit((row.workloads as Workload[]).map((w,i)=>({...w,id:`w${i}`})));
 const title=`This team could save ${money(row.annual_savings)}/year on LLM costs`;
 const desc=`${money(row.current_monthly)}/mo today → ${money(row.optimized_monthly)}/mo optimized. Free LLM cost estimate, no login.`;
 const lines=audit.lines.map(l=>`<tr><td>${esc(l.workload.label)}</td><td>${esc(l.current.name)} → <b>${esc(l.recommended.name)}</b></td><td style="text-align:right">${money(l.savings)}/mo</td></tr>`).join('');
 res.setHeader('Cache-Control','public, s-maxage=3600');
 return res.status(200).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(base)}/api/og?id=${esc(id)}"><meta property="og:url" content="${esc(base)}/r/${esc(id)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(base)}/api/og?id=${esc(id)}">
<style>body{font-family:system-ui,sans-serif;background:#0b1220;color:#e8edf7;margin:0;padding:32px;max-width:860px;margin:auto}h1{font-size:2rem}.n{display:flex;gap:16px;flex-wrap:wrap}.c{background:#141d30;border:1px solid #253150;border-radius:12px;padding:16px;flex:1;min-width:200px}.c b{display:block;font-size:1.8rem}.g{background:#a6f06c;color:#0b1220}table{width:100%;border-collapse:collapse;margin-top:24px}td{padding:10px;border-bottom:1px solid #253150}a.b{display:inline-block;margin-top:24px;background:#a6f06c;color:#0b1220;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:700}small{color:#9fb0cc}</style></head>
<body><h1>${esc(title)}</h1><div class="n"><div class="c">Current monthly spend<b>${money(row.current_monthly)}</b></div><div class="c">Optimized estimate<b>${money(row.optimized_monthly)}</b></div><div class="c g">Potential annual savings<b>${money(row.annual_savings)}</b></div></div>
<table>${lines}</table><a class="b" href="${esc(base)}">Run your own estimate, free</a>
<p><small>Estimates are directional, not a guarantee of equivalent model quality. Includes a modeled 20% committed-capacity discount. Email and company details are never shown on shared reports.</small></p></body></html>`);
}