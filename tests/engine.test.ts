import {describe,it,expect} from 'vitest';
import {calculateLine,calculateAudit} from '../src/lib/engine';
import {Workload} from '../src/lib/engine';
const base:Workload={id:'1',label:'test',modelId:'gpt-6.3-astra',requests:100000,inputTokens:1000,outputTokens:200,task:'classification',quality:'balanced',repeatedPrefixPct:0,batchablePct:0};
describe('deterministic cost engine',()=>{
 it('calculates token costs per million',()=>{const r=calculateLine({...base,modelId:'gpt-6.3-astra',quality:'frontier'});expect(r.currentCost).toBeCloseTo(3200,5);});
 it('does not recommend below requested quality tier',()=>{const r=calculateLine({...base,quality:'frontier'});expect(r.recommended.tier).toBe('frontier');});
 it('never reports negative savings',()=>{const r=calculateLine({...base,modelId:'gpt-6-luna',quality:'economy'});expect(r.savings).toBeGreaterThanOrEqual(0);});
 it('uses repeated-prefix cache rate only for eligible model',()=>{const r=calculateLine({...base,modelId:'gpt-6.3-astra',quality:'frontier',repeatedPrefixPct:50});expect(r.levers.find(x=>x.name==='Prompt caching')!.savings).toBeGreaterThan(0);});
 it('applies batch only to batchable share',()=>{const w={...base,modelId:'gpt-6-luna',quality:'economy' as const};const a=calculateLine({...w,batchablePct:0});const b=calculateLine({...w,batchablePct:50});const c=calculateLine({...w,batchablePct:100});const lv=(r:ReturnType<typeof calculateLine>)=>r.levers.find(x=>x.name==='Batch')!.savings;expect(lv(a)).toBeCloseTo(0,5);expect(b.optimizedCost).toBeLessThan(a.optimizedCost);expect(lv(c)).toBeCloseTo(lv(b)*2,5);});
 it('levers are sequential and not double-counted',()=>{const r=calculateLine({...base,modelId:'gpt-6.3-astra',quality:'frontier',repeatedPrefixPct:50,batchablePct:50});const sum=r.levers.reduce((s,x)=>s+x.savings,0);expect(r.currentCost-r.optimizedCost).toBeCloseTo(sum,5);});
 it('annual savings equal monthly times twelve',()=>{const a=calculateAudit([base]);expect(a.annualSavings).toBeCloseTo(a.monthlySavings*12,5);});
});