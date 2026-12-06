---
title: "Software Engineering Is More Than Writing Code"
summary: "Ownership, reliability and decision-making"
draft: true
# noted: unverified — no conversation date found
order: 124
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

If you measured engineers by lines of code, the best engineer on many teams would look unproductive. They might spend a week writing very little: asking questions about a requirement, finding that half of it was based on a misunderstanding, writing a short design note, adding one test that would have caught last month's outage, and talking another team out of building something that already existed.

A system's success depends on more than its implementation. It also depends on decisions about what to build, who owns it, how it's verified and how it's operated. I've come to think of engineering as **accountability for outcomes**, not production of output.

## The outcomes that matter

I'd evaluate engineering work by what it enables:

- **Maintainability:** can someone else understand and change this safely a year from now?
- **Reliability:** does it keep working when its surroundings misbehave?
- **Safe change:** can the team ship improvements without fear?

Code is one artifact that contributes to those outcomes. It's an important one, but not the only one, and sometimes not the most important.

## Requirements

The most expensive bugs are often requirements bugs: building the right thing wrong is fixable; building the wrong thing right is waste. Engineering includes asking "what problem are we solving, for whom, and how will we know it's solved?", and pushing back when the answer is unclear.

## Reliability

Shipping a feature is the start of its life, not the end. Engineers who think about timeouts, failure modes, monitoring and rollback *before* launch prevent incidents that no amount of clever code would.

## Communication

A design that only its author understands is fragile. Writing clear design notes, documenting decisions and their reasons, and explaining trade-offs to non-engineers are engineering work. They determine whether the next person makes the system better or accidentally breaks it.

## Incident learning

Every incident is expensive information. Teams that write honest, blameless reviews, asking what made the failure possible rather than who caused it, and then actually fix the contributing conditions, improve over time. Teams that patch and move on tend to meet the same failure again in a new form.

## Testing

Tests are a form of communication with the future: "this is what the code is supposed to do, and here's proof it still does." The value isn't in coverage numbers; it's in tests that would fail if something important broke.

## Trade-offs

Almost every engineering decision trades something: speed for safety, flexibility for simplicity, consistency for availability. Good engineering makes those trades explicitly and writes them down, so they can be revisited when circumstances change.

## An illustrative example

Here's an illustrative scenario, not a real event. A team is asked to build an automated retry system for failed payments, estimated at three weeks of work. An engineer, before starting, looks at the failure data and finds that most failures come from a single cause: an expired card that the customer has already updated, but the update isn't propagated to the billing system. A small fix to the propagation, a day's work, resolves the majority of failures. The retry system gets built later, smaller, for the remaining cases.

The most valuable contribution there was a question and an investigation, not code.

<!-- AUTHOR: Replace or supplement the illustrative example with a real, non-confidential decision from your own experience that mattered more than code volume. Verify the details before publishing. -->

## Why this framing matters

When engineering is measured as output, teams optimize for visible activity: more features, more pull requests, more lines. When it's measured as outcomes, they optimize for the system's health: fewer incidents, faster safe changes, less wasted work. The second is harder to measure, which is exactly why it's easy to neglect.

## Back to the question

Is software engineering just writing code? The reasoning and example suggest it isn't. The highest-leverage work often happens before or around the code: clarifying requirements, designing for failure, communicating decisions, learning from incidents and making trade-offs explicit. Code is the most visible artifact of engineering, not its whole.

What remains uncertain for me is how to make outcome-focused work *visible* and fairly recognized. A prevented incident leaves no trace; a feature does. Finding better ways to measure and reward the invisible work is a problem I'd like to think about more.
