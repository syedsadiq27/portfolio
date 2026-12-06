---
title: "Why Rapid Expansion Can Destroy an Economy"
summary: "Insights from simulation experiments"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 142
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

In most strategy games, more territory is better. More provinces mean more resources, more population and more power. The standard advice is to expand early and expand often.

But an early simulation of Rise of Civilizations suggested a counterintuitive possibility: **expanding quickly can weaken a player.** In that test, a rapid-expansion scenario exhausted its water reserves early and failed to achieve any development promotions, while a consolidation scenario did better.

That's one result from one prototype with chosen parameters. It's not an economic law. But it points at a design idea worth exploring: expansion should have costs that make it a real decision.

<!-- AUTHOR: Verify the prototype result described above against your notes or the simulation output before publishing, including what "development promotions" meant in that version. Label any specific numbers as prototype values. -->

## Why expansion can backfire

New territory isn't free. In the prototype's model, expansion brings:

- **New consumption immediately**, since new settlements need water and food from day one.
- **Production that arrives slowly**, since new settlements need time and workers before they produce much.
- **Supply strain**, as resources must move to support new settlements.
- **Infrastructure needs**, such as roads, wells and storage, which compete for the same materials.

If expansion outpaces production, reserves drain. Once reserves are gone, shortages hit everywhere at once.

## Supply and consumption

The core dynamic is a mismatch in timing. Consumption from new territory starts immediately; production from new territory starts later. A player who expands repeatedly stacks up consumption faster than production can catch up.

## Reserve depletion

Reserves are a buffer. They let a settlement absorb a temporary deficit. Rapid expansion turns a temporary deficit into a sustained one, and the buffer disappears. A consolidating player keeps reserves intact and can respond to shocks; an overextended player can't.

## Consolidation

The alternative is to develop existing territory before expanding: build infrastructure, train workers, accumulate reserves, then expand from a position of strength. Consolidation is slower at first but can produce more over time.

## A reproducible example

*An illustrative toy model, not the prototype's actual parameters:*

- Each settlement consumes 10 water per turn.
- A new settlement produces 2 water per turn for its first 5 turns, then 14 per turn.
- Starting reserve: 100 water. The capital produces 15 per turn.
- **Aggressive:** found a new settlement every 2 turns.
- **Gradual:** found a new settlement every 6 turns.

Under these rules, the aggressive strategy accumulates several settlements still in their low-production phase, each consuming 10 water and producing only 2. Within about ten turns, its deficit exceeds the capital's surplus and reserves run out. The gradual strategy lets each new settlement mature before the next one starts, so the deficit never grows large enough to exhaust reserves.

*(All numbers are illustrative; the exact turn reserves run out depends on the parameters.)*

<!-- AUTHOR: Implement this toy model as a short script and include its actual output, or replace it with the documented prototype parameters. Don't publish predicted values as results. -->

## Making it a decision, not a trap

The design goal isn't to punish expansion. It's to make expansion a **decision with trade-offs**. A player who expands quickly should gain territory and position, at the cost of fragility. A player who consolidates gains stability, at the cost of slower reach. Both should be viable.

If rapid expansion *always* fails, players will learn not to do it, and the decision disappears. Balance means adjusting costs so that expansion is risky but sometimes worth it.

## Back to the question

Can conquering more territory weaken a player? In the prototype, yes: expansion created immediate consumption and delayed production, draining reserves. What the result supports is that expansion costs and supply constraints *can* create meaningful strategic choices, if they're balanced carefully.

What I don't know is where that balance lies. The next experiment is to run the toy model across a range of expansion rates and find the point where expansion turns from advantage to liability.
