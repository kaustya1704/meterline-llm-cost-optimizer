# Customer conversations

**Disclosure: I did not have any real conversations with customers for this assignment.** I ran out of time before I could reach anyone. Everything below is desk research from public sources. It is not an interview, nobody answered my questions, and it should not be read as customer validation. I have checked each fact against the sources named. Where I could not verify something, I left it out.

## Public case 1: Sarthak Dhawan, co-founder of Turbo AI (startup founder)
- **Tool:** Claude Code, used for software development and faster product delivery.
- **Spend:** a ten-person team spends roughly $20,000 a month on AI coding tools. In April 2026 the bill rose to about $30,000.
- **Why the bill jumped:** Claude Code's Fast Mode was left switched on. It speeds up responses but costs much more per token.
- **What they changed:** they turned that setting off and started using lighter models for simple tasks.
- **Caching and batch pricing:** not disclosed in the sources I read.
- **Quote (his own words, from his Business Insider essay, July 2026):** "There was one month this year where we accidentally spent around $30,000 on Claude Code tokens."
- **Source:** Business Insider, July 2026 (as-told-to essay), also reposted on dnyuz.com.

## Public case 2: Peter Steinberger, creator of OpenClaw (open source maintainer)
- **Tool:** OpenAI Codex agents that review pull requests and look for security problems.
- **Spend:** $1,305,088.81 over 30 days, covering 603 billion tokens and 7.6 million requests across roughly 100 Codex instances run by a team of three. The top model shown was GPT-5.5.
- **Important context:** he joined OpenAI in February 2026 and OpenAI pays the bill, so he is not an independent developer paying for this himself. He also said the figure reflects Fast Mode pricing, which uses credits much faster. Turning Fast Mode off would cut the cost by a large amount, to a few hundred thousand dollars.
- **Caching and batch pricing:** not disclosed in the sources I read.
- **Sources:** Tom's Hardware and The Decoder, May 2026.

## Not used
I also looked for a third profile, a startup founder named Alex Boyd of DemandBird, with a reported spend of about $330 a month. I could not find a source that confirms that figure, so I have not used it.

## What public Reddit posts suggested
On 21 December 2026 I read Reddit's AI summary of public posts about monthly LLM spend, including a thread on r/developersIndia. I could not verify each quote, which come from anonymous users.
- Spend ranged from about $10-20 a month for one subscription to about $100-200 for heavy users, and one user said they spent around $2k on OpenRouter over a couple of months.
- One user wrote that their $20 plan "goes a lot further once you understand how prompt caching works."
- People suggested routing routine work to cheaper models, but warned that cheap models can cost extra retries.

## What this means for the product
Both verified cases show that a single setting (Fast Mode) can multiply a bill, and that people mention model choice and caching as ways to save. The cost engine models model choice, routing, caching, batch and committed capacity. It does **not** model retries or premium "fast" modes, so it can overstate savings from a cheaper model where retries are common. I listed this in the README limitations. I did not change the product because of this research, and I am not claiming it validates the $1,000 and $50 thresholds on the results page.

## What I would do next
Talk to at least three real people, show them the tool with their own numbers, and record the date, their own words, what surprised me and what I changed afterwards.