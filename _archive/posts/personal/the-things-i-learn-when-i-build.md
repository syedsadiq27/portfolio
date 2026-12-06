---
title: "The Things I Learn When I Build"
summary: "Learning through experimentation"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 180
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

My civilization game, Rise of Civilizations, started with an ambitious design: provinces with asymmetric resources, productive buildings, a workforce separate from population, education producing specialists, infrastructure networks, morale. On paper, it all fit together.

Then I started building and testing, and the design changed. Simplifying it became part of learning what the game actually needed. This post records what building taught me that planning didn't.

<!-- AUTHOR: Verify the before-and-after decision described below against your own notes, and adjust the details to match what actually happened. -->

## Building creates feedback

A plan can't push back. A prototype does. As soon as something runs, it shows you what you didn't think about: rules that interact strangely, numbers that don't balance, mechanics that seemed interesting but turn out to be tedious.

## Constraints become visible

Plans tend to assume everything is possible. Building reveals constraints: time, complexity, how much a player can keep track of. Those constraints shape the design more than any plan does.

## Debugging teaches the system

When something doesn't behave as expected, finding out why teaches you how the system actually works, as opposed to how you thought it worked. Debugging is learning.

## Failed assumptions

The most valuable thing building produces is a record of assumptions that turned out to be wrong. Not every feature that works matters, and not every plan that made sense survives contact with a prototype.

## A before-and-after decision

**Before:** the first design included production buildings from the start, alongside the resource system. Every building would produce something, with workers and upkeep.

**What changed:** in thinking about testing, it became clear that with buildings in the prototype, I couldn't tell whether interesting decisions came from resources or from buildings. The core question was whether resource differences change player choices.

**After:** the plan became to test a small resource model first, possibly without production buildings, and add systems only if the core loop worked.

That's not a success story; the experiment hasn't run yet. It's a record of a decision that changed because building forced the question.

## Transferable lessons

Some lessons that seem to apply beyond this project:

- Test the core before adding layers.
- Name the behavior a feature should produce, then check whether it does.
- Prefer removing complexity to adding it.
- Keep a record of what changed and why.

## Back to the question

What do experiments teach that plans can't? Feedback, constraints, how the system really behaves, and which assumptions were wrong. What this project supports is that building is a way of thinking, not just a way of executing a plan.

What I don't know yet is whether the simplified resource model will hold up in playtests. That result will be the next lesson.
