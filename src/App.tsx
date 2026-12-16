import {useMemo,useState} from 'react';
import {models,Task,Quality} from './data/models';
import {calculateAudit,Workload} from './lib/engine';
const starter:Workload={id:'w1',label:'Customer support assistant',modelId:'gpt-6.3-astra',requests:40000,inputTokens:3500,outputTokens:500,task:'chat',quality:'balanced',repeatedPrefixPct:55,batchablePct:15};
const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
export default function App(){
 const [rows,setRows]=useState<Workload[]>(()=>{try{return JSON.parse(localStorage.getItem('meterline-workloads')||'null')||[starter]}catch{return [starter]}});
 const [plain,setPlain]=useState('We run a customer support assistant with around 40,000 requests monthly. Each request has about 3,500 input tokens and 500 output tokens. It uses a long repeated system prompt. About 15% can run overnight.');
 const [notice,setNotice]=useState(''); const [email,setEmail]=useState('');
 const audit=useMemo(()=>calculateAudit(rows),[rows]);
 const update=(patch:Partial<Workload>)=>{const next=rows.map((r,i)=>i===0?{...r,...patch}:r);setRows(next);localStorage.setItem('meterline-workloads',JSON.stringify(next));};
 const add=()=>{const next=[...rows,{...starter,id:crypto.randomUUID(),label:`Workload ${rows.length+1}`}];setRows(next);localStorage.setItem('meterline-workloads',JSON.stringify(next));};
 const remove=(id:string)=>{const next=rows.filter(r=>r.id!==id);setRows(next);localStorage.setItem('meterline-workloads',JSON.stringify(next));};
 const parse=()=>{const req=plain.match(/([\d,]+)\s*(?:requests|calls|chats)/i);const inp=plain.match(/([\d,]+)\s*input tokens/i);const out=plain.match(/([\d,]+)\s*output tokens/i);if(!req||!inp||!out){setNotice('Could not safely infer all token counts. Please enter them in the editable form below. AI intake API is not configured yet.');return;}update({requests:Number(req[1].replaceAll(',','')),inputTokens:Number(inp[1].replaceAll(',','')),outputTokens:Number(out[1].replaceAll(',',''))});setNotice('Extracted numeric fields using the local demo parser. Review every field before relying on the estimate.');};
 return <main>
  <nav><div className="brand"><span className="mark">M</span> meterline</div><span className="navtag">LLM COST OPTIMIZER</span></nav>
  <section className="hero"><div className="eyebrow">YOUR LLM BILL, DECODED</div><h1>Spend less on tokens.<br/><em>Keep the quality.</em></h1><p>Find practical savings across models, prompt caching and batch workloads — before your next API invoice lands.</p><div className="trust">No login required <b>·</b> Deterministic cost math <b>·</b> Editable assumptions</div></section>
  <section className="workspace">
   <div className="sectionhead"><div><div className="eyebrow">01 / YOUR WORKLOAD</div><h2>What are you running?</h2></div><button className="secondary" onClick={add}>＋ Add workload</button></div>
   <div className="intake"><label>Describe it in plain English <span>AI-assisted intake placeholder</span></label><textarea value={plain} onChange={e=>setPlain(e.target.value)}/><button onClick={parse} className="secondary">Extract details →</button>{notice&&<p className="notice">{notice}</p>}</div>
   {rows.map((r,i)=><div className="workcard" key={r.id}><div className="cardtop"><b>Workload {i+1}</b>{rows.length>1&&<button className="remove" onClick={()=>remove(r.id)}>Remove</button>}</div>
    <div className="fields">
     <label>Workload name<input value={r.label} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,label:e.target.value}:x))}/></label>
     <label>Current model<select value={r.modelId} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,modelId:e.target.value}:x))}>{models.map(m=><option key={m.id} value={m.id}>{m.provider} · {m.name}</option>)}</select></label>
     <label>Requests / month<input type="number" min="1" value={r.requests} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,requests:+e.target.value}:x))}/></label>
     <label>Input tokens / request<input type="number" min="0" value={r.inputTokens} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,inputTokens:+e.target.value}:x))}/></label>
     <label>Output tokens / request<input type="number" min="0" value={r.outputTokens} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,outputTokens:+e.target.value}:x))}/></label>
     <label>Task type<select value={r.task} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,task:e.target.value as Task}:x))}>{[['chat','Chat'],['classification','Classification / extraction'],['summarisation','Summarisation'],['code','Code generation'],['rag','RAG / Q&A'],['agentic','Agentic / multi-step']].map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label>
     <label>Quality requirement<select value={r.quality} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,quality:e.target.value as Quality}:x))}><option value="frontier">Must stay frontier</option><option value="balanced">Good enough is fine</option><option value="economy">Cheapest that works</option></select></label>
     <label>Repeated input prefix: {r.repeatedPrefixPct}%<input type="range" min="0" max="100" value={r.repeatedPrefixPct} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,repeatedPrefixPct:+e.target.value}:x))}/></label>
     <label>Batchable requests: {r.batchablePct}%<input type="range" min="0" max="100" value={r.batchablePct} onChange={e=>setRows(rs=>rs.map(x=>x.id===r.id?{...x,batchablePct:+e.target.value}:x))}/></label>
    </div></div>)}
   <div className="sectionhead resultshead"><div><div className="eyebrow">02 / YOUR RESULTS</div><h2>Your savings opportunity</h2></div><span className="live">● LIVE ESTIMATE</span></div>
   <div className="metrics"><div className="metric"><span>Current monthly spend</span><strong>{money(audit.currentMonthly)}</strong></div><div className="metric"><span>Optimized estimate*</span><strong>{money(audit.optimizedMonthly)}</strong></div><div className="metric highlight"><span>Potential annual savings</span><strong>{money(audit.annualSavings)}</strong></div></div>
   <div className="resultgrid"><div className="panel"><h3>Recommendations by workload</h3>{audit.lines.map(l=><div className="recommend" key={l.workload.id}><div><b>{l.workload.label}</b><p>{l.current.name} → <strong>{l.recommended.name}</strong></p><small>{l.reason}</small></div><strong className="saving">{money(l.savings)}/mo</strong></div>)}</div>
   <div className="panel"><h3>Where savings come from</h3>{audit.leverTotals.map(x=><div className="lever" key={x.name}><span>{x.name}</span><b>{money(x.savings)}</b><div className="bar"><i style={{width:`${audit.currentMonthly?Math.min(100,x.savings/audit.currentMonthly*100):0}%`}}/></div></div>)}<p className="fine">*Includes modeled 20% Meterline committed-capacity discount as a separate commercial scenario. Confirm eligibility and commitment terms.</p></div></div>
   {audit.monthlySavings>1000?<div className="meterline"><b>Saving over $1,000/month?</b><p>Meterline may help capture additional savings through committed-use API capacity and routing.</p><a href="mailto:hello@meterline.example">Discuss committed capacity →</a></div>:audit.monthlySavings<50?<div className="honest">Your current setup appears relatively efficient. We won't invent savings. Sign up for price-change alerts when backend signup is enabled.</div>:null}
   <div className="panel options"><h3>Top model options</h3>{audit.lines.map(l=><div key={l.workload.id}><b>{l.workload.label}</b><div className="optionrow">{l.options.map(m=><div className="option" key={m.id}><span>{m.provider}</span><b>{m.name}</b><small>{m.tier} tier · ${m.input} input / ${m.output} output per 1M tokens</small></div>)}</div></div>)}</div>
   <div className="panel lead"><div><div className="eyebrow">SAVE YOUR REPORT</div><h3>Keep this analysis handy.</h3><p>Email capture will be connected to the production backend before submission.</p></div><form onSubmit={e=>{e.preventDefault();setNotice('Demo only: configure Supabase and Resend environment variables to store and email reports.');}}><input type="email" required placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/><button>Save report →</button></form></div>
   <p className="disclaimer">Estimates are directional, not a guarantee of equivalent model quality. Prices and benchmark tiers must be verified against official provider pages before production use. Run your own task-specific evaluation before changing production traffic.</p>
  </section>
  <footer>© 2026 Meterline · Built for teams shipping with LLMs</footer>
 </main>;
}
