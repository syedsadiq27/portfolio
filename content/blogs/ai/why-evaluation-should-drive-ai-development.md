---
title: "Why Evaluation Should Drive AI Development"
summary: "Evaluation as an engineering feedback mechanism"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 3
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

You change one line in an agent's instructions. Maybe you add "always confirm the order number before issuing a refund." You try it on three examples. It works beautifully. You ship it.

A week later, someone notices that the agent now asks for an order number even when the user is asking a general policy question, and the conversation stalls. Nobody tested that path. The change was an improvement in the cases you looked at and a regression in the cases you didn't.

This is the normal state of AI development without evaluation. Changing an agent is easy. Knowing whether the change made the system better is hard.

## Evaluation as a feedback loop, not a report card

The common pattern is to treat evaluation as something you do at the end: a benchmark run before a launch, a number for a slide. I think it belongs in the development loop itself, the same way tests belong in the loop for ordinary software.

That loop looks like this:

1. **Establish representative scenarios.** Not just the happy path, but the edge cases, ambiguous requests and adversarial inputs your system will actually see.
2. **Define what "good" means** for each scenario: correctness, completeness, tone, policy compliance, whatever applies.
3. **Run the baseline and the candidate** against the same scenarios.
4. **Inspect failures, not just scores.** A score tells you where to look; it doesn't tell you what's wrong.
5. **Gate releases** on not regressing what already works.

## The building blocks

**Scenario datasets.** A curated set of inputs with expected properties. Start small, around fifty good scenarios, and grow it every time production surprises you. Each production failure should become a new test case.

**Deterministic assertions.** Many properties can be checked without judgment: did the agent call the refund tool? Did the output contain a valid order ID? Did it stay under the length limit? These are cheap, fast and reliable. Use them wherever possible.

**Model graders.** For properties that need judgment, such as "is this answer helpful?" or "is the tone appropriate?", a second model can score outputs against a rubric. These are useful, but they are measurement instruments with their own error rates.

**Human calibration.** Periodically, have people grade a sample of the same outputs and compare with the model grader. If they disagree often, the grader is measuring something other than what you think.

**Release gates.** A rule like "no scenario category may drop more than two points, and no previously passing critical scenario may fail" turns evaluation into a decision rather than a dashboard.

## Offline and online evaluation

**Offline evaluation** runs before deployment, on curated scenarios. It's controlled and repeatable, but only as good as your dataset.

**Online evaluation** observes the system in production: task completion rates, escalations to humans, user corrections, follow-up questions that suggest the first answer missed. It reflects reality but is noisy and arrives after the fact.

You need both. Offline evaluation catches regressions before users do. Online evaluation tells you what your offline dataset is missing.

## A synthetic example

Here is an illustrative regression. The numbers are invented for explanation, not taken from any real system.

A support agent is evaluated on 200 scenarios across four categories. The candidate version adds the "confirm order number" instruction.

- Refund requests: baseline 82% pass, candidate 94% pass.
- Order status: baseline 90%, candidate 91%.
- General policy questions: baseline 88%, candidate 71%.
- Account changes: baseline 85%, candidate 84%.

The overall pass rate barely moves, from 86.25% to 85%. A single aggregate number would say "roughly neutral." The per-category view says "big win in refunds, serious regression in policy questions." Inspecting the failing policy scenarios shows the agent demanding order numbers that don't exist.

That is the entire argument for evaluation in one example. The useful information was in the breakdown and the failure inspection, not the headline score.

<!-- AUTHOR: Replace or supplement with a synthetic example from your own evaluation framework (the public llm-eval-reliability-framework repo). Avoid any employer metrics. -->

## The limits of graders

Model graders have biases. They can favor longer answers, answers that sound confident, or answers in the grader's own style. They can be inconsistent across runs. Rubrics can be ambiguous in ways that only show up when two humans disagree. None of this makes graders useless. It makes them instruments that need calibration, like any other.

## Back to the question

Should evaluation drive AI development? What the example supports is that without it, you're steering by anecdote: the three examples you happened to try. With it, you can see trade-offs that aggregate intuition hides.

The uncertainty that remains is about coverage. An evaluation suite is a model of the world your system will face, and every production surprise is evidence that the model is incomplete. The next step for me is measuring how quickly production failures can be turned into new scenarios, because that loop, more than any single score, determines whether evaluation keeps up with reality.
