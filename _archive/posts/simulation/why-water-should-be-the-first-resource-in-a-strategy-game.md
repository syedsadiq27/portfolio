---
title: "Why Water Should Be the First Resource in a Strategy Game"
summary: "Resource dependency and survival"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 138
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

In my first simulation for Rise of Civilizations, water ended up as the most important constraint. That wasn't because water is exciting. It was because every settlement depends on it, and a settlement without a reliable supply can't do anything else.

That raised a design question. Should water be the *first* resource players deal with, the foundation everything else rests on? Or does that risk turning the early game into a repetitive chore of keeping wells full?

## Why water is a good foundation

A foundational resource should be:

- **universal:** every settlement needs it;
- **location-dependent:** some places have more of it than others;
- **hard to substitute:** you can't easily replace it with something else.

Water fits all three. Its availability naturally varies with geography, such as rivers, lakes, rainfall and wells, so it gives the map meaning. And because nothing replaces it, shortages create real pressure.

## Dependency chains

Water also sits at the bottom of natural dependency chains:

- water → agriculture → food → population growth;
- water → workforce → production;
- water → settlement placement → expansion choices.

When the first resource feeds into everything else, early decisions ripple through the whole game. Where you settle depends on water; how fast you grow depends on water; whether you can expand depends on whether the new location has water.

## Scarcity as a source of choices

Scarcity is interesting when it creates choices: settle near water or invest in moving it, grow quickly and risk shortage or grow slowly and build reserves, trade for water or build infrastructure to secure it.

Scarcity is frustrating when it creates **blockers**: nothing can happen until the shortage is fixed, and there's only one way to fix it.

The design goal is to make water scarcity produce the first kind of situation, not the second.

## Recovery

A good resource system lets players recover from mistakes. If a water shortage causes population to fall, that should be a setback, not a death spiral. Recovery mechanisms might include reserves, emergency trade, or slower population decline rather than collapse.

## The alternatives

Water-first isn't the only option. Others I considered:

- **Food-first:** food is the classic strategy-game resource. It's intuitive, but food can be produced in many ways, which makes geography matter less.
- **A combined survival resource:** merge water, food and shelter into one "sustenance" value. It's simpler for players, but loses the interesting interactions between them.
- **No survival resource:** start with production resources such as timber and stone. That's faster to get to building, but loses the foundation that makes location meaningful.

Each is a trade-off between simplicity and depth. Later iterations of the game may well simplify the resource model.

## Avoiding repetitive maintenance

The biggest risk of water-first design is that it becomes a chore: every turn, check water, assign workers to water, repeat. If players are doing the same maintenance every turn, the resource is a tax on attention, not a source of decisions.

Possible mitigations:

- once secured with infrastructure, water mostly takes care of itself;
- shortages arise from *changes*, such as growth, expansion or events, not from constant decay;
- the interface makes water status visible at a glance, without detailed management.

## The test

**Proposed:** a short simulated game focused on water, checking whether scarcity creates interesting choices or frustrating blockers.

Things to observe:

- how many turns are spent on water management versus other decisions,
- whether players make different choices based on their water situation,
- whether shortages are recoverable,
- whether players describe water as interesting or tedious.

<!-- AUTHOR: Add observations only after running the test. -->

## Back to the question

Should water be the first resource in a strategy game? There's a strong case: it's universal, location-dependent and hard to substitute, and it naturally anchors dependency chains that make geography matter. The case depends on one condition: water must create decisions, not chores.

That condition is what I don't know yet. The next experiment is the short simulation above, and the result might well be that a simpler combined resource works better.
