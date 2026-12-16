import {describe,it,expect} from 'vitest';
import {validateIntake} from '../src/lib/intake';
const valid={workloads:[{label:'Support bot',modelId:'gpt-6-luna',requests:100,inputTokens:20,outputTokens:10,task:'chat',quality:'balanced',repeatedPrefixPct:40,batchablePct:10}]};
describe('LLM output schema validation',()=>{
 it('accepts valid structured intake',()=>expect(validateIntake(valid).success).toBe(true));
 it('rejects negative request counts',()=>expect(validateIntake({...valid,workloads:[{...valid.workloads[0],requests:-1}]}).success).toBe(false));
 it('rejects unknown task values',()=>expect(validateIntake({...valid,workloads:[{...valid.workloads[0],task:'anything'}]}).success).toBe(false));
});
