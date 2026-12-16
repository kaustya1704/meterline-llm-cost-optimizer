# Architecture

## System diagram
```mermaid
flowchart TD
  U[Visitor] --> UI[React + TypeScript intake]
  UI -->|plain-English text| API[Serverless intake endpoint]
  API --> RL[IP rate limit + input length + daily $5 cap]
  RL --> LLM[LLM structured JSON extraction]
  LLM --> Z[Zod schema validation]
  Z -->|valid| Review[Editable workload review]
  Z -->|failure/timeout/invalid| Manual[Manual workload form]
  Review --> Engine[Deterministic cost engine]
  Manual --> Engine
  Engine --> Results[Results dashboard + chart]
  Results --> Consent[Email consent]
  Consent --> DB[(Supabase)]
  DB --> Mail[Resend report email]
  DB --> Public[PII-stripped public report URL]
  Public --> OG[Dynamic Open Graph image]
```

## Data flow
The visitor enters workload prose. A server-side model extracts a JSON object only; Zod validates it. The UI labels inferred values and requires user review/editing. If extraction fails, the manual form remains available. Validated workloads flow into deterministic TypeScript arithmetic. The result can be saved only after explicit email consent. Public report payloads are allow-listed to exclude email/company identity.

## Stack
React + TypeScript + Vite keeps the MVP small and typed. Zod validates untrusted model output. Supabase is proposed for Postgres persistence and row-level access control. Resend handles transactional delivery. Vercel serverless functions keep provider keys out of the browser. Vitest covers the arithmetic and schema.

## Bounded LLM cost and latency
- Maximum request body: 8 KB; maximum 20 workload lines.
- Rate limit: 5 intake calls/IP/hour and 20/day (tune after observing abuse).
- Hard project-wide daily spend cap: $5; reject calls after cap and show manual entry.
- Use a low-cost extraction model, max output tokens, 8-second timeout, no tools, no retries by default.
- Cache normalized prompt hashes for a short period; never send secrets or customer prompts.
- Cost engine never calls an LLM.

## At 10,000 reports/day
Move intake to a queue with per-tenant budgets; use managed rate limiting, idempotency keys, Postgres connection pooling, read replicas/cache for public reports, object storage for OG images, async email delivery, observability and provider circuit breakers. Add pricing-data versioning and a scheduled verified pricing pipeline.
