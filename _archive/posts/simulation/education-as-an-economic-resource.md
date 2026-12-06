---
title: "Education as an Economic Resource"
summary: "Specialists, productivity and institutional growth"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 141
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

In many strategy games, a school is a checkpoint. Build it, unlock the next tier, move on. Education becomes a progress bar rather than something that changes how a society works.

In designing Rise of Civilizations, I considered treating schools and colleges as **sources of educated workers and specialists**. Instead of unlocking technologies directly, education would produce people with skills, and advanced facilities would need those people to function. Education becomes an investment: costly now, valuable later.

## Skill formation

The core idea is simple: some work requires skills, and skills take time to develop.

In the model, a school takes general workers (or young people) as input and, after some number of turns, produces trained workers. A college might take trained workers and produce specialists. The key property is **delay**: the investment happens now, the benefit arrives later.

## Specialized jobs

Advanced facilities, such as a hospital, an engineering workshop or a research institute, could require specialists to operate. Without them, the building exists but produces little or nothing.

That changes the player's question from "can I afford this building?" to "do I have the people to run it?" A wealthy settlement without an educated workforce can't simply buy its way to advanced production.

## Prerequisites

Education creates natural prerequisite chains:

- general workers → trained workers → specialists → advanced facilities.

These chains make long-term planning matter. A player who wants advanced facilities in twenty turns needs to start educating people well before then.

## Opportunity costs

Every person in school is not working right now. Every resource spent on education is not spent on production, infrastructure or reserves. In a crisis, such as a water shortage, there's real pressure to pull people out of education and put them to work.

That's the trade-off I want: education as a genuine investment with a real cost, not a free upgrade.

## Education is more than economics

It's worth saying clearly: in real life, education has value far beyond producing workers. It shapes how people understand the world, participate in society and live their lives. A game that models education only as a workforce pipeline is making a narrow abstraction.

I'm comfortable with that abstraction *in a game*, as long as it's understood as a game mechanic, not a statement about what education is for. The game might also give education effects on morale or stability, which would reflect a little more of its broader value.

## The management risk

The danger with skill systems is micromanagement: tracking dozens of worker types, scheduling training, reassigning specialists. That might be accurate in some sense, but it's rarely fun.

Ways to keep it manageable:

- only two or three skill levels,
- education runs automatically once a school is staffed,
- the interface shows workforce by skill level at a glance,
- shortages are signaled clearly ("hospital needs 5 more specialists").

## A simple progression

*An illustrative model:*

- A school with 5 teachers trains 10 workers every 5 turns.
- Trained workers are 50% more productive in skilled jobs.
- A college with 5 trained teachers produces 3 specialists every 8 turns.
- A hospital needs 10 specialists to operate fully.

*(All values are illustrative and untuned.)*

Under these rules, a player starting education on turn 1 might have a functioning hospital around turn 30, if they keep investing. A player who delays education might never get there before the game ends.

**Proposed test:** compare games with and without the education mechanic, measuring whether it creates interesting long-term planning or just adds management overhead.

<!-- AUTHOR: Report actual results only after running the test. -->

## Back to the question

Can education work as an economic resource in a game? As an investment with delayed benefits, prerequisites and real opportunity costs, it has the ingredients for interesting long-term decisions. What the design reasoning supports is that delay and cost are what make education meaningful rather than decorative.

What I'm unsure about is the management burden. A mechanic that's interesting in theory can be tedious in practice. The next experiment is to test whether a two- or three-level skill system adds strategic depth without adding busywork.
