import {models, Model, Quality, Task} from '../data/models.js';

export interface Workload { id:string; label:string; modelId:string; requests:number; inputTokens:number; outputTokens:number; task:Task; quality:Quality; repeatedPrefixPct:number; batchablePct:number; }
export interface Lever {name:string; savings:number; detail:string;}
export interface LineResult {workload:Workload; current:Model; recommended:Model; currentCost:number; optimizedCost:number; savings:number; capacitySavings:number; options:Model[]; levers:Lever[]; reason:string;}

/** Meterline committed-capacity discount: flat 20% off list price (assignment assumption). */
export const CAPACITY_DISCOUNT = 0.2;
/** Assumed share of traffic that is "easy" and can go to the cheapest economy-tier model. */
export const ROUTING_SHARE = 0.5;

const rank:Record<Quality,number>={economy:0,balanced:1,frontier:2};

const cost=(m:Model, w:Workload, cachedPct=0, batchPct=0)=> {
 const input=w.requests*w.inputTokens/1e6, output=w.requests*w.outputTokens/1e6;
 const cached=input*cachedPct, uncached=input-cached;
 const cacheRate=m.cachedInput ?? m.input;
 const base=uncached*m.input+cached*cacheRate+output*m.output;
 return base*(1-batchPct*(m.batchDiscount ?? 0));
};

/**
 * Lever order (each applied on top of the previous one, so nothing is counted twice):
 * 1. Model choice  - cheapest model meeting the quality floor, judged AFTER cache+batch, so a model
 *                    that supports caching/batch is not unfairly beaten by one that does not.
 * 2. Routing       - ROUTING_SHARE of requests go to the cheapest economy model (skipped for "frontier").
 * 3. Caching       - only on the models we actually recommend, never on the one we replace.
 * 4. Batch         - only on the batchable share.
 * 5. Capacity      - flat 20% off the final list-price total.
 */
export function calculateLine(w:Workload):LineResult {
 const current=models.find(m=>m.id===w.modelId); if(!current) throw new Error(`Unknown model: ${w.modelId}`);
 const cache=w.repeatedPrefixPct/100, batch=w.batchablePct/100;
 const eligible=models.filter(m=>rank[m.tier]>=rank[w.quality]);
 const pool=eligible.some(m=>m.id===current.id)?eligible:[...eligible,current];
 const sorted=pool.map(m=>({m,c:cost(m,w,cache,batch)})).sort((a,b)=>a.c-b.c);
 const recommended=sorted[0].m;

 const economy=models.filter(m=>m.tier==='economy').map(m=>({m,c:cost(m,w,cache,batch)})).sort((a,b)=>a.c-b.c)[0]?.m;
 const routingOn=w.quality!=='frontier' && !!economy && recommended.tier!=='economy'
   && cost(economy,w,cache,batch)<cost(recommended,w,cache,batch);
 const mix=(c:number,b:number)=> routingOn
   ? (1-ROUTING_SHARE)*cost(recommended,w,c,b)+ROUTING_SHARE*cost(economy!,w,c,b)
   : cost(recommended,w,c,b);

 const baseline=cost(current,w);
 const afterModel=cost(recommended,w);
 const afterRouting=mix(0,0);
 const afterCache=mix(cache,0);
 const afterBatch=mix(cache,batch);
 const optimizedCost=afterBatch*(1-CAPACITY_DISCOUNT);

 const levers:Lever[]=[
  {name:'Model choice',savings:baseline-afterModel,detail:recommended.id===current.id?'Current model is already the cheapest that meets your quality floor.':`Switch to ${recommended.name}; quality floor: ${w.quality}.`},
  {name:'Routing',savings:afterModel-afterRouting,detail:routingOn?`Assumes ${ROUTING_SHARE*100}% of requests are easy enough for ${economy!.name}.`:'Not applied (frontier requirement or already on the cheapest tier).'},
  {name:'Prompt caching',savings:afterRouting-afterCache,detail:`Assumes ${w.repeatedPrefixPct}% repeated input prefix, using each provider's cache rate where available.`},
  {name:'Batch',savings:afterCache-afterBatch,detail:`Assumes ${w.batchablePct}% of requests can wait up to 24h; batch discount only where the provider offers it.`},
  {name:'Committed capacity',savings:afterBatch*CAPACITY_DISCOUNT,detail:'Flat 20% off list price through Meterline committed-use capacity (stated assumption).'},
 ];
 const options=sorted.slice(0,3).map(x=>x.m);
 const reason=recommended.id===current.id
  ? `${current.name} is already the lowest-cost option meeting your quality floor; savings come from caching, batch and committed capacity.`
  : `${recommended.name} is the lowest-cost catalog option meeting the selected quality floor. Validate quality on your own evaluation set before switching.`;
 return {workload:w,current,recommended,currentCost:baseline,optimizedCost,savings:baseline-optimizedCost,capacitySavings:afterBatch*CAPACITY_DISCOUNT,options,levers,reason};
}

export function calculateAudit(workloads:Workload[]) {
 const lines=workloads.map(calculateLine);
 const current=lines.reduce((s,l)=>s+l.currentCost,0);
 const optimized=lines.reduce((s,l)=>s+l.optimizedCost,0);
 const capacitySavings=lines.reduce((s,l)=>s+l.capacitySavings,0);
 const monthlySavings=current-optimized;
 return {lines,currentMonthly:current,optimizedMonthly:optimized,monthlySavings,annualSavings:monthlySavings*12,capacitySavings,
  leverTotals:['Model choice','Routing','Prompt caching','Batch'].map(name=>({name,savings:lines.reduce((s,l)=>s+(l.levers.find(x=>x.name===name)?.savings??0),0)}))};
}

