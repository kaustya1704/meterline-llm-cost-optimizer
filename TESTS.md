# Tests

Run everything: `npm test` (Vitest). Also `npm run typecheck` and `npm run lint`. CI runs all three on every push to main (`.github/workflows/ci.yml`).

## Cost engine, `tests/engine.test.ts` (7 tests)
| Test | What it covers |
|---|---|
| calculates token costs per million | Current cost equals requests x tokens x per-million price (GPT-6.3 Astra, 100k requests = $3,200) |
| does not recommend below requested quality tier | A "frontier" requirement never returns a lower-tier model |
| never reports negative savings | Already-cheap workloads report zero or more savings |
| uses repeated-prefix cache rate only for eligible model | Caching savings are positive and come from the recommended model |
| applies batch only to batchable share | 0% batchable gives no batch saving; 100% gives exactly twice the 50% saving |
| levers are sequential and not double-counted | Sum of all lever savings equals current cost minus optimised cost |
| annual savings equal monthly times twelve | Headline annual figure is consistent |

## Intake validation, `tests/intake.test.ts` (3 tests)
Validate that extracted workload data passes or fails the Zod schema, so invalid LLM output is rejected and the manual form is used instead. Open the file for the exact cases.

Total: 10 automated tests.
