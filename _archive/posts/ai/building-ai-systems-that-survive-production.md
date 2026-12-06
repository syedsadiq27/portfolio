---
title: "Building AI Systems That Survive Production"
summary: "Moving beyond successful demonstrations"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 109
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A demo runs once, on inputs chosen by the person giving it, with every dependency healthy. Production runs millions of times, on inputs chosen by strangers, while dependencies slow down, time out and change their behavior without warning.

A working AI demonstration tells me very little about how a system will behave in the second world. I've come to judge AI systems by a different standard: can they deliver predictable outcomes when their surroundings are unpredictable?

## What production adds

**Contracts.** Every tool an agent uses should have an explicit contract: input schema, output schema, possible errors, and side effects. When the model calls a tool with malformed arguments, the contract should reject it clearly rather than letting a half-valid request through.

**Timeouts.** Every external call needs a timeout, chosen deliberately. Without one, a single slow dependency can hold a request, and the resources behind it, indefinitely. Model calls need timeouts too, along with a plan for what happens when one fires.

**Retries, carefully.** Retrying a failed call is often right. Retrying a call that partially succeeded can be disastrous, for example charging a customer twice. Retries need backoff, limits, and awareness of which operations are safe to repeat.

**Idempotency.** Operations with side effects should be idempotent wherever possible: running them twice has the same effect as running them once. Idempotency keys on actions like "issue refund" turn a dangerous retry into a harmless one.

**Evaluation.** Before changes ship, they should be run against representative scenarios and gated on not regressing. After they ship, outcome metrics should confirm they behave as tested.

**Monitoring.** Track infrastructure signals (latency, error rates, saturation) *and* outcome signals (task success, escalations, user corrections). An agent can be fast and available while quietly doing the wrong thing.

**Access controls.** The agent should act with the permissions of the user it serves, never broader ones. Sensitive actions need explicit authorization outside the model's judgment.

**Rollout strategy.** New versions go to a small slice of traffic first, with clear rollback criteria. Model upgrades are deployments and deserve the same care as code deployments.

## A synthetic failure drill

Here is an illustrative drill, not a real incident, of the kind I'd want any production AI system to pass.

**Setup.** An agent handles order-status questions. It calls an order service and a shipping-carrier API, then writes a reply.

**Fault injected.** The carrier API starts responding in 8 seconds instead of 300 ms, and 20% of its calls return errors.

**Questions the drill should answer:**

1. Does the agent's call to the carrier time out at the configured limit, or hang?
2. Do retries back off, or do they pile onto the struggling API?
3. When carrier data is unavailable, does the agent say so honestly ("I can see your order shipped on Tuesday, but tracking details are temporarily unavailable"), or does it invent a delivery estimate?
4. Do dashboards show the degradation within minutes, and is the cause identifiable from traces?
5. Does overall latency stay within its objective for requests that *don't* need the carrier?

The third question is the one specific to AI systems. A conventional service fails with an error. A model under missing data might fail with a confident fabrication, which is much worse.

<!-- AUTHOR: If you run a drill like this on a system you can discuss publicly, add what actually happened. Clearly mark anything illustrative. -->

## Defining service objectives

"Reliable" needs numbers. Illustrative objectives for the agent above might be:

- 99.5% of requests complete without error over 30 days.
- p90 end-to-end latency under 4 seconds.
- At least 95% task success on the weekly evaluation set.
- Zero actions taken without a valid authorization check.

The first two are standard reliability objectives. The last two are specific to AI systems, and they're the ones teams most often forget to write down.

## Back to the question

What separates a demo from a service? Not the model. It's the contracts, timeouts, idempotency, evaluation, monitoring, access controls and rollout discipline that let the system behave predictably when dependencies don't. What the drill illustrates is that AI adds a failure mode traditional services lack: plausible fabrication under missing data.

What I'm still uncertain about is how to set meaningful objectives for output quality, as opposed to availability. Latency targets are well understood. "The answer was right 95% of the time" depends heavily on how "right" is measured, and that measurement can drift. Making quality objectives as dependable as latency objectives is the next problem I want to explore.
