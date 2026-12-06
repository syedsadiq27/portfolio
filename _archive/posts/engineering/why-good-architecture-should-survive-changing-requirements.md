---
title: "Why Good Architecture Should Survive Changing Requirements"
summary: "Designing for evolution"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 122
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

The requirement arrived plainly: "We want to restructure how agent configuration is laid out in the repository." The deployment engine that read that configuration worked well. It had been running reliably for a long time. The question was whether introducing the new layout meant rewriting the engine.

In one design, it would have. In another, it wouldn't. The difference wasn't how clever either design was. It was where the boundary sat.

## A brittle boundary

In the brittle version, the deployment engine reads configuration files directly from their locations in the repository. It knows the folder structure. It knows the file names. Change the layout, and the engine breaks.

Nothing about this is obviously wrong when it's built. It's the simplest thing that works. The brittleness only shows up when the requirement changes.

## A stable contract

In the sturdier version, there's a contract between "how configuration is represented" and "what the deployment engine needs." The engine consumes a resolved, validated configuration object. Something upstream produces that object from whatever the repository layout happens to be.

Change the layout, and you change only the upstream step that produces the object. The engine, and everything downstream of it, stays as it is.

That's the essential idea: **a good boundary lets the representation change while the downstream contract stays stable.**

## What makes architecture adaptable

**Stable contracts.** Interfaces that describe *what* is needed, not *where it comes from* or *how it's stored*. Contracts change less often than implementations.

**Domain invariants.** The rules that stay true regardless of implementation: "every deployed agent has exactly one version," "every order has one owner." Designs that encode invariants explicitly survive change better than designs that encode current procedures.

**Modularity.** Components that can be replaced independently. Not "many small components" for its own sake, but boundaries where change is likely.

**Migrations as first-class work.** Adaptable systems have a plan for moving from old to new: running both in parallel, comparing outputs, cutting over gradually. A design that can change but has no safe path to change isn't really adaptable.

## The limits of anticipation

There's a trap here. "Design for change" can turn into "design for every imaginable change," and that's how systems end up with five layers of abstraction serving one implementation.

You can't anticipate every requirement. What you can do is put boundaries where change is *likely*: between storage and logic, between configuration representation and consumption, between your system and external providers. And keep everything else simple.

## One change, two designs

Hypothetical change: *move from one folder per environment to one shared definition with environment overlays.*

**Design 1: engine reads files directly.**

- Change required: update the engine's file-reading logic, its path conventions and its assumptions about what's in each file.
- Risk: high. The engine is in the deployment path for everything. A bug affects all deployments.
- Testing: needs end-to-end deployment tests for every agent.

**Design 2: engine consumes a resolved configuration object.**

- Change required: write a new composition step that reads the new layout and produces the same object.
- Risk: low. The engine is unchanged. The new step can be tested by checking that its output matches what the old layout produced.
- Testing: compare composed output against existing output for every agent.

Design 2 didn't predict this specific change. It just put a boundary in a place where change was plausible.

**What's proven versus speculative:** the comparison above shows that Design 2 handles *this* change more cheaply. It doesn't prove Design 2 handles every future change better, and some changes, such as altering the configuration object's contract itself, would be equally expensive in both.

<!-- AUTHOR: If you can share a non-confidential version of the real change that prompted this post, add it here with what actually happened. -->

## How to judge adaptability

I'd judge an architecture's adaptability by **the size and risk of the next change**, not by the number of abstractions in the initial design. A design with many abstractions can still make the next change expensive if the abstractions are in the wrong places. A plain design with one well-placed boundary can make it cheap.

## Back to the question

Should good architecture survive changing requirements? Yes, but not by anticipating them. By placing stable contracts at the boundaries where change is likely, so that representation and implementation can change without disturbing what depends on them. What the walkthrough supports is that boundary placement matters more than abstraction count.

What I'm uncertain about is how to recognize "likely" change points early in a project, before history has revealed them. Experience provides heuristics, but they're imprecise. Looking back at which boundaries in past projects actually absorbed change would be a useful exercise.
