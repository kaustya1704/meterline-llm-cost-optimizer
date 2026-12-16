# Model tiers

The engine uses three tiers: **frontier**, **balanced**, **economy**. A workload's quality requirement sets the minimum tier: "must stay frontier" needs frontier; "good enough is fine" needs balanced or better; "cheapest that works" allows economy.

## Placements
| Provider | Frontier | Balanced | Economy |
|---|---|---|---|
| OpenAI | GPT-6.3 Astra | GPT-6.1 Terra | GPT-6 Luna |
| Anthropic | Opus | Sonnet | Haiku |
| Google | Gemini Pro | Gemini Flash | Gemini Flash-Lite |
| Mistral | Mistral Large 4 | Mistral Small 4 | Ministral 3 3B |
| DeepSeek | V4 Pro | V4.1 Flash | V4.1 Flash (proxy) |
| Groq (Llama) | none | Llama 70B | Llama 8B |

## Sources
Placement follows each provider's own positioning of its flagship, mid and small models in its model documentation, cross-checked against public leaderboards:
- https://lmarena.ai (human preference leaderboard)
- https://artificialanalysis.ai/models (quality and price comparison)
- Provider model pages linked in PRICING_SOURCES.md

TODO before submission: add one specific leaderboard or doc link per row above. The tiers here are the author's judgment where no link is yet attached.

## Where judgment was used
- Tiers are not yet split by task type. A model that is balanced for chat may be economy for code or agentic work. The engine currently uses one tier per model. This is the biggest known simplification.
- Llama 8B is economy and Llama 70B is balanced. An earlier starter version listed 8B as balanced, which wrongly recommended an 8B model for customer support at "good enough" quality. That was corrected.
- Open-weight models on Groq have no frontier entry because none is claimed to match closed frontier models.
- DeepSeek has no verified smaller SKU, so its economy entry is a proxy with the same price as Flash.
- Routing assumes 50% of requests are easy enough for the cheapest economy model. This is an assumption, not a measurement. Teams should test it on their own data.
