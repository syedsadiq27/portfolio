---
title: "Can Everything Be Understood From First Principles?"
summary: "The boundaries of reductionist thinking"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 165
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Engineers love first principles. Strip a problem down to its basic constraints, reason up from there, and you often find solutions that convention hides. Designing my civilization game from basic needs, such as water, food, labor and resources, rather than starting with armies and technology trees, was a first-principles exercise, and a useful one.

But it also made me notice the limits. A model built from basic constraints can expose important dependencies. It can also leave out exactly the things that matter most.

## What first principles do well

Reasoning from first principles is valuable because it:

- **exposes assumptions:** you have to state what you're starting from,
- **reveals dependencies:** you see what depends on what,
- **challenges convention:** you notice when "the way it's done" isn't necessary,
- **simplifies:** you focus on what matters most.

In the game design, starting from survival needs made it obvious that water and labor constrain everything else. That's an insight a feature-first design might have missed.

## Assumptions

But first-principles reasoning is only as good as its starting assumptions. If you pick the wrong principles, or leave out an important one, everything derived from them inherits the error. And the choice of starting principles is itself a judgment, not a derivation.

## Emergence

Some behavior emerges from interactions in ways that are hard to predict from the parts. Even simple rules can produce complex outcomes. Knowing the rules doesn't always mean you can predict the behavior; sometimes you have to run the system and see.

## Higher-level context matters

Here's a counterexample. In the game model, the basic principles might say a settlement with abundant water and food will grow. But real settlements' growth also depends on institutions, culture, history, policies and individual choices: things that aren't "basic needs" but shape outcomes strongly. A first-principles model that leaves them out will be confidently wrong about cases where they dominate.

Put differently: some knowledge lives at a higher level and can't easily be derived from lower-level principles, even if it's ultimately consistent with them. Chemistry is consistent with physics, but chemists don't derive every reaction from quantum mechanics.

## Domain knowledge

Experts in a field often know things that aren't written as principles: patterns, exceptions, things that tend to go wrong. That knowledge is empirical, learned from observation. A newcomer reasoning from first principles can easily rediscover what experts already know, or miss what they'd immediately see.

## Derivation versus observation

There are two ways to learn about the world:

- **derivation:** reasoning from principles to conclusions,
- **observation:** looking at what actually happens.

They need each other. Derivation without observation can be elegant and wrong. Observation without derivation can be accurate and unexplained.

## A simple example

*An illustrative simulation:* in a toy model, population grows when food exceeds consumption. Derived from that rule, a settlement with surplus food always grows. Run the model with a migration rule added, where people leave for settlements with better services, and a well-fed settlement can shrink. The original principle wasn't wrong; it was incomplete.

## Back to the question

Can everything be understood from first principles? First principles are powerful for exposing assumptions and dependencies, as they were in designing the game. But they depend on choosing the right starting points, they can miss emergent behavior, and they can overlook higher-level context and domain knowledge. What the reasoning supports is using models as tools for exploration, checked against observation, not as complete descriptions of reality.

What I'm unsure about is how to know, in advance, when a first-principles model is missing something important. Usually you find out by testing it against reality, which is a reason to test early.
