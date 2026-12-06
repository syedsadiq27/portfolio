---
title: "When Should an AI Agent Not Use an LLM?"
summary: "Deterministic execution versus probabilistic reasoning"
draft: true
noted: "2026-04-09" # when the idea came up in conversation
order: 105
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

If someone asks your agent "what's the sales tax on a $240 order shipped to a state with a 6.25% rate?", there's exactly one right answer: $15.00. No ambiguity, no judgment, no creativity required. A language model will *usually* get it right. A three-line function will *always* get it right, in microseconds, for free.

This seems obvious when stated plainly, yet agent architectures routinely send deterministic work through a model, because the model is the hammer they have. In my ReflexCore design, unfamiliar tasks escalate to a model, while well-understood tasks can be handled by a smaller, deterministic mechanism. I want to make the case for that division more generally.

## Four questions to classify a task

**1. Is the input ambiguous?** "Refund order 4471" is unambiguous. "Can you sort out the mess with my last order?" is not. Ambiguity is where models earn their cost: interpreting intent from messy language.

**2. What's the risk of being wrong?** For a summary, a small error is tolerable. For a payment, a permission change or a medical dosage, it's not. Higher risk pushes toward deterministic logic and verification.

**3. Is the desired output determined?** Calculations, lookups, format conversions and rule application have one correct answer. If you can write the test, you can usually write the function.

**4. Is the task novel?** A task the system has seen hundreds of times with a stable procedure is a candidate for a fixed workflow. A task it has never seen needs flexibility.

High ambiguity and novelty push toward a model. High risk and determinism push toward code. Most real requests are a mix, and the architecture should reflect that.

## Patterns that use the model only where it helps

**Routers.** A lightweight classifier, sometimes a model, sometimes rules, decides which path a request takes. Known intents go to deterministic handlers; everything else goes to a model.

**Structured functions.** Let the model do the interpretation, then hand off to code. The model turns "how much tax on my order to Illinois?" into `calculate_tax(order_id=..., state="IL")`, and the function does the math. The model never computes the number itself.

**Fallback.** Deterministic handlers should fail loudly when inputs don't fit, such as a missing field or an unknown state, and *then* escalate to a model or a human. The fallback is a feature, not an embarrassment.

## How I'd benchmark it

Take a known task with a deterministic solution, such as tax calculation, date arithmetic or unit conversion. Build:

- a **deterministic implementation**, and
- a **model-only implementation**, where the model computes the answer from the prompt.

Run both on a test set of known cases, and include **ambiguous inputs** like "ship it to Springfield" (which state?) or "next Friday" said on a Friday. Measure accuracy, latency and cost.

<!-- AUTHOR: Run this benchmark and add the real results. Include the number of cases, how ambiguous inputs were constructed, and how each approach handled them. -->

I expect the deterministic version to win clearly on accuracy, speed and cost for well-formed inputs. The interesting part is the ambiguous inputs. The function will fail or reject them; the model may handle them gracefully, or may confidently guess. That's precisely the argument for a hybrid: code for the determined part, a model for interpreting the ambiguous part, and an explicit decision about which is which.

## The cost of always reaching for a model

Every unnecessary model call adds latency, cost, variance (the same input can produce different outputs), and an evaluation burden. You now need to test something that could have been proven correct. Over thousands of requests a day, these add up to a system that is slower, more expensive and harder to trust than it needs to be.

## Back to the question

When should an agent not use an LLM? When the output is determined, the risk of error is high and the input is well-formed. In those cases code is cheaper, faster and verifiably correct. The model's value is in ambiguity and novelty, and the architecture should reserve it for those.

What I'm unsure about is the boundary. The classifier that decides "this is deterministic" can itself be wrong, and its mistakes route ambiguous inputs into rigid code. How to make that routing decision robust, and how to detect when it's wrong, is the next thing to test.
