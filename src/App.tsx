import {useEffect,useMemo,useState} from 'react';
import {models,Task,Quality} from './data/models';
import {calculateAudit,Workload} from './lib/engine';
const starter:Workload={id:'w1',label:'Customer support assistant',modelId:'gpt-6.3-astra',requests:40000,inputTokens:3500,outputTokens:500,task:'chat',quality:'balanced',repeatedPrefixPct:55,batchablePct:15};
type Draft=Workload&{inferred:string[]};
type Saved={url:string;emailSent:boolean;withEmail:boolean};
class IntakeError extends Error{}
const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
const loadRows=():Workload[]=>{try{const v=JSON.parse(localStorage.getItem('meterline-workloads')||'null');return Array.isArray(v)&&v.length?v:[starter]}catch{return [starter]}};
const taskOpts:[Task,string][]=[['chat','Chat'],['classification','Classification / extraction'],['summarisation','Summarisation'],['code','Code generation'],['rag','RAG / Q&A'],['agentic','Agentic / multi-step']];
const flag=(d:Draft,k:string)=>d.inferred.includes(k)?<em className="inferred">inferred</em>:null;
export default function App(){
 const [rows,setRows]=useState<Workload[]>(loadRows);
 const [plain,setPlain]=useState('We run a customer support assistant with around 40,000 requests monthly. Each request has about 3,500 input tokens and 500 output tokens. It uses a long repeated system prompt. About 15% can run overnight.');
 const [notice,setNotice]=useState('');
 const [busy,setBusy]=useState(false); const [draft,setDraft]=useState<Draft[]|null>(null);
 const [email,setEmail]=useState(''); const [company,setCompany]=useState(''); const [role,setRole]=useState(''); const [band,setBand]=useState('');
 const [saving,setSaving]=useState(false); const [saved,setSaved]=useState<Saved|null>(null); const [saveErr,setSaveErr]=useState('');
 useEffect(()=>{try{localStorage.setItem('meterline-workloads',JSON.stringify(rows))}catch{/* storage unavailable */}},[rows]);
 const audit=useMemo(()=>calculateAudit(rows),[rows]);
 const patchRow=(id:string,patch:Partial<Workload>)=>setRows(rs=>rs.map(x=>x.id===id?{...x,...patch}:x));
 const add=()=>setRows(rs=>[...rs,{...starter,id:crypto.randomUUID(),label:`Workload ${rs.length+1}`}]);
 const remove=(id:string)=>setRows(rs=>rs.filter(r=>r.id!==id));
 const patchDraft=(i:number,patch:Partial<Draft>)=>setDraft(d=>d&&d.map((x,j)=>j===i?{...x,...patch}:x));
 const extract=async()=>{
  setBusy(true);setNotice('');setDraft(null);
  const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),10000);
  try{
   const res=await fetch('/api/intake',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:plain}),signal:ctrl.signal});
   const data=await res.json();
   if(!res.ok||!data.ok)throw new IntakeError(data.message||'AI intake failed.');
   setDraft(data.workloads as Draft[]);
   setNotice('Review the values below. Fields marked "inferred" were estimated, not stated by you.');
  }catch(e){
   setNotice(`${e instanceof IntakeError?e.message+' ':''}AI intake is unavailable right now, so please fill in the form below by hand. The estimate works without it.`);
  }finally{clearTimeout(t);setBusy(false);}
 };
 const applyDraft=()=>{if(!draft)return;setRows(draft.map(d=>({id:crypto.randomUUID(),label:d.label,modelId:d.modelId,requests:d.requests,inputTokens:d.inputTokens,outputTokens:d.outputTokens,task:d.task,quality:d.quality,repeatedPrefixPct:d.repeatedPrefixPct,batchablePct:d.batchablePct})));setDraft(null);setNotice('Applied. You can still edit every field below.');};
 const submitReport=async(intent:'report'|'price-alert',withEmail:boolean)=>{
  setSaving(true);setSaveErr('');
  try{
   const payload={workloads:rows.map(r=>({label:r.label,modelId:r.modelId,requests:r.requests,inputTokens:r.inputTokens,outputTokens:r.outputTokens,task:r.task,quality:r.quality,repeatedPrefixPct:r.repeatedPrefixPct,batchablePct:r.batchablePct})),intent,...(withEmail?{email,company:company||undefined,role:role||undefined,spendBand:band||undefined}:{})};
   const res=await fetch('/api/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   const data=await res.json();
   if(!res.ok||!data.ok)throw new Error(data.message||'Could not save the report.');
   setSaved({url:data.url,emailSent:!!data.emailSent,withEmail});
  }catch(e){setSaveErr(e instanceof Error?e.message:'Could not save the report.');}
  finally{setSaving(false);}
 };
 return <main>
  <nav><div className="brand"><span className="mark">M</span> meterline</div><span className="navtag">LLM COST OPTIMIZER</span></nav>
  <section className="hero"><div className="eyebrow">YOUR LLM BILL, DECODED</div><h1>Spend less on tokens.<br/><em>Keep the quality.</em></h1><p>Find practical savings across models, prompt caching and batch workloads — before your next API invoice lands.</p><div className="trust">No login required <b>·</b> Deterministic cost math <b>·</b> Editable assumptions</div></section>
  <section className="workspace">
   <div className="sectionhead"><div><div className="eyebrow">01 / YOUR WORKLOAD</div><h2>What are you running?</h2></div><button className="secondary" onClick={add}>＋ Add workload</button></div>
   <div className="intake"><label>Describe it in plain English <span>AI-assisted intake</span></label><textarea maxLength={1500} value={plain} onChange={e=>setPlain(e.target.value)}/><button onClick={extract} disabled={busy} className="secondary">{busy?'Reading…':'Extract details →'}</button>{notice&&<p className="notice" role="status">{notice}</p>}</div>
   {draft&&<div className="workcard"><div className="cardtop"><b>Review extracted workloads</b><button className="remove" onClick={()=>setDraft(null)}>Discard</button></div>
    {draft.map((d,i)=><div className="fields" key={i}>
     <label>Workload name {flag(d,'label')}<input value={d.label} onChange={e=>patchDraft(i,{label:e.target.value})}/></label>
     <label>Current model {flag(d,'modelId')}<select value={d.modelId} onChange={e=>patchDraft(i,{modelId:e.target.value})}>{models.map(m=><option key={m.id} value={m.id}>{m.provider} · {m.name}</option>)}</select></label>
     <label>Requests / month {flag(d,'requests')}<input type="number" min="1" value={d.requests} onChange={e=>patchDraft(i,{requests:+e.target.value})}/></label>
     <label>Input tokens / request {flag(d,'inputTokens')}<input type="number" min="0" value={d.inputTokens} onChange={e=>patchDraft(i,{inputTokens:+e.target.value})}/></label>
     <label>Output tokens / request {flag(d,'outputTokens')}<input type="number" min="0" value={d.outputTokens} onChange={e=>patchDraft(i,{outputTokens:+e.target.value})}/></label>
     <label>Task type {flag(d,'task')}<select value={d.task} onChange={e=>patchDraft(i,{task:e.target.value as Task})}>{taskOpts.map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label>
     <label>Quality requirement {flag(d,'quality')}<select value={d.quality} onChange={e=>patchDraft(i,{quality:e.target.value as Quality})}><option value="frontier">Must stay frontier</option><option value="balanced">Good enough is fine</option><option value="economy">Cheapest that works</option></select></label>
     <label>Repeated input prefix % {flag(d,'repeatedPrefixPct')}<input type="number" min="0" max="100" value={d.repeatedPrefixPct} onChange={e=>patchDraft(i,{repeatedPrefixPct:+e.target.value})}/></label>
     <label>Batchable requests % {flag(d,'batchablePct')}<input type="number" min="0" max="100" value={d.batchablePct} onChange={e=>patchDraft(i,{batchablePct:+e.target.value})}/></label>
    </div>)}
    <button className="secondary" onClick={applyDraft}>Use these values</button></div>}
   {rows.map((r,i)=><div className="workcard" key={r.id}><div className="cardtop"><b>Workload {i+1}</b>{rows.length>1&&<button className="remove" onClick={()=>remove(r.id)}>Remove</button>}</div>
    <div className="fields">
     <label>Workload name<input value={r.label} onChange={e=>patchRow(r.id,{label:e.target.value})}/></label>
     <label>Current model<select value={r.modelId} onChange={e=>patchRow(r.id,{modelId:e.target.value})}>{models.map(m=><option key={m.id} value={m.id}>{m.provider} · {m.name}</option>)}</select></label>
     <label>Requests / month<input type="number" min="1" value={r.requests} onChange={e=>patchRow(r.id,{requests:+e.target.value})}/></label>
     <label>Input tokens / request<input type="number" min="0" value={r.inputTokens} onChange={e=>patchRow(r.id,{inputTokens:+e.target.value})}/></label>
     <label>Output tokens / request<input type="number" min="0" value={r.outputTokens} onChange={e=>patchRow(r.id,{outputTokens:+e.target.value})}/></label>
     <label>Task type<select value={r.task} onChange={e=>patchRow(r.id,{task:e.target.value as Task})}>{taskOpts.map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label>
     <label>Quality requirement<select value={r.quality} onChange={e=>patchRow(r.id,{quality:e.target.value as Quality})}><option value="frontier">Must stay frontier</option><option value="balanced">Good enough is fine</option><option value="economy">Cheapest that works</option></select></label>
     <label>Repeated input prefix: {r.repeatedPrefixPct}%<input type="range" min="0" max="100" value={r.repeatedPrefixPct} onChange={e=>patchRow(r.id,{repeatedPrefixPct:+e.target.value})}/></label>
     <label>Batchable requests: {r.batchablePct}%<input type="range" min="0" max="100" value={r.batchablePct} onChange={e=>patchRow(r.id,{batchablePct:+e.target.value})}/></label>
    </div></div>)}
   <div className="sectionhead resultshead"><div><div className="eyebrow">02 / YOUR RESULTS</div><h2>Your savings opportunity</h2></div><span className="live">● LIVE ESTIMATE</span></div>
   <div className="metrics"><div className="metric"><span>Current monthly spend</span><strong>{money(audit.currentMonthly)}</strong></div><div className="metric"><span>Optimized estimate*</span><strong>{money(audit.optimizedMonthly)}</strong></div><div className="metric highlight"><span>Potential annual savings</span><strong>{money(audit.annualSavings)}</strong></div></div>
   <div className="resultgrid"><div className="panel"><h3>Recommendations by workload</h3>{audit.lines.map(l=><div className="recommend" key={l.workload.id}><div><b>{l.workload.label}</b><p>{l.current.name} → <strong>{l.recommended.name}</strong></p><small>{l.reason}</small></div><strong className="saving">{money(l.savings)}/mo</strong></div>)}</div>
   <div className="panel"><h3>Where savings come from</h3>{audit.leverTotals.map(x=><div className="lever" key={x.name}><span>{x.name}</span><b>{money(x.savings)}</b><div className="bar"><i style={{width:`${audit.currentMonthly?Math.max(0,Math.min(100,x.savings/audit.currentMonthly*100)):0}%`}}/></div></div>)}<div className="lever"><span>Committed capacity (20%)</span><b>{money(audit.capacitySavings)}</b><div className="bar"><i style={{width:`${audit.currentMonthly?Math.max(0,Math.min(100,audit.capacitySavings/audit.currentMonthly*100)):0}%`}}/></div></div><p className="fine">*Includes a modeled flat 20% Meterline committed-capacity discount, applied once at the end. Confirm eligibility and commitment terms.</p></div></div>
   {audit.monthlySavings>1000?<div className="meterline"><b>Saving over $1,000/month?</b><p>Meterline may help capture additional savings through committed-use API capacity and routing.</p><a href="mailto:hello@meterline.example?subject=Committed%20capacity">Discuss committed capacity →</a></div>:audit.monthlySavings<50?<div className="honest"><b>Your setup already looks efficient.</b> We won't invent savings. If you'd like, we can tell you when prices drop for your stack.<form className="alert" onSubmit={e=>{e.preventDefault();void submitReport('price-alert',true);}}><input type="email" required aria-label="Email for price alerts" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/><button disabled={saving}>{saving?'Saving…':'Tell me when prices drop →'}</button></form></div>:null}
   <div className="panel options"><h3>Top model options</h3>{audit.lines.map(l=><div key={l.workload.id}><b>{l.workload.label}</b><div className="optionrow">{l.options.map(m=><div className="option" key={m.id}><span>{m.provider}</span><b>{m.name}</b><small>{m.tier} tier · ${m.input} input / ${m.output} output per 1M tokens</small></div>)}</div></div>)}</div>
   <div className="panel lead"><div><div className="eyebrow">SAVE YOUR REPORT</div><h3>Keep this analysis handy.</h3><p>Get a link to your report by email, or just create a shareable link. Shared links never show your email or company.</p></div>
    <form onSubmit={e=>{e.preventDefault();void submitReport('report',true);}}>
     <input type="email" required aria-label="Email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/>
     <input aria-label="Company (optional)" placeholder="Company (optional)" maxLength={100} value={company} onChange={e=>setCompany(e.target.value)}/>
     <input aria-label="Role (optional)" placeholder="Role (optional)" maxLength={100} value={role} onChange={e=>setRole(e.target.value)}/>
     <select aria-label="Monthly LLM spend (optional)" value={band} onChange={e=>setBand(e.target.value)}><option value="">Monthly LLM spend (optional)</option><option value="under-1k">Under $1k</option><option value="1k-10k">$1k to $10k</option><option value="10k-50k">$10k to $50k</option><option value="over-50k">Over $50k</option></select>
     <button disabled={saving}>{saving?'Saving…':'Save report →'}</button>
    </form>
    <button className="secondary" disabled={saving} onClick={()=>{void submitReport('report',false);}}>Create share link only</button>
    {saved&&<p className="notice" role="status">{saved.withEmail?(saved.emailSent?'Saved. We emailed you the link: ':'Saved. We could not send the email right now. Your link: '):'Your shareable link: '}<a href={saved.url}>{saved.url}</a></p>}
    {saveErr&&<p className="notice" role="alert">{saveErr}</p>}
   </div>
   <p className="disclaimer">Estimates are directional, not a guarantee of equivalent model quality. Prices and benchmark tiers must be verified against official provider pages before production use. Run your own task-specific evaluation before changing production traffic.</p>
  </section>
  <footer>© 2026 Meterline · Built for teams shipping with LLMs</footer>
 </main>;
}