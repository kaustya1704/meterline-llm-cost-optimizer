# Product metrics

## North Star
**Qualified cost audits completed per week**: an audit is qualified when it includes at least one real workload, a non-trivial monthly spend estimate, and a completed result view. This is more useful than daily active users because a cost audit is an occasional high-intent task.

## Input metrics
1. Landing-to-start rate: whether the problem statement attracts the right visitor.
2. Start-to-completed-audit rate: whether workload entry is understandable and useful.
3. High-savings qualified audit rate: proportion of completed audits with meaningful potential savings and sufficient monthly spend to fit Meterline's committed-capacity offer.

## First instrumentation
Track anonymous session ID, referrer/UTM, workload count, provider mix, monthly request volume band, audit completion, result view, report save consent, CTA click and booked-call confirmation. Avoid logging raw prompts, API keys, email addresses or customer payloads in analytics. Use consent and retention controls.

## Direction-change threshold
If fewer than 20% of visitors who start an audit complete it after 100 starts, simplify intake and prioritize CSV import. If more than 70% of completed audits show under $50/month savings, reconsider the positioning or target audience. If users reject recommendations because they distrust quality tiers, prioritize eval-backed recommendations over additional pricing levers.
