# Pricing sources

**Checked: 2026-12-16.** USD per 1M tokens unless the provider says otherwise. Rates can vary by context window, region, service tier, peak/off-peak schedule and model version. The seed catalog is not production-ready until every SKU is rechecked directly on the provider's official page.

## OpenAI
- GPT-6.3 Astra: input $16 / output $80; cached input $0.80 — https://developers.openai.com/api/docs/pricing — checked 2026-12-16.
- GPT-6.1 Terra: input $2 / output $10; cached input $0.10 — same URL — checked 2026-12-16.
- GPT-6 Luna: input $0.20 / output $1; cached input $0.02 — same URL — checked 2026-12-16.
- Batch rates are model-specific; verify current table before using any batch assumption.

## Mistral
- Mistral Large 4: input $0.70 / cached input $0.07 / output $2.10 — https://docs.mistral.ai/inference/pricing — checked 2026-12-16.
- Mistral Small 4: input $0.15 / cached input $0.015 / output $0.60 — same URL — checked 2026-12-16.
- Ministral 3 3B: input $0.10 / cached input $0.01 / output $0.10 — same URL — checked 2026-12-16.

## DeepSeek
- V4.1 Flash off-peak: input $0.15 / cache hit $0.003 / output $0.60 — https://api-docs.deepseek.com/quick_start/pricing — verify official rate card directly.
- V4 Pro off-peak: input $0.66 / cache hit $0.022 / output $1.98 — same URL — verify official rate card directly.
- Peak rates may double. The app currently models off-peak prices only; disclose this limitation.

## Anthropic, Google and Groq
- Official sources to verify before submission: https://www.anthropic.com/pricing ; https://ai.google.dev/gemini-api/docs/pricing ; https://groq.com/pricing.
- Current model names, all three tiers, input/output/cached/batch prices and checked dates MUST be entered from the official pages. Seed values in `src/data/models.ts` are clearly marked estimates and must not be presented as verified prices.

## Important
Every price shown to users must be traceable to a currently published official SKU and a checked date. Do not rely on third-party price aggregators. Disable any unverified model from production recommendations.
