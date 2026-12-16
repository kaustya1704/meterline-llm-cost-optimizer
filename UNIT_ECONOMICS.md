# Unit economics

All numbers are assumptions for a fictional company. They are meant to show the math, not to claim measured results.

## What a converted customer is worth
- Typical converted customer spends **$10,000/month** on LLM APIs (the tool targets teams saving over $1,000/month).
- Meterline buys capacity wholesale and resells at a 20% discount to list. Assume wholesale cost is 12% below list, so margin is about **8% of the customer's spend**.
- Gross margin per customer: $10,000 x 8% = **$800/month = $9,600/year**.
- Routing gateway fee: assume an extra 2% of spend, near 100% margin: +$200/month. Total **$1,000/month = $12,000/year**.
- Assume a 24-month average life. **Lifetime gross profit: about $24,000.**

## Customer acquisition cost by channel (no paid budget, founder time at $60/hour)
| Channel | Time per month | Cost | Reports from it | Cost per report |
|---|---|---|---|---|
| Show HN + X thread | 12 h | $720 | 600 | $1.20 |
| Reddit/HN comments | 20 h | $1,200 | 300 | $4.00 |
| Founder DMs | 15 h | $900 | 150 | $6.00 |
| SEO posts | 20 h | $1,200 | 150 (grows) | $8.00 |
Blended: about $4,020 for 1,200 reports = **$3.35 per report**.

## Conversion needed for profit
Funnel assumptions: 15% of reports show over $1,000/month savings, 10% of those book a call, and 25% of calls become paying customers.
- 1,200 reports x 15% = 180 high-savings reports
- x 10% = 18 calls
- x 25% = 4.5 customers
- Blended spend $4,020 / 4.5 = **CAC of about $890** against $24,000 lifetime profit: LTV/CAC is about 27. Even if every rate is half as good, CAC is about $3,560 and LTV/CAC is still about 6.7.
Break-even needs only about 1 customer per 5 calls booked-to-close at these costs. The risk is the top of the funnel, not the maths.

## What must be true for $1M ARR in 18 months
- $1M / $12,000 per customer-year = **about 84 customers**. With churn, plan for about 100.
- That is about 6 new customers per month.
- At a 25% call-to-customer rate: 24 calls a month.
- At 10% of high-savings reports booking a call: 240 high-savings reports a month.
- At 15% of reports being high-savings: **1,600 reports a month**, roughly 53 per day.
- 1,600 reports at $3.35 each is about $5,400/month of effort. That is plausible by month 6 if the share loop and the "price index" content work, but it requires that the average converted customer really is $10k/month and that the gateway fee is accepted.
The assumptions most likely to be wrong: 15% high-savings share, the 8% margin, and the 24-month life. The first customer calls should test them.
