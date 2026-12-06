---
title: "Reflexes vs Reasoning in Artificial Intelligence"
summary: "When intelligence should act without expensive deliberation"
draft: true
noted: "2026-04-09" # when the idea came up in conversation
order: 2
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

When you touch a hot stove, you don't deliberate. Your hand moves before you've formed a sentence about it. When you plan a trip, you deliberate a lot. Psychologists have popularized this split as fast and slow thinking. I don't want to lean on the biology too hard, since an AI agent is not a nervous system, but the engineering intuition is useful: not every decision deserves the same amount of thought.

Today, most AI agents have only one mode. Every step, however routine, goes through the same expensive deliberation: a full language-model call. ReflexCore is my attempt to sketch what a second mode might look like. It is an architectural hypothesis, not a demonstrated result, and I'll try to be clear throughout about which parts are proposed and which exist.

## The two paths

**The reflex path** is deterministic. It handles tasks the agent has seen before, in contexts it recognizes, with a track record of success. It executes a known plan: a sequence of tool calls, a rule, a validated workflow. It is fast, cheap and predictable.

**The reasoning path** is a language model. It handles novelty, ambiguity and anything the reflex path isn't confident about. It is slower and more expensive, but flexible.

Between them sits a **reflex gate**: the component that decides which path a task takes.

## How the gate decides

The gate considers three things (*proposed*):

1. **Task type.** Does this request map to a known task class?
2. **Context.** Do the conditions match the ones under which the reflex was learned, such as the same tools, the same data shapes and the same permissions?
3. **Historical outcomes.** How often has this reflex succeeded on comparable inputs, and how recently?

These produce a confidence score. Above a threshold, execute the reflex. Below it, escalate to reasoning.

A novel task escalates by default. A familiar task *might* execute directly. The word "might" matters. Familiarity is necessary but not sufficient.

## The feedback loop

The design only works if outcomes flow back into the gate (*proposed*). Every execution, reflex or reasoned, produces a result that can be checked: did the tool call succeed, did the validation pass, did a human override it? Those outcomes update the confidence associated with that task class.

When the reasoning path solves a new task successfully and repeatedly, its plan becomes a candidate reflex. When a reflex fails, its confidence drops, and the next similar task escalates.

## The problem of stale reflexes

Human reflexes go wrong when the environment changes. If you move to a country that drives on the other side of the road, your instincts at crossings are suddenly dangerous. Agent reflexes have the same failure mode. An API changes its response shape. A business rule changes. A plan that worked a thousand times is now subtly wrong, and the track record says it's safe.

So the gate cannot rely on history alone. It needs signals that the world has shifted: schema checks, version fingerprints on tools and policies, and confidence that decays with time and with distance from the conditions in which the reflex was learned. A stale reflex that executes confidently is worse than no reflex at all.

## Proposed versus implemented

To be explicit about the current state:

- **Proposed:** the reflex gate, confidence scoring, feedback-driven promotion of plans to reflexes, and decay.
- **Implemented:** <!-- AUTHOR: list which components you have actually built, if any, and link to code or a diagram. --> nothing I'd yet call evidence.

<!-- AUTHOR: Add an architecture diagram showing the gate, both paths and the feedback loop. Label proposed components visually distinct from implemented ones. -->

## How I'd test it

The experiment is simple to describe. Build a set of tasks with two groups: familiar tasks the agent has executed many times, and novel tasks it hasn't seen. Then run both through the gate and record:

- whether the gate routed each task correctly,
- the correctness of the result on each path,
- latency and cost.

Include a third group: familiar-*looking* tasks whose underlying conditions have changed. That group is where the design either works or doesn't.

<!-- AUTHOR: Report results here once the experiment exists. Do not fill in numbers until then. -->

## Back to the question

Should an agent have reflexes? The case for it is intuitive: routine work shouldn't cost the same as novel work. The case against is that reflexes fail silently when conditions change, and language models, whatever their flaws, at least look at the current situation each time.

What the reasoning supports so far is that a two-path design is plausible *if* the gate is conservative and the feedback loop is honest about failure. What remains uncertain is whether a gate can detect "this looks familiar but isn't" reliably enough to be trusted. That's the next experiment.
