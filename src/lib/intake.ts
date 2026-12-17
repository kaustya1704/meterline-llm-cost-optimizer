import {z} from 'zod';
export const WorkloadSchema=z.object({
 label:z.string().min(1).max(80), modelId:z.string(), requests:z.number().int().positive().max(1_000_000_000),
 inputTokens:z.number().int().nonnegative().max(2_000_000), outputTokens:z.number().int().nonnegative().max(2_000_000),
 task:z.enum(['chat','classification','summarisation','code','rag','agentic']),
 quality:z.enum(['frontier','balanced','economy']), repeatedPrefixPct:z.number().min(0).max(100), batchablePct:z.number().min(0).max(100),
 inferred:z.array(z.string()).max(12).default([])
});
export const IntakeSchema=z.object({workloads:z.array(WorkloadSchema).min(1).max(20)});
export type ParsedIntake=z.infer<typeof IntakeSchema>;
export function validateIntake(value:unknown){return IntakeSchema.safeParse(value);}