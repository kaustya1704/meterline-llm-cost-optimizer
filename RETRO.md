# Retro

TODO: This draft is based on what actually happened on the last day. Edit every answer so it matches your own experience. Keep each answer between 150 and 400 words.

## 1. The hardest bug
Caching and batch savings showed $0.00 on the results page, and two tests failed with "expected 74.8 to be less than 74.8". I first suspected the form sliders were not passing values to the engine. I checked the inputs and they were fine. Then I read the engine: it picked the cheapest model by list price first, and applied caching and batch afterwards. The cheapest model was a Llama 8B on Groq, which had no cache or batch price in the data file, so both levers returned zero. The fix had two parts. The engine now ranks models on their cost after cache and batch, and the data file got the missing cache and batch fields for Anthropic, Google and Groq. A second failure, a lever-sum test off by $14.74, was the 20% capacity discount missing from the lever list, so I added it as its own lever. The batch test also relied on whichever model came out cheapest, so I pinned it to an economy workload and made it check that 100% batchable gives exactly twice the saving of 50%.

## 2. A decision I reversed
TODO: write your own. Candidate from this week: starting with the Llama 8B as the "balanced" tier, which made the tool recommend an 8B model for customer support with a 99.8% saving. I changed it to economy because that saving was not believable and would not survive a reader who manages an LLM budget.

## 3. How the intake prompt evolved
TODO: be honest. The intake LLM endpoint was not finished, so describe what you tested. Example input to use: "a nightly job that tags 200k tickets" has no token counts. A first version would invent numbers. The prompt now tells the model to return null and list estimated fields in `inferred`, so the user sees what was guessed.

## 4. How I used AI coding tools
TODO: name the tools you really used. I used Claude to read the engine and test output, to explain the failing tests, and to draft the docs. I did not trust it with prices, because it could not open the official pricing pages, so the prices are marked unverified. One wrong call to include: TODO, replace with a real case you caught.

## 5. Self-rating (1-10), TODO adjust to your honest view
- Discipline: TODO. One sentence of reasoning.
- Code quality: TODO. Typed, tested engine with a clear lever order.
- Design sense: TODO. Clean dark UI, results page still needs polish.
- Problem-solving: TODO. Found the root cause of the $0 savings by reading the engine, not guessing.
- Product thinking: TODO. Understood the lead-gen goal, but the sharing loop and lead capture are not built.
