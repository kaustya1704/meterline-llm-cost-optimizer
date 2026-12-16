# Architecture

## System diagram
```mermaid
flowchart LR
  U[Visitor] --> F[React form: src/App.tsx]
  U -->|free text| I[Intake: src/lib/intake.ts]
  I -->|planned| L[Serverless LLM endpoint]
  L -->|JSON| Z[Zod schema validation]
  Z -->|valid| R[Editable workload lines]
  Z -->|invalid / timeout| F
  F --> R
  R --> E[Cost engine: src/lib/engine.ts]
  D[(src/data/models.ts)] --> E
  E --> P[Results page + chart]
  P -.->|planned| S[(Postgres: reports, leads)]
  S -.-> O[Public /r/:id + OG image]
```
Solid lines exist today. Dotted lines and the LLM endpoint are planned and not built.

## Data flow, plain English to report
1. The user types a description or fills the form by hand.
2. Planned: the text goes to a server function that calls an LLM for structured JSON. The reply is validated with Zod. Invalid or slow replies fall back to the manual form with a clear message.
3. The user reviews and edits the extracted lines before any cost is calculated. Inferred values are marked.
4. `calculateAudit` computes costs. No LLM is involved in the numbers.
5. The results page renders headline numbers, per-line recommendations, top three options and a lever chart.

## Why this stack
React + Vite + TypeScript: quick to build, typed end to end, and the engine is a pure function that Vitest can test without a browser. Zod validates untrusted LLM output at the boundary. Recharts draws the lever chart.

## Cost engine order
Model choice, routing (assumed 50% of requests to the cheapest economy model, skipped for "must stay frontier"), prompt caching, batch, then 20% committed capacity. Caching is only counted on the model we recommend, never on the one we replace.

## Keeping LLM cost and latency bounded (design)
- One LLM call per intake, small model, max output tokens set, 8 second timeout.
- Maximum input length (for example 1,500 characters) enforced on client and server.
- Rate limit per IP (for example 5 intake calls per hour).
- Hard daily spend counter on the server. When it is reached the endpoint returns "AI intake is paused today" and the manual form keeps working. Target ceiling: under $5 per day.

## At 10,000 reports a day
Move reports and leads to Postgres with an index on the public id. Cache OG images at the edge. Run the intake behind a queue with a global rate limiter. Keep the engine pure so it can run on the edge. Store the price catalog in the database with a version so old reports stay reproducible.
