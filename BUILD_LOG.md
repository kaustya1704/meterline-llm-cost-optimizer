# Build log

TODO: Replace every TODO below with the truth. Dates and hours must match your git history. If a day had no work, keep `Hours worked: 0` and one honest line.

## Day 1 — TODO-YYYY-MM-DD
**Hours worked:** TODO
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 2 — TODO-YYYY-MM-DD
**Hours worked:** TODO
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 3 — TODO-YYYY-MM-DD
**Hours worked:** TODO
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 4 — TODO-YYYY-MM-DD
**Hours worked:** TODO
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 5 — TODO-YYYY-MM-DD
**Hours worked:** TODO
**Shipped today:** TODO
**Learned:** TODO
**Stuck on:** TODO
**Tomorrow:** TODO

## Day 6 — 2026-12-16
**Hours worked:** TODO (set the real number)
**Shipped today:** Rebuilt the cost-engine lever order (model choice, routing, caching, batch, 20% capacity discount). Fixed caching and batch showing $0 by choosing the model after cache and batch were applied. Added missing cache and batch prices for Anthropic, Google and Groq. Re-tiered Llama 8B to economy. All 10 tests, lint and type-check pass. Pushed repo, deployed, wrote the docs.
**Learned:** Ranking models on list price alone hides the real cheapest option once cache and batch pricing are included. A test that picks the cheapest model implicitly can pass or fail depending on data, so tests should pin the model.
**Stuck on:** Official pricing pages could not be re-verified from my tools; prices are marked unverified in PRICING_SOURCES.md. Intake LLM endpoint, backend, email, rate limiting and share URL were not built in time.
**Tomorrow:** Verify every price on the official pages, build the intake endpoint with spend cap, add lead storage and the share URL with OG image.

## Assumptions
- No questions were asked during the week. Where the brief was ambiguous (for example tiers by task type), the simplest reasonable choice was taken and documented in MODEL_TIERS.md.
