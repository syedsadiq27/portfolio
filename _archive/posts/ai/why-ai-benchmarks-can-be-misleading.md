---
title: "Why AI Benchmarks Can Be Misleading"
summary: "Component metrics versus real user outcomes"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 118
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

In a comparison I investigated, an improvement in agent execution time did not translate into an equivalent improvement end to end. The benchmark said one thing; the user's experience said another. Neither was lying. They were measuring different things.

That's the core problem with benchmarks: **a benchmark only answers the question its measurement boundary defines.** Draw the boundary around a component, and you learn about the component. The user doesn't experience components.

## Five ways a benchmark can mislead

**1. Task success versus answer quality.** "Did the agent complete the task?" and "was the result good?" are different questions. An agent can complete a task badly, such as filing a ticket in the wrong category, or produce a beautiful answer that doesn't complete the task.

**2. Latency percentiles.** Average latency hides the tail. A change can improve the median while making the slowest 10% of requests much slower, and those are the ones users remember and complain about.

**3. Test coverage.** A benchmark covers the cases someone thought to include. If 90% of test cases are easy, a system that's great at easy cases and terrible at hard ones scores well.

**4. Selection bias.** Benchmarks built from available data, or from cases where an older system worked, can systematically miss the requests that matter. Public benchmarks can also leak into training data, inflating scores without improving capability.

**5. Non-comparable workloads.** Comparing version A on last month's traffic with version B on this month's measures the traffic as much as the versions. Even in offline tests, different random seeds, settings or sample sizes can produce differences that look like improvements but are noise.

## A toy benchmark

All numbers here are invented for illustration.

An agent is evaluated on 100 tasks, split by difficulty:

- 70 easy tasks
- 30 hard tasks

**Version A:** 63/70 easy (90%), 21/30 hard (70%). Overall: 84/100 = **84%**.

**Version B:** 69/70 easy (98.6%), 15/30 hard (50%). Overall: 84/100 = **84%**.

Same headline. Very different systems. Version B is better on easy tasks and substantially worse on hard ones. If your users' important requests are the hard ones, B is a regression wearing a neutral score.

Now change the denominator. Suppose production traffic is 40% hard tasks, not 30%:

- A: 0.6 × 90% + 0.4 × 70% = 54% + 28% = **82%**
- B: 0.6 × 98.6% + 0.4 × 50% ≈ 59.2% + 20% = **79.2%**

The same two systems, re-weighted to the real workload, are no longer tied. The benchmark's mix was itself a hidden assumption.

## Explicit denominators

The habit I'd most recommend: always state the denominator. "84% task success" says little. "84 of 100 tasks, 70 easy and 30 hard, sampled from X" says enough for someone to ask the right follow-up questions. Better still, report per-category results alongside the aggregate, so regressions in a slice can't hide inside an average.

## Uncertainty

Small benchmarks are noisy. On 100 tasks, the difference between 84% and 87% may be well within run-to-run variation, especially with non-deterministic models. Before calling something an improvement, run multiple trials, report a range, and be suspicious of small differences on small samples.

## Measuring what users experience

For latency in particular: measure end to end, at the boundary the user experiences, on comparable workloads, and report percentiles. Component benchmarks are for diagnosing; end-to-end measurement is for deciding.

<!-- AUTHOR: Optionally add the real (non-confidential) example that prompted this post, with numbers you're able to share and the measurement boundary stated. -->

## Back to the question

How can a metric improve while the user's outcome doesn't change? When the metric's boundary, mix or sample differs from the user's reality. What the toy benchmark shows is that identical aggregate scores can hide opposite trade-offs, and that changing the workload mix changes the winner.

What I'm still uncertain about is how to build benchmarks that stay representative as products evolve. A benchmark that matched production a year ago may not now. Continuously re-weighting evaluation to match live traffic seems like the right direction, but I haven't seen it done well yet.
