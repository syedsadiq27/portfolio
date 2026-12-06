---
title: "The Next Evolution of AI Agents"
summary: "Specialized models, memory and orchestration"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 107
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Forecasts about AI agents age badly. I'd rather not add another one. Instead, here is a set of architectural hypotheses about where agents might go next, each one something that could be built small and tested against a simpler alternative. My question about storing reasoning results is what got me here: it points toward agents that retain useful knowledge across requests, rather than starting fresh each time.

The common thread is that I expect the interesting engineering to happen *around* the model, in how memory, specialized components, tools and verification fit together.

## Hypothesis 1: Persistent state beats statelessness for recurring work

Today's typical agent is stateless: each request gets a prompt and a model call, and nothing persists. For one-off questions, that's fine. For an agent that handles the same kinds of tasks for the same users or systems repeatedly, it seems wasteful.

The hypothesis: retaining *validated* knowledge, such as plans that worked, facts confirmed by tools, and user preferences given explicitly, improves accuracy and cost on recurring work.

The risk: persistent state goes stale, leaks across permission boundaries and accumulates errors. A stateless agent can't remember wrong things.

## Hypothesis 2: Specialized components outperform one general model for structured subtasks

Not every step needs a large general model. Classification, extraction, routing and validation might be handled by smaller models or plain code, with the large model reserved for open-ended reasoning.

The risk: more components means more interfaces, more failure modes and more things to evaluate.

## Hypothesis 3: Verification becomes a first-class layer

Agents that act need to check their work: confirm that a tool call did what was intended, that an output satisfies its constraints, that a claim is supported by retrieved evidence. I expect verification to move from an afterthought to a standard architectural layer, partly deterministic and partly model-based.

## Hypothesis 4: Tool interoperability standardizes

Bespoke integrations between each agent and each system don't scale. Protocols for exposing tools and context, MCP being one example, suggest a future where agents discover and use capabilities through common interfaces. That doesn't solve authorization or correctness, but it reduces integration cost.

## Hypothesis 5: Selective reasoning

Rather than reasoning maximally on every step, agents decide how much deliberation each step deserves: none for routine actions, more for novel or risky ones. This is the core idea behind my ReflexCore work.

## The costs nobody puts on the roadmap

Every hypothesis above adds something to maintain. Memory needs retention policies, deletion paths and access controls. Specialized components need their own evaluations. Verification layers have false positives that block legitimate work. Selective reasoning needs a gate that can itself be wrong.

There's also a safety dimension: agents that remember and act are agents whose mistakes compound. Each new capability should come with a clear answer to "how do we notice when this goes wrong, and how do we undo it?"

## A small, testable prototype

To keep this honest, here's a prototype small enough to build and evaluate:

- **Task:** a recurring workflow, such as triaging incoming support tickets into categories and drafting a first response.
- **Baseline:** a stateless agent that calls a general model for every ticket.
- **Candidate:** an agent with (a) a memory of validated category decisions, (b) a small classifier for routine categories, (c) a verification step that checks drafts against policy, and (d) escalation to the general model only for low-confidence tickets.

**What would falsify the candidate's advantages:**

- It's no more accurate than the baseline on a held-out set.
- Its cost savings disappear once you include the effort of maintaining memory and the classifier.
- It fails worse than the baseline when categories or policies change.
- Its verification layer blocks more good drafts than bad ones.

<!-- AUTHOR: If you build this prototype, report the results, including if the simpler stateless baseline wins. -->

## Back to the question

What's the next evolution of AI agents? Framed as hypotheses rather than predictions, the most plausible directions involve persistent validated state, specialized components, verification and selective reasoning, all of which add maintenance cost and new failure modes alongside their benefits.

What the analysis supports is that each of these needs to beat a simpler stateless system on real measurements before it deserves the word "evolution." What remains uncertain is whether their benefits compound or their complexities do. Building the small prototype above, and being willing to let the baseline win, is the next experiment.
