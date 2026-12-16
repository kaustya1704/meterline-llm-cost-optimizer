# Pricing sources

Every price below is in `src/data/models.ts` (USD per 1M tokens). **Verification status: the starter data was not independently re-checked against the live pages by the author before submission.** Rows marked "seed" are placeholders that must be confirmed on the official page. The "checked" date is the date the row was last reviewed in this repo, not proof of a live match.

## OpenAI
- GPT-6.3 Astra: input $16 / output $80, cached input $0.80, batch 50% off. https://developers.openai.com/api/docs/pricing , checked 2026-12-16 (starter data, unverified)
- GPT-6.1 Terra: input $2 / output $10, cached $0.10, batch 50% off. same URL, checked 2026-12-16 (starter data, unverified)
- GPT-6 Luna: input $0.20 / output $1, cached $0.02, batch 50% off. same URL, checked 2026-12-16 (starter data, unverified)

## Anthropic (seed estimates)
- Opus: input $15 / output $75. https://www.anthropic.com/pricing , checked 2026-12-16 (seed)
- Sonnet: input $3 / output $15. same URL (seed)
- Haiku: input $0.80 / output $4. same URL (seed)
- Prompt caching: assumed read at 10% of input price; batch assumed 50% off. https://www.anthropic.com/pricing (assumption, verify)

## Google
- Gemini Pro: input $2 / output $12. https://ai.google.dev/gemini-api/docs/pricing , checked 2026-12-16 (seed)
- Gemini Flash: input $0.30 / output $2.50 (seed)
- Gemini Flash-Lite: input $0.10 / output $0.40 (seed)
- Context caching assumed at 25% of input price; batch assumed 50% off (assumption, verify)

## Mistral
- Mistral Large 4: input $0.70 / output $2.10, cached $0.07. https://docs.mistral.ai/inference/pricing , checked 2026-12-16 (starter data)
- Mistral Small 4: input $0.15 / output $0.60, cached $0.015
- Ministral 3 3B: input $0.10 / output $0.10

## DeepSeek
- V4 Pro: input $0.66 / output $1.98, cache hit $0.022. https://api-docs.deepseek.com/quick_start/pricing , checked 2026-12-16 (off-peak rate; peak differs)
- V4.1 Flash: input $0.15 / output $0.60, cache hit $0.003
- "Economy proxy" row reuses the Flash price because no smaller SKU was verified. No batch discount is modelled.

## Llama on Groq
- Llama 70B: input $0.59 / output $0.79. https://groq.com/pricing , checked 2026-12-16 (starter data)
- Llama 8B: input $0.05 / output $0.08
- Batch assumed 50% off; no cache pricing modelled (assumption, verify)

## Committed capacity
Meterline discount: flat 20% off list price, stated by the assignment brief and applied once at the end.
