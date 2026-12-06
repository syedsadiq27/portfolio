---
title: "Is an LLM Still Just a Next-Token Predictor?"
summary: "How LLMs evolved into modern reasoning systems"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 101
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

"It's just predicting the next token." You've probably heard this said of large language models, sometimes as a technical description and sometimes as a dismissal. I wanted to understand how a system built around that objective ended up writing code, answering questions and participating in multi-step reasoning workflows.

My conclusion is that the sentence is true and incomplete. Next-token prediction describes how the model is *trained*. It isn't a complete description of what a deployed system *does*. And the gap between the two is more interesting than either the hype or the dismissal.

## A toy example

Take the sentence "The capital of France is ___". A model that predicts the next word well must assign high probability to "Paris." To do that reliably across millions of such sentences, it has to encode something that functions like knowledge of capitals.

Now take "def fibonacci(n): if n <= 1: return n; return ___". To predict what comes next, the model has to have absorbed patterns of how recursive functions are written. Scale that up across a large share of the written internet, code and text, and the objective forces the model to internalize a great deal of structure. The objective is simple; what's needed to satisfy it is not.

That's the core insight: **a simple training objective can require complex internal capabilities.**

## The layers of a modern system

When people interact with an AI assistant today, they are rarely interacting with a raw next-token predictor. There are several distinct layers:

1. **Pretraining.** The model learns to predict text over a huge corpus. This is where "next-token predictor" is most literally true. The result is a model that can continue text, but isn't necessarily helpful, honest or well-behaved.
2. **Post-training.** Instruction tuning and reinforcement learning from human or AI feedback shape the model toward following instructions, answering helpfully and declining harmful requests. The objective is no longer only "predict the corpus"; it's "produce responses people prefer."
3. **Inference-time reasoning.** Some models are trained and prompted to generate intermediate steps before an answer. More computation at inference time often improves results on hard problems.
4. **Tool use.** The model can emit structured calls to a calculator, a search engine or a code interpreter, and incorporate the results. Arithmetic it would get wrong by "prediction" it gets right by delegation.
5. **System orchestration.** Around the model sits software: retrieval, memory, validators, retries and routing. The product's behavior is a property of the whole system, not the model alone.

Calling all of that "next-token prediction" is like calling a modern car "controlled explosions." Accurate at one level, uninformative at the level you care about.

## A tool-using task

Ask an assistant: "What is 4,817 × 9,263, and is the result prime?" A pure predictor might produce a plausible-looking but wrong number. A tool-using system writes a short program, runs it, and reports the exact product and that it's obviously not prime, since it's the product of two integers greater than one. The model's job shifted from *knowing* the answer to *knowing how to get* the answer. That is still generated token by token, but the capability comes from the system design.

## Capability versus mechanism

It's worth separating two questions that often get merged:

- **Mechanism:** how does the system produce outputs? (Predicting tokens, conditioned on context, inside a larger software system.)
- **Capability:** what can the system reliably do? (This must be measured, task by task.)

Fluent output is not proof of reliable reasoning. Models can produce confident, well-structured explanations that are wrong. But the training objective also doesn't *cap* capability. "It's just predicting tokens" doesn't tell you what it can or can't do. Only evaluation does.

And none of this settles questions about understanding or consciousness. Reasoning-like behavior in a model is evidence about its capabilities, not about its inner experience. I find it most productive to leave those questions open rather than let the capability debate stand in for them.

## Further reading

<!-- AUTHOR: Cite foundational literature before publishing, e.g. "Attention Is All You Need" (Vaswani et al., 2017), "Language Models are Few-Shot Learners" (Brown et al., 2020), "Training language models to follow instructions with human feedback" (Ouyang et al., 2022), and "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models" (Wei et al., 2022). Verify each citation. -->

## Back to the question

Is an LLM still just a next-token predictor? As a description of the pretraining objective, yes. As a description of a deployed system, with post-training, inference-time reasoning, tools and orchestration, no. The evidence supports treating the training objective and the system's capabilities as different questions, and answering the second one empirically.

The uncertainty I keep coming back to is *why* certain capabilities appear as models scale, and how predictable that is. Understanding the internal mechanisms behind specific behaviors, not just measuring the behaviors, is where I'd want to read and experiment next.
