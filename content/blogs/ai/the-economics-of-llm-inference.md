---
title: "The Economics of LLM Inference"
summary: "Balancing cost, latency and quality"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 116
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

When people estimate the cost of an AI feature, they usually multiply tokens by price. That's the cost of a *call*. It's rarely the cost of a *result*.

A single user request might involve a classification call, two tool calls, a main model call, a validation call, and, when validation fails, a retry of the main call. Some requests fail entirely and get escalated to a person. The token bill for the one main call is real, but it's only part of what it costs to deliver one successful outcome.

Latency comparisons got me thinking about the resources consumed at each stage of an AI request. The relevant unit, I've concluded, is **cost per successful task**, considered alongside quality and latency.

## The components of cost

**Input tokens.** Everything sent to the model: system prompt, conversation history, retrieved documents, tool results. These often dominate. Long system prompts and generous retrieval are paid for on every call.

**Output tokens.** What the model generates, usually priced higher per token than input. Reasoning-heavy configurations may generate many tokens before the visible answer.

**Caching.** Many providers offer discounted pricing for repeated prompt prefixes. A stable system prompt and stable early context can be much cheaper on repeat calls, but only if the prompt is structured so the cacheable part comes first and doesn't change.

**Retries.** Every retry of a failed or invalid response repeats most of the cost. A 10% retry rate is roughly a 10% cost increase on that step, more if retries use longer prompts.

**Tool calls.** External APIs have their own costs and their own latency, and each tool result adds input tokens to the next model call.

**Failed outcomes.** A request that consumes tokens and still fails, whether escalated to a human or abandoned by the user, has cost without value. It also carries the human time of whoever picks it up.

## Fixed capacity versus usage billing

There are two broad ways to pay:

- **Usage billing:** pay per token. Cost scales smoothly with traffic, with no upfront commitment.
- **Fixed capacity:** reserved or self-hosted throughput. You pay for capacity whether you use it or not; marginal cost per request is low until you hit the ceiling.

Usage billing is simple and fits spiky or early workloads. Fixed capacity can be cheaper at high, steady volume, but idle capacity is pure cost, and running out of capacity is a latency problem.

## A hypothetical cost model

All numbers below are **invented assumptions** for illustration. They are not real prices.

Assume, per request:

- main call: 3,000 input tokens and 500 output tokens,
- a validation call: 800 input and 50 output,
- input price $1 per million tokens, output price $4 per million tokens,
- retry rate on the main call: 10%,
- task success rate: 90% (the other 10% escalate to a human at an assumed $2 of human time each).

Per-request model cost:

- main call: 3,000 × $1/M + 500 × $4/M = $0.003 + $0.002 = $0.005
- retries: 10% × $0.005 = $0.0005
- validation: 800 × $1/M + 50 × $4/M = $0.0008 + $0.0002 = $0.001
- total ≈ **$0.0065**

Cost per *successful* task, including escalations:

- model cost per success: $0.0065 / 0.9 ≈ $0.0072
- escalation cost spread over successes: (0.1 × $2) / 0.9 ≈ $0.222
- total ≈ **$0.23 per successful task**

The striking part of this made-up example: the model cost is about 3% of the total. Human escalation dominates. In this scenario, improving success from 90% to 95% saves far more than any token optimization could.

## Sensitivity

The useful exercise isn't the total, it's asking which assumption matters most:

- **Halve input tokens:** saves around $0.003 per success. Small.
- **Raise success rate from 90% to 95%:** escalation cost per success falls from about $0.22 to about $0.105. Large.
- **Double the retry rate:** adds around $0.0005. Small.

Different systems will have different sensitivities. That's precisely why it's worth building the model with your own numbers.

<!-- AUTHOR: Verify any real provider pricing before publishing, with the date checked. Keep the invented example clearly labelled. -->

## Back to the question

Is token cost the cost of an AI request? Only a part of it. Retries, tool calls, validation and, above all, failed outcomes change the economics. What the hypothetical model suggests is that cost per successful task can be dominated by failure handling, which makes quality improvements a cost lever as much as token reductions.

What I'm uncertain about is how to price quality differences that don't show up as outright failures: an answer that's correct but less useful, or a slower response that loses a user's attention. Those are real costs that don't fit neatly into a spreadsheet. Finding a way to account for them is the next step.
