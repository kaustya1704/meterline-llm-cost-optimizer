# Automated tests

Run with `npm test`.

| File | Test | Purpose |
|---|---|---|
| `tests/engine.test.ts` | Token cost calculation | Confirms per-million-token arithmetic |
| `tests/engine.test.ts` | Quality floor | Prevents recommendations below requested tier |
| `tests/engine.test.ts` | Non-negative savings | Avoids presenting negative savings |
| `tests/engine.test.ts` | Cache calculation | Confirms cached input rate changes input cost |
| `tests/engine.test.ts` | Batch calculation | Applies batch discount only to batchable share |
| `tests/engine.test.ts` | No double counting | Confirms sequential lever savings reconcile to total |
| `tests/engine.test.ts` | Annual savings | Confirms annual = monthly × 12 |
| `tests/intake.test.ts` | Valid structured intake | Accepts schema-conforming extraction |
| `tests/intake.test.ts` | Negative request count | Rejects invalid numeric data |
| `tests/intake.test.ts` | Unknown task | Rejects invalid enum values |

Add tests for provider-specific cache semantics, batch exclusions, zero-token requests, max limits, report PII stripping and rate-limit exhaustion before production.
