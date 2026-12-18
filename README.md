# Meterline LLM Cost Optimizer

A free web tool that takes a team's LLM workload (model, volume, token sizes, task type, quality needs) and shows what they spend today, which cheaper models meet their quality bar, and which pricing levers (routing, prompt caching, batch, committed capacity) they are missing. It is built for engineers and founders whose API bill keeps growing, and doubles as a lead-generation asset for Meterline.

**Live demo:** https://meterline-llm-cost-optimizer-alpha.vercel.app
**Demo video:** TODO_PASTE_LOOM_OR_YOUTUBE_URL

## Screenshots
TODO: put four screenshots in `/screenshots` and keep these links.

![Hero](screenshots/01-hero.png)
![Workload form](screenshots/02-workload.png)
![Results](screenshots/03-results.png)
![Top model options](screenshots/04-options.png)

## Quick start
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vitest, 10 tests
npm run typecheck
npm run lint
npm run build
```
Deploy: import the repo into Vercel (Vite preset is auto-detected), or run `npx vercel`.

Environment variables: see `.env.example`. The current build needs none for the cost engine. The planned server-side intake endpoint would need `LLM_API_KEY` (server only, never in the client bundle).

## What works today
- Workload form with six providers (OpenAI, Anthropic, Google, Mistral, DeepSeek, Llama on Groq), three tiers each.
- Deterministic TypeScript cost engine (`src/lib/engine.ts`): model choice, routing, prompt caching, batch, then a flat 20% committed-capacity discount, applied in that order so savings are never double-counted.
- Results page with headline numbers, per-line recommendation, top-3 options and a savings-by-lever breakdown.
- 10 automated tests, lint, type-check and CI.

## What works
- Manual workload form (6 providers, 3 tiers each), saved across reloads
- AI intake: plain English to structured workloads, schema-validated, editable review step, inferred fields marked, manual-form fallback
- Deterministic cost engine (model choice, routing, caching, batch, 20% committed capacity)
- Results page with top options, per-line recommendations and lever breakdown
- Lead capture in Supabase, confirmation email via Resend, per-IP rate limit
- Shareable result URL with dynamic OG image (email and company never shown)
- Lighthouse mobile: Performance 99, Accessibility 93, Best Practices 100

## Known limitations
- Model prices and benchmark tiers are starter values and are NOT yet verified against official provider pages. See PRICING_SOURCES.md.
- Email goes only to the account owner's address because no sending domain is verified on Resend. In production we would verify a domain.
- Rate limiting and the daily LLM call cap are in-memory per serverless instance, so they are best-effort. Production would use Upstash or a Supabase counter.
- Customer conversations: see CUSTOMER_CONVERSATIONS.md for exactly what was and was not captured.
- Demo video: not recorded yet.

## Decisions
1. **Deterministic engine, AI only at the edge.** Cost math is plain TypeScript so every number is reproducible and testable. An LLM is only planned for turning free text into form fields.
2. **Sequential levers.** Model choice, routing, caching, batch, then capacity. Each lever is measured on top of the previous one, and a test proves the lever savings sum to the total.
3. **Pick the model after cache and batch.** Ranking models on list price alone would prefer a cheap model with no cache or batch pricing over a slightly dearer one that ends up cheaper. The engine ranks on the fully optimised cost.
4. **Capacity discount shown as its own lever.** The 20% Meterline discount is stated as an assumption and applied once, to the final list-price total, so headline numbers add up.
5. **Vite + React SPA first.** Fastest path to a working, testable UI. The share URL and OG image will need serverless functions, so Next.js or Vercel functions are the planned next step.


