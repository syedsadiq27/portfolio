---
title: "Should AI Agents Cache Their Reasoning?"
summary: "Reusing results without introducing stale decisions"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 119
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

I asked a simple question once: could an agent's reasoning results be stored, locally or in a database, so that repeated requests become easier to handle? It sounds like ordinary caching. It isn't, and working out why turned out to be more interesting than the question itself.

## Caching a response versus retaining a decision

**Caching a final response** means storing the output and returning it again for the same input. This is safe only when the output depends on nothing but the input. "What's the capital of France?" qualifies. "What's the status of my order?" does not. The answer depends on the state of the world at the moment of asking.

**Retaining a validated decision or plan** means storing *how* a problem was solved: which tools to call, in what order, with what checks. That plan is then re-executed against current state. The reasoning is reused; the data is fresh.

The second is far more useful for agents, and far harder to get right.

## What a reusable artifact needs to capture

A useful cache entry isn't just "input → output." It needs:

- **The task**, described in a normalized form, so that equivalent requests can be matched.
- **The assumptions**: what had to be true for this plan to be valid, such as the tool versions, the data schemas and the policy in effect.
- **The outcome**: did the plan succeed, and how was success verified?
- **The relevant state**, or a fingerprint of it, so the system can tell whether things have changed.

An illustrative schema (a design sketch, not an implementation):

```yaml
artifact_id: plan-7c21
task_signature: "refund_status_lookup(order_id)"
plan:
  - tool: orders.get        # v3
  - tool: payments.refund_status   # v2
  - check: "refund.order_id == order.id"
assumptions:
  tool_versions: { orders.get: 3, payments.refund_status: 2 }
  policy_version: refunds-2026-11
state_fingerprint: "schema:orders@41,payments@17"
permissions_scope: "customer_self"
created: 2026-12-03
validated_runs: 48
last_failure: null
expires: 2027-01-03
```

## The hard parts

**Cache keys.** Two requests that look different may be the same task ("where's my refund?" vs "did my money come back?"), and two that look alike may not ("refund my order" vs "refund status of my order"). Keying on raw text misses the first; keying too loosely catches the second.

**State fingerprints.** The plan depends on the world. If a tool's response format changes, or a schema adds a field that matters, the plan may silently become wrong. Fingerprinting relevant state, such as schema versions and tool versions, lets the system detect that and refuse reuse.

**Versioning.** Plans should be tied to the versions of tools and policies they were validated against. When either changes, the plan is suspect until re-validated.

**Permissions.** A plan validated for an admin must never be reused for a customer. The permission scope is part of the key.

**Expiry and invalidation.** Even with fingerprints, some changes can't be detected. Time-based expiry is a crude but honest backstop. Explicit invalidation, such as "the refund policy changed, drop all refund plans," is better when you can wire it up.

## Avoid relying on hidden reasoning

One tempting shortcut is to store the model's internal reasoning text and replay it. I'd avoid that. A model's written reasoning isn't guaranteed to reflect how it actually reached its answer, and it's tied to one model version. What's worth caching is the *observable, validated artifact*: the plan, the checks and the outcome, which can be inspected, tested and re-executed.

## How I'd test it

Compare a reuse-enabled agent against a fresh-reasoning baseline on:

- **Repeated tasks with unchanged state**, where reuse should be correct and cheaper.
- **Stale data**: the underlying records changed. Reuse must still produce current answers, since it re-executes against fresh state.
- **Policy changes**: the rules changed. Reuse must be invalidated.
- **Novel requests** that superficially match a cached task. Reuse must not trigger.

Measure correctness, latency and cost for each group.

<!-- AUTHOR: Run this test and report results here, including failure cases. Don't publish numbers until measured. -->

## Back to the question

Should AI agents cache their reasoning? Not their responses, generally, and not their hidden reasoning text. But retaining validated plans, with their assumptions, state fingerprints, permission scope and expiry, and re-executing them against fresh data is a plausible way to make repeated work cheaper and more consistent.

What remains uncertain is how often invalidation can be made reliable in practice. Every undetected change is a path to confidently wrong behavior. The experiment above is designed to find out how often that happens, and whether the savings survive the safeguards.
