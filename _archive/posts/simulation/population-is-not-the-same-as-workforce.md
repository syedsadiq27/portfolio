---
title: "Population Is Not the Same as Workforce"
summary: "Human capital and economic development"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 140
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A settlement has 1,000 people. How much can it produce?

Most simple strategy games would answer by multiplying population by some productivity number. But a population count doesn't tell you how many people can actually work. Some are children. Some are elderly. Some are caring for others, sick, or doing work that keeps the settlement running without producing anything you'd count as "output." And the people who can work don't all have the same skills.

My design for Rise of Civilizations separates **total population** from **workforce**, the people available to perform productive work. This post explains why, and how far a game should take the distinction.

## Why the distinction matters

If population equals workforce, growth is always good: more people means more production. That's simple, but it removes interesting decisions.

When workforce is a subset of population, growth has costs as well as benefits. New people consume resources immediately but may not contribute labor for some time. A settlement can grow and still face labor shortages. That creates tension the player has to manage.

## Available labor

The simplest model is a **participation share**: some fraction of the population is available to work. That share could be affected by:

- age structure,
- health and access to essentials,
- infrastructure that frees up time (for example, wells close by mean less time spent fetching water),
- services such as care and education.

I want to avoid assuming that every resident *can* or *should* work. A game model that treats everyone as a worker unit reduces people to production inputs, which is both unrealistic and, frankly, not the kind of model I want to build.

## Skills

Not all work is interchangeable. A settlement of farmers can't immediately staff a hospital. Separating workforce by skill, for example general workers and specialists, lets education and training matter. It also means a settlement can have plenty of workers and still be short of the right ones.

## Allocation

Once you have a workforce, the player has to decide where it goes: water, food, construction, services. Allocation is where the trade-offs become concrete. Every worker on construction is not producing food.

## Service needs

A growing population needs services, and services need workers. A larger settlement might need more people maintaining water systems, more caregivers, more administrators. That means part of the workforce is absorbed just keeping a bigger settlement running.

## Migration

Workforce can change without births or deaths. People might move toward settlements with better opportunities or services, and away from settlements facing shortages. Migration is a way for settlements to compete for labor, though it adds complexity I may not include early.

## A fictional settlement

*An illustrative example with made-up assumptions:*

- Population: 1,000.
- Participation share: 55%, so 550 workers.
- Of those, 500 general workers and 50 specialists.
- Service needs: 1 service worker per 20 residents, so 50 workers.
- Available for production: 500.

Now population grows 20% to 1,200. If the participation share stays the same, there are 660 workers. Service needs rise to 60. Available for production: 600, a 20% increase. But if new residents are mostly children, participation might temporarily fall to 50%, giving 600 workers, 60 on services, and 540 for production. That's an 8% increase in output for a 20% increase in consumption.

*(All numbers are illustrative, not game values or real demographic data.)*

<!-- AUTHOR: If you build this into a small simulation, show the actual output and assumptions. -->

## How much detail does a game need?

A game doesn't need to simulate individuals, ages or households. A few aggregate numbers, such as population, participation share, skill split and service needs, may be enough to create meaningful decisions. The question is always whether a distinction changes what the player decides.

## Back to the question

Why isn't population the same as workforce? Because not everyone can or should work, because skills differ, and because a growing settlement absorbs labor just to keep running. What the reasoning supports is that separating the two turns growth from an automatic good into a trade-off.

What I'm unsure about is how much of this players will notice. If the distinction is too subtle, it's hidden complexity. The next experiment is to test whether players make different decisions when workforce and population are shown separately.
