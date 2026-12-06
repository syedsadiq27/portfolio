---
title: "Can You Simulate a Civilization From First Principles?"
summary: "Designing systems from fundamental human needs"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 137
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Most strategy games start with armies. My design for Rise of Civilizations started somewhere else: with what a settlement needs to survive. Water. Food. Shelter. People to do the work. Then the question became: if you start from those basic needs and add a few rules about production and consumption, how much of a civilization's economic behavior emerges on its own?

This is a game-design question, not a historical one. I'm not trying to predict how real societies develop. I'm trying to find the smallest set of rules that produces interesting, recognizable economic decisions.

## The building blocks

A first-principles model needs a few core pieces:

- **Population:** how many people live in a settlement.
- **Resources:** what the settlement produces and consumes (water, food, materials).
- **Labor:** how many people are available to work, and on what.
- **Infrastructure:** buildings and connections that change what labor can produce.
- **Feedback loops:** surpluses enable growth, shortages constrain it.

The interesting behavior comes from how these interact. More population means more labor, but also more consumption. More infrastructure means more output, but also upkeep. Growth is possible, but not free.

## A tiny illustrative model

Here's a deliberately simple set of rules, written as a game model, not a description of reality:

- Each person consumes 1 water and 1 food per turn.
- Each worker on water produces 3 water; each worker on food produces 2 food.
- About 60% of the population can work. *(An assumption chosen for illustration.)*
- If both water and food are in surplus, population grows by 5%.
- If either is in shortage, population shrinks by 5%.

*All numbers here are illustrative.*

Even this tiny model produces decisions: how to split workers between water and food, whether to accept slower growth to build a reserve, and what happens when growth pushes consumption past production. The settlement can overshoot, shrink, and recover, which is a familiar boom-and-bust pattern emerging from three rules.

<!-- AUTHOR: If you build this as a small script or spreadsheet, include the code and a chart of population over time. Report actual runs, not expected behavior. -->

## Staging the mechanics

A full civilization model could include education, trade, morale, technology, infrastructure networks and more. Adding them all at once makes it impossible to tell which rule is responsible for which behavior.

So the plan is staged:

1. **Survival:** population, water and food.
2. **Production:** workers and allocation.
3. **Infrastructure:** buildings that change output.
4. **Exchange:** trade between settlements.
5. **Specialization:** education and skilled work.

Each stage gets tested before the next is added. If a stage doesn't create interesting decisions, it gets changed, not buried under more systems.

## Simplification is the point

A game model is useful precisely because it leaves things out. Real economies involve institutions, culture, politics, climate, disease, technology and countless individual choices. A game can't model all of that, and shouldn't try.

The guiding rule I use: **realism is valuable only where it improves the decisions players face.** If a realistic detail makes the game more interesting, keep it. If it just adds bookkeeping, cut it.

## What this isn't

To be explicit: this is a game model, not a theory of history. Whatever patterns emerge from these rules show what *these rules* produce. They don't show how real civilizations developed.

## Back to the question

Can you simulate a civilization from first principles? You can simulate *something that behaves like* a simple economy: growth, shortages, trade-offs and recovery, from a handful of rules about needs, production and labor. What the reasoning supports is that a few interacting constraints can generate meaningful decisions without scripting them.

What I don't know yet is how far the approach scales. At some point, adding rules may make behavior harder to understand rather than richer. The next experiment is to build the first two stages as a small simulation, run it with different strategies, and see whether the decisions stay interesting.
