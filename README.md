# Meterline — LLM Cost Optimizer

A free cost-audit tool for engineering leads and founders who run production LLM workloads. It estimates current token spend and models deterministic savings from model choice, prompt caching and batch processing.

> Status: MVP starter implementation. Before public submission, verify every provider SKU/rate, connect the server-side AI intake and persistence integrations, deploy it, and replace all marked assumptions with evidence.

## Screenshots and demo
- Add at least three genuine screenshots under `docs/screenshots/`.
- Demo video: **TODO — record a real walkthrough and add its public URL.**

## Quick start
1. Install Node.js 22+.
2. `npm install`
3. `npm run dev`
4. `npm test`
5. `npm run build`

## Environment variables
Copy `.env.example` to `.env.local`. Keep all secrets server-side. The current Vite demo does not call an LLM or database yet; add a serverless API before enabling those values.

## Deploy
Build with `npm run build`; publish `dist/` on Vercel, Netlify or Cloudflare Pages. Add serverless functions for AI intake, reports, rate limiting and email before production.

## Decisions
1. React + TypeScript + Vite: fast iteration and strict types without framework overhead for this single-page calculator.
2. Deterministic TypeScript cost engine: arithmetic must be reproducible and auditable; an LLM must never calculate money.
3. Browser localStorage for the first-pass workload draft: no login and no data transfer before consent. Production report persistence belongs in Supabase.
4. Sequential levers: downgrade first, then cache the selected model, then batch only the remaining eligible share; no stacking savings on an already-removed model.
5. Quality tiers are conservative labels, not claims of equivalence. Users must validate with their own evals before switching production traffic.

## Known gaps before submission
- Add real server-side LLM structured intake with Zod validation and manual fallback.
- Add Supabase report/lead storage, Resend transactional email, IP rate limits and $5/day hard LLM budget.
- Add public report routes with PII stripping and dynamic OG images.
- Verify all current provider pricing and benchmark placements; see PRICING_SOURCES.md and MODEL_TIERS.md.
- Add screenshots, video, real customer conversations and actual deployment URL.
