---
title: "Does Every Problem Need a Multi-Agent System?"
summary: "Architectural complexity versus actual necessity"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 108
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Here's a workflow: take an incoming customer email, figure out what the customer wants, look up their account and order, check the relevant policy, and draft a reply.

You can build this as one agent with access to a few tools. Or you can build it as five agents: a classifier agent, an account agent, an order agent, a policy agent and a writer agent, coordinated by an orchestrator agent. The second version makes a much better architecture diagram. Whether it makes a better system is a different question.

While working on agent-centric deployment design, I was drawn to the idea of *one logical agent* with multiple deployment targets: keep the agent itself simple and singular, and handle variation elsewhere. That pushed me to ask the broader question: when is splitting into multiple agents actually justified?

## Three ways to build the same thing

**Single-agent orchestration.** One agent, one context, a set of tools. The model decides which tools to call and in what order. Simple to build, simple to trace, limited by how much one context can hold.

**Deterministic pipeline.** Fixed stages in code: classify, then retrieve, then check policy, then draft. Each stage may use a model, but the flow is fixed. Predictable and testable, inflexible when requests don't fit the pipeline.

**Multi-agent delegation.** Several agents with their own instructions and tools, passing tasks and results between them. Flexible and modular in theory, but every handoff is a new boundary.

## What extra agents cost

**Context duplication.** Each agent needs enough context to do its job. Often that means the same customer details, conversation history and policies get re-sent to several agents, multiplying tokens and cost.

**Coordination errors.** Handoffs lose information. Agent A summarizes for agent B, and the summary drops the one detail that mattered. Agents can disagree, loop, or each assume another one handled something.

**Observability.** Debugging a single agent means reading one trace. Debugging five means reconstructing a conversation between them, with failures that might originate three handoffs before they surface.

**Evaluation.** You now have to evaluate each agent *and* their interactions. A system can fail even when every agent passes its own tests.

## When splitting is justified

There are real reasons to split, and they're mostly the same reasons you'd split any software system:

- **Independent ownership.** Different teams own different capabilities and need to change them on their own schedules.
- **Independent scaling.** One part of the workload has very different volume or latency needs.
- **Isolation.** A component needs different permissions or data access, and keeping it separate enforces that boundary.
- **Context limits.** The task genuinely doesn't fit in one context, even with retrieval.

"It feels more modular" isn't on the list. Modularity can be achieved inside one agent with well-designed tools.

My default is to start with one clear responsibility and split only when one of these reasons is concrete.

## How I'd compare them

Build the same synthetic task, such as the customer-email workflow above, three ways: single agent, pipeline and multi-agent. Run all three against the same scenario set, including:

- routine requests,
- requests that need information from several sources,
- requests where a tool fails mid-flow.

Measure **quality** (rubric-graded correctness and completeness), **cost** (total tokens across all calls) and **failure recovery** (what happens when a tool errors or a handoff drops information).

<!-- AUTHOR: Build and run this comparison before publishing results. Report all three, including if multi-agent wins on any dimension. -->

My expectation is that the single agent and the pipeline will match or beat multi-agent on quality for this kind of task, at lower cost, and that multi-agent's advantages will only appear when the task genuinely exceeds one context or needs isolation.

## Back to the question

Does every problem need a multi-agent system? The reasoning says no. Multiple agents add context duplication, coordination failures, and harder observability and evaluation. They're justified by the same things that justify splitting any system: ownership, scaling, isolation and real capacity limits.

What remains uncertain is how these trade-offs shift as models get larger contexts and better at following instructions. Some of today's reasons to split may disappear, and others may appear. Running the comparison again with each new model generation would be the honest way to keep checking.
