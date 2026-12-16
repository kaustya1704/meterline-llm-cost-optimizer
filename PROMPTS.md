# Prompts

**Status:** the output schema and validation live in `src/lib/intake.ts` and are tested. The server-side LLM call that uses the prompt below is not deployed yet; the manual form is the working path.

## System prompt (intake)
```
You extract LLM workload details from a short description written by an engineer or founder.
Return ONLY JSON matching the schema. No prose.
Rules:
- Never invent numbers. If a value is not stated, set it to null and add the field name to "inferred": [] only if you estimated it from clear context.
- requests_per_month: integer. Convert "per day" x 30, "per week" x 4.3.
- input_tokens / output_tokens: per request. If the user gives words, use 1 word = 1.3 tokens.
- task must be one of: chat, classification, summarisation, code, rag, agentic.
- quality must be one of: frontier, balanced, economy.
- repeated_prefix_pct and batchable_pct: integers 0-100, null if not mentioned.
- One object per distinct workload line.
```

## Output schema
```
{ "lines": [ {
  "label": string,
  "model": string | null,
  "requests_per_month": number | null,
  "input_tokens": number | null,
  "output_tokens": number | null,
  "task": "chat"|"classification"|"summarisation"|"code"|"rag"|"agentic",
  "quality": "frontier"|"balanced"|"economy",
  "repeated_prefix_pct": number | null,
  "batchable_pct": number | null,
  "inferred": string[]
} ] }
```
The reply is parsed with Zod. Anything that fails parsing, has a value out of range, or arrives after the timeout is discarded and the user sees the manual form with the message "We couldn't read that automatically. Please fill in the fields."

## Why it is written this way
- JSON only plus a schema, so the result can be validated in code rather than trusted.
- Null instead of guessing, so missing numbers are shown to the user for review instead of silently invented.
- `inferred` list so the UI can mark estimated values.
- No cost math in the prompt. All arithmetic stays in the deterministic engine.

## What to try / known weak spots
TODO (fill from your own testing): record one input that broke an early version and what you changed. Example case to test: "a nightly job that tags 200k tickets" has no token counts, so the model must return null or mark them inferred.
