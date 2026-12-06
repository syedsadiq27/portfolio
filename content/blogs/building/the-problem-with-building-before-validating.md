---
title: "The Problem With Building Before Validating"
summary: "Testing assumptions early"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 135
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

In my civilization game, Rise of Civilizations, I had a design that looked great on paper. Provinces would have different resource profiles. Some would be rich in water, others in timber or stone. On top of that would come buildings, a workforce, education, infrastructure and trade routes. Each system was reasonable. Together, they formed an elaborate economy.

Then, in a design discussion, a simple question reframed it: **do resource differences actually change what players choose?** If players behave the same way no matter which province they start in, then every system built on top of those differences is decoration. And I hadn't tested that yet.

## A working implementation is not evidence

When you build something and it runs, it feels like progress. The feature exists. You can click it. But "it works" answers only whether the code does what you wrote. It doesn't answer whether anyone wants it, uses it, or behaves differently because of it.

That's true of game mechanics and product features alike. A feature that works perfectly and changes nobody's behavior has cost time and added complexity for nothing.

## Name the behavior first

Before building, it helps to write down the behavior the feature is supposed to create. For the resource system, it was something like:

> Players starting in different provinces should make noticeably different early decisions, such as what to build, where to expand and whom to trade with.

That sentence is testable. If players in water-rich and water-poor provinces all do the same thing, the hypothesis fails, and adding buildings won't fix it.

## Test the smallest version

The smallest version of the resource system doesn't need buildings, education or railways. It needs:

- a few provinces with different resource profiles,
- basic production and consumption,
- a few turns of play.

That's small enough to test with friends, even on paper or in a spreadsheet. If the core loop creates interesting decisions, expand. If it doesn't, change the incentives before adding anything.

## Feedback loops

A short loop of building something small, watching people use it and adjusting is worth more than a long loop where you build everything and then find out. The shorter the loop, the less work is wasted when an assumption turns out wrong.

## Opportunity cost

Every system built before validation is time not spent on the thing that might actually matter. In a solo project, that cost is especially sharp: there's no team to absorb it. Weeks spent on an education system for a game whose core economy isn't fun yet are weeks that could have fixed the core economy.

## What I've observed versus what I'm proposing

To be clear about where this stands:

- **Decided:** I chose to test a small resource model with friends before adding more buildings and mechanics.
- **Proposed:** the test itself. Give players contrasting starting provinces, play a fixed number of turns, and record what they build, where they expand and whether they trade.
- **Not yet observed:** results. I'll write those up separately once the playtest has actually happened.

<!-- AUTHOR: If you've run the playtest by the time you publish, add what actually happened, including surprises. Don't add outcomes that weren't observed. -->

## The same principle for products

The game example generalizes. For a product feature, the steps are the same:

1. Write down the behavior the feature should change.
2. Build the smallest version that could change it.
3. Put it in front of real people.
4. Expand only if the behavior actually changes.

## Back to the question

Why is building before validating a problem? Because a working implementation can look like progress while saying nothing about whether the feature matters. What the reasoning supports is naming the target behavior first, testing the smallest version that could produce it, and expanding only on evidence.

What I don't know yet is whether my resource differences change player choices. That's the next experiment, and its result will decide what gets built after it.
