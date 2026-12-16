# Model quality tiers

Tiers are task-specific operating assumptions, not universal claims of equivalence. A team's own evaluation set is the final authority. The current code uses a simplified global tier field for MVP; extend to a task × model matrix before production.

| Task | Frontier floor examples | Balanced candidates | Economy candidates | Evidence / judgment |
|---|---|---|---|---|
| Chat | OpenAI flagship, Anthropic flagship, Gemini Pro | GPT Terra, Claude Sonnet, Gemini Flash, Mistral Small | small/flash models | Compare provider docs and public chat/reasoning leaderboards; require human eval for domain-specific support |
| Classification / extraction | flagship models when schema critical | mid-tier models | small models | Structured-output docs + task-specific exact-match/F1 evaluation |
| Summarisation | flagship for complex synthesis | mid-tier models | small models for short/simple text | Long-context and summarisation benchmarks; check factuality |
| Code generation | flagship coding models | mid-tier coding models | small code models only for boilerplate | SWE-bench Verified / live coding benchmark results; repository-specific tests required |
| RAG / Q&A | frontier for complex multi-hop answers | balanced models | economy models for simple grounded retrieval | RAG benchmark + citation correctness evaluation |
| Agentic / multi-step | frontier with tool reliability | balanced only after eval | economy only for narrow subtasks | Tool-use benchmark and success-rate eval; latency and retries matter |

## Sources to inspect and cite per individual placement
- Artificial Analysis model comparison: https://artificialanalysis.ai/
- LMSYS Chatbot Arena: https://lmarena.ai/
- SWE-bench: https://www.swebench.com/
- Provider model and structured-output documentation linked from official provider docs.

## Judgment and limitation
A model's overall leaderboard rank does not prove suitability for a particular workload. Before launch, replace broad groupings with per-task placements, dated benchmark snapshots and notes on benchmark limitations. Remove unsupported candidates rather than inventing a rank.
