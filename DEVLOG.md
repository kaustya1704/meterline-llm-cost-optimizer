# Dev log

Short record of the problems that broke the build or CI, and how each was fixed. The day-by-day record is in BUILD_LOG.md.

## CI failures
- CI runs #5 and #6 failed. The lint script was `eslint .`, which also scanned the `dist/` build output and reported over a thousand errors. I changed it to lint only `src`, `api` and `tests`. Every run after that is green.

## Deployment failures on Vercel
- Build error: `Cannot find name 'process'` in the `api/` functions. Fixed by installing `@types/node` and declaring the env type.
- The OG image function was 1.26 MB on the Edge runtime, over the Hobby plan limit of 1 MB. Fixed by moving it to the Node runtime.
- The first intake function was created inside `src/lib/`, so Vercel never deployed it. Moved to the root `api/` folder.

## Runtime failures
- `/api/report` crashed with `ERR_MODULE_NOT_FOUND` because a relative import had no `.js` extension. Fixed by adding it.
- The first LLM call returned HTTP 404 because the model name was wrong. I added server-side logging of the provider status code.
- Saving a report failed with Supabase `PGRST125 Invalid path` until the `SUPABASE_URL` environment variable was corrected.

## Still open
- Prices and benchmark tiers are not verified against official pages (see PRICING_SOURCES.md).
- No real customer conversations (see CUSTOMER_CONVERSATIONS.md).
- Commits exist on 4 days, not the 5 the brief asks for.