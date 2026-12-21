# Build log

Dates match the git history. Days 4 and 5 were spent travelling, so no work was done.

## Day 1 — 2026-12-16
**Hours worked:** 6
**Shipped today:** Fixed the cost engine lever order (model choice, routing, caching, batch, 20% committed capacity). Added the routing lever and the committed-capacity discount. Added cache and batch prices for the Anthropic, Google and Groq rows. Tests, lint and type-check pass. Deployed to Vercel. Wrote the first docs (architecture, tests, pricing sources, GTM, unit economics, metrics) and added screenshots.
**Learned:** Ranking models by list price alone hides the real cheapest option once cache and batch pricing are applied, so the model has to be chosen after those levers. Tests should pin the model instead of relying on whichever one comes out cheapest.
**Stuck on:** Caching and batch savings showed $0, which took most of the day to trace. Git also caused trouble: a build cache file was committed by mistake and the .gitignore had a bad encoding.
**Tomorrow:** Build the AI intake endpoint with schema validation, a rate limit and a daily call cap.

## Day 2 — 2026-12-17
**Hours worked:** 6
**Shipped today:** Server-side AI intake (plain English to structured workloads) with Zod schema validation, a per-IP rate limit and a daily call cap. Moved the API function to the project root so Vercel could find it. Added server-side error logging so provider failures are visible. Corrected the live URL in the docs.
**Learned:** Vercel only treats a root-level api/ folder as serverless functions, and logging the provider's HTTP status is the quickest way to find a misconfigured model name.
**Stuck on:** The intake function was first created inside src/lib, so it was never deployed. The first LLM call then failed with HTTP 404 because the model name was wrong. CI also failed twice because lint was scanning the dist build output.
**Tomorrow:** Add report saving, lead capture, the shareable result page and the OG image.

## Day 3 — 2026-12-18
**Hours worked:** 6
**Shipped today:** Report saving to Supabase, lead capture, a transactional email through Resend, a price-alert signup for small savings, a server-rendered share page at /r/<id> with email and company hidden, and a dynamic OG image. Fixed several Vercel build and runtime errors. Lighthouse mobile scores: Performance 99, Accessibility 93, Best Practices 100. README updated with known limitations.
**Learned:** Node ESM on Vercel needs explicit .js extensions on relative imports. Hobby plan edge functions are limited to 1 MB, so the OG image runs on the Node runtime. A wrongly formatted SUPABASE_URL gives a confusing "invalid path" error.
**Stuck on:** Several things in a row: missing Node types in the API files, the OG function being too large, a module-not-found crash at runtime, and the report endpoint returning an error until the Supabase URL setting was corrected.
**Tomorrow:** Finish the remaining docs and verify prices on the official provider pages.

## Day 4 — 2026-12-19
**Hours worked:** 0
**Shipped today:** Nothing. Out of town.
**Learned:** Nothing new.
**Stuck on:** Nothing.
**Tomorrow:** Still travelling.

## Day 5 — 2026-12-20
**Hours worked:** 0
**Shipped today:** Nothing. Out of town.
**Learned:** Nothing new.
**Stuck on:** Nothing.
**Tomorrow:** Fill in the remaining docs and submit on the last day.

## Day 6 — 2026-12-21
**Hours worked:** 4
**Shipped today:** Filled in the remaining docs (build log, retro, customer conversations), confirmed CI is green and the live site and share link work, and submitted the assignment.
**Learned:** Leaving the docs for the end cost a lot of time. They should have been written as I went.
**Stuck on:** Prices are still unverified against the official provider pages, there is no demo video, and commits exist on only 3 days instead of the required 5.
**Tomorrow:** Verify prices, record the demo video and add real customer quotes if given more time.

## Assumptions
- No questions were asked during the week. Where the brief was ambiguous (for example tiers by task type), the simplest reasonable choice was taken and documented in MODEL_TIERS.md.