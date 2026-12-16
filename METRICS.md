# Metrics

## North Star: qualified reports per week
A **qualified report** is a completed report on a workload with at least $1,000/month of modelled savings, or one that was shared publicly. This is a lead-gen tool people use a few times a year, so visits and daily actives would reward the wrong thing. Qualified reports track both parts of the business: users getting real value, and Meterline getting leads it can sell to.

## Three input metrics
1. **Completion rate:** share of visitors who reach a results page. If people drop at the form, the tool is too hard. This is what the plain-English intake should improve.
2. **Share rate:** share of reports whose public link is opened by someone else. This is the growth loop. Each shared report is free distribution.
3. **Report to call-booked rate** for reports above $1,000/month savings. This is where users turn into Meterline pipeline.

## What to instrument first
- Funnel events: landed, started form, used intake, saw results, saved email, opened share link, clicked "Discuss committed capacity", booked call.
- Savings band of each report (under $50, $50-$1,000, over $1,000), so we can see how many reports are worth a sales call.
- Intake outcomes: success, fallback to manual form, timeout. Cost per intake call.
- Source (HN, X, Reddit, direct) so each channel's cost per qualified report is known.
Keep it simple: server-side event log in the same database as reports, no heavy analytics tool at first.

## Number that would make us change direction
If after 1,000 completed reports **fewer than 5% have over $1,000/month of savings**, the audience is too small-spend for Meterline and we should change who we target, for example teams with a larger spend, instead of improving the page. A second trigger: if share rate stays under 2% after the first month, the report is not worth sharing and the growth loop needs redesign (new share card, a benchmark stat, or a "compare with similar teams" view).
