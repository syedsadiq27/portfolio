---
title: "The Economics of Infrastructure"
summary: "Roads, railways and trade networks"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 143
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Picture two settlements in a strategy game. One has abundant food but little timber. The other has forests but struggles to grow food. Each has exactly what the other needs. But there's no road between them, the journey takes many turns, and only a little can be carried at a time. Both settlements are productive, and both are struggling.

That's the problem infrastructure solves. In designing Rise of Civilizations, I've been thinking of roads, railways and trade hubs as **connections that influence movement and supply**, rather than isolated upgrades that add a bonus.

## Connectivity changes value

A province's value depends not just on what it produces but on where that production can go. A forest province connected to growing settlements is valuable; the same forest with no connections is much less so.

Infrastructure changes the value of provinces by connecting them to other resources. Building a road doesn't produce timber, but it can make existing timber far more useful.

## Roads and rail

Different kinds of connection have different properties:

- **Roads:** cheaper, faster to build, lower capacity, slower travel.
- **Railways:** expensive, require materials and skilled workers, high capacity, faster travel.
- **Trade hubs:** places where multiple routes meet, enabling exchange between many settlements.

Each is a different investment with different returns.

## Capacity

A connection that exists but carries very little doesn't solve much. Capacity, meaning how much can move per turn, matters as much as whether a connection exists. A narrow road might be enough for a small settlement but not for a growing city.

## Maintenance

Infrastructure should cost something to keep. Without maintenance, players would build roads everywhere. With it, players must decide which connections are worth sustaining.

## Travel time

If transport is instant, the map collapses: everything is effectively next to everything else. Travel time preserves distance, keeps location meaningful, and makes reserves and planning matter.

## Market access

Infrastructure ultimately determines **market access**: which resources a settlement can obtain and at what cost. Better access lets settlements specialize, since they can rely on others for what they don't produce.

## Infrastructure doesn't guarantee growth

It's important not to make infrastructure an automatic growth button. A road to nowhere does nothing. A railway between two settlements with nothing to exchange is a wasted investment. Infrastructure amplifies productive potential; it doesn't create it.

## Production versus transport

*An illustrative network example:*

- Settlement A produces 20 food, needs 10. Surplus: 10.
- Settlement B produces 4 food, needs 10. Deficit: 6.
- With no road, B is short every turn.
- **Option 1:** invest 50 materials in a farm at B, adding 4 food. Deficit becomes 2.
- **Option 2:** invest 50 materials in a road from A to B with capacity 8 food per turn. Deficit becomes 0, and A's surplus is used.

In this toy example, the road is the better investment, because it unlocks existing surplus. But if A had no surplus, the farm would be the only useful choice.

*(These are made-up values for illustration, not real-world estimates or tuned game values.)*

## Not a logistics simulator

There's a real risk of turning the game into a logistics simulator: tracking individual shipments, routing and congestion. That might be accurate, but it's not the game I want to make, especially before the core economy is enjoyable.

The simpler version: connections have capacity, cost and maintenance, and they determine which settlements can share resources. That's probably enough to make connectivity matter.

<!-- AUTHOR: Add a diagram of the example network, or a screenshot from the prototype if infrastructure exists there. -->

## Back to the question

Why does infrastructure matter in a game economy? Because it changes the value of what's already produced by connecting it to where it's needed, as two productive but disconnected settlements show. What the reasoning supports is treating infrastructure as connections with capacity, cost and travel time, not as automatic growth.

What I'm unsure about is how much logistics detail the game needs. The next experiment is to test whether the simple capacity-and-cost model creates interesting investment decisions, or whether players need more control to make infrastructure feel meaningful.
