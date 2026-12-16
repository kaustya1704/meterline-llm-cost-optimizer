# LLM prompts and output schema

## System prompt
You convert a user's plain-English description of LLM API usage into a draft structured workload. Extract only facts explicitly stated. Never invent exact token counts, model IDs, or request volumes. For missing values, return `null` and list the missing fields. Mark every inferred value with `inferred: true` and include a short reason. Do not calculate prices or savings. Return JSON only.

## User prompt template
Convert this workload description into at most 20 workload lines:
<description>
{{USER_DESCRIPTION}}
</description>
Use the schema below. If the description contains multiple jobs (for example an interactive chatbot and a nightly tagging task), create separate workload lines. Token counts must be null if not stated. Map task to one of: chat, classification, summarisation, code, rag, agentic. Map quality to frontier, balanced, or economy only when stated; otherwise null.

## Output schema (conceptual)
```json
{
  "workloads": [{
    "label": "string",
    "provider": "string|null",
    "modelId": "string|null",
    "requests": "number|null",
    "inputTokens": "number|null",
    "outputTokens": "number|null",
    "task": "chat|classification|summarisation|code|rag|agentic|null",
    "quality": "frontier|balanced|economy|null",
    "repeatedPrefixPct": "number|null",
    "batchablePct": "number|null",
    "inferred": ["field names"],
    "inferenceReasons": ["short explanations"]
  }],
  "missingFields": ["field names"]
}
```

Validate the response server-side with Zod. Reject unknown model IDs, negative values, out-of-range percentages and more than 20 lines. Show inferred fields with an “estimated” badge and require review before calculating.

## Failure behavior
On timeout, malformed JSON, schema failure, provider error or budget cap: show a clear notice and retain the manual form. Do not retry automatically. Limit description length to 8,000 characters and model output tokens.

## Experiments to document after implementation
TODO: Record actual prompt variants tried, test inputs that failed, observed model output and changes. Do not claim experiments that were not run.
