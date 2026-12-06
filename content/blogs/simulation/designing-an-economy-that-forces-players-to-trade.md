---
title: "Designing an Economy That Forces Players to Trade"
summary: "Scarcity and specialization"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 8
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Imagine a strategy game where every province produces a comfortable amount of everything: enough food, enough water, enough timber, enough stone. Players could start anywhere and do fine. There would be no reason to prefer one province over another, and no reason to trade.

That's the problem I ran into designing Rise of Civilizations. If geography doesn't create differences, it's just decoration on a map. I want players to value particular provinces for economic reasons, and to find trade *useful* rather than mandatory.

## Specialization

Real economies trade partly because places are good at different things. In a game, the simplest way to create that is **asymmetric production profiles**: each province produces some resources abundantly, some modestly and some not at all.

An illustrative example, with made-up game values:

- **River Province:** water 10, food 8, timber 2, stone 0
- **Forest Province:** water 4, food 4, timber 10, stone 2
- **Hill Province:** water 2, food 3, timber 3, stone 9

*(These numbers are illustrative, not tuned game values.)*

None of these provinces is self-sufficient in everything. Each has something the others need.

## Consumption and stockpiles

Production only matters relative to consumption. If a settlement needs 5 water per turn and produces 2, it has a shortage. Stockpiles soften that, since a reserve can carry a settlement through a few short turns, but they also create timing decisions: when to spend reserves, when to build them up.

## Transport friction

If trade is free and instant, every resource is effectively available everywhere, and geography stops mattering again. **Transport friction**, meaning distance, cost, time and capacity, keeps location meaningful. Trading with a neighbor should be easier than trading across the map. That also makes infrastructure valuable, which ties into roads and railways later.

## Voluntary versus forced trade

There are two ways to get players trading:

- **Forced trade:** make certain resources impossible to obtain any other way, so trade is a scripted requirement.
- **Incentivized trade:** make trade *cheaper* than the alternatives, such as building expensive local production, settling a new province, or going without.

I prefer the second. When trade is one option among several, players have a real decision. When it's the only option, it's a chore.

## Not making poor starts unplayable

Asymmetry has a risk: some starting positions might be simply worse. A province with almost no water and no nearby partners isn't a strategic challenge; it's a losing hand.

Some safeguards I'm considering:

- every province has at least one resource in abundance, something to offer;
- shortages can be addressed several ways (trade, infrastructure, expansion, substitution);
- no starting position is far from every potential trading partner.

## The test

**Proposed, not yet run:** simulate and playtest contrasting province profiles, and observe whether players actually choose trade over self-sufficiency.

Things to record:

- how often players trade, and what,
- whether they invest in local production instead,
- whether any starting province is consistently much weaker,
- whether trade feels like a choice or a chore, from player feedback.

<!-- AUTHOR: Report results only after you've run the test. Note the number of players and turns. -->

## Back to the question

How do you design an economy that makes players want to trade? By giving provinces asymmetric strengths, making consumption create real shortages, adding transport friction so location matters, and making trade cheaper than the alternatives without making it the only option. What the design reasoning supports is incentives over requirements.

What I don't yet know is whether the asymmetry is strong enough to change behavior without being so strong that it punishes unlucky starts. That balance is exactly what the playtest is for.
