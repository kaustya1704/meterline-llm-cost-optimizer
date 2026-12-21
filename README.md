# Meterline LLM Cost Optimizer

A free web tool that takes a team's LLM workload (model, volume, token sizes, task type, quality needs) and shows what they spend today, which cheaper models meet their quality bar, and which pricing levers (routing, prompt caching, batch, committed capacity) they are missing. It is built for engineers and founders whose API bill keeps growing, and doubles as a lead-generation asset for Meterline.

**Live demo:** https://meterline-llm-cost-optimizer-alpha.vercel.app
**Demo video:** https://www.loom.com/share/3fd0e53f5dbc48b29cdaf5c05e97cfad

## Screenshots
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
Deploy: import the repo into Vercel (Vite preset is auto-detected) and add the environment variables below.

## Environment variables
The cost engine and the manual form need none. The serverless functions in `api/` need these, set in Vercel (never in the client bundle or in git):

- `LLM_PROVIDER`, `LLM_API_KEY`, `LLM_MODEL`: the LLM used by the plain-English intake
- `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`: lead and report storage
- `RESEND_API_KEY`, optional `EMAIL_FROM`: confirmation email
- optional `DAILY_CALL_CAP`: daily limit on intake calls (default 300)

See `.env.example`.

## What works
- Manual workload form (6 providers, 3 tiers each), saved across reloads
- AI intake: plain English to structured workloads, schema-validated, editable review step, inferred fields marked, manual-form fallback
- Deterministic cost engine (model choice, routing, caching, batch, 20% committed capacity)
- Results page with headline numbers, per-line recommendations, top 3 options and a savings-by-lever breakdown
- Lead capture in Supabase, confirmation email via Resend, per-IP rate limit
- Shareable result URL with dynamic OG image (email and company never shown)
- 10 automated tests, lint, type-check and CI
- Lighthouse mobile: Performance 99, Accessibility 93, Best Practices 100

## Known limitations
- The cost engine does not model retries or premium "fast" modes, so savings from a cheaper model may be overstated.
- Model prices and benchmark tiers are starter values and are NOT yet verified against official provider pages. See PRICING_SOURCES.md.
- Email goes only to the account owner's address because no sending domain is verified on Resend. In production we would verify a domain.
- Rate limiting and the daily LLM call cap are in-memory per serverless instance, so they are best-effort. Production would use Upstash or a Supabase counter.
- I did not hold real customer conversations. See CUSTOMER_CONVERSATIONS.md for the public research I did instead.
- Git history covers 3 days of commits, not 5. See BUILD_LOG.md.

## Decisions
1. **Deterministic engine, AI only at the edge.** Cost math is plain TypeScript so every number is reproducible and testable. The LLM is only used to turn free text into form fields, and its output is validated with a schema and shown for review before any number is calculated.
2. **Sequential levers.** Model choice, routing, caching, batch, then capacity. Each lever is measured on top of the previous one, and a test proves the lever savings sum to the total.
3. **Pick the model after cache and batch.** Ranking models on list price alone would prefer a cheap model with no cache or batch pricing over a slightly dearer one that ends up cheaper. The engine ranks on the fully optimised cost.
4. **Capacity discount shown as its own lever.** The 20% Meterline discount is stated as an assumption and applied once, to the final list-price total, so headline numbers add up.
5. **Vite + React SPA with Vercel serverless functions.** The front end is a fast, testable single-page app. Intake, report saving, the share page and the OG image run as functions in `api/`. The OG image runs on the Node runtime because the Edge runtime exceeded the Hobby plan size limit.
6. **Share pages are server-rendered and redacted.** The shared result page is rendered on the server from stored numbers and never includes the email or company.