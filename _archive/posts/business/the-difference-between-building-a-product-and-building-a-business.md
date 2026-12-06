---
title: "The Difference Between Building a Product and Building a Business"
summary: "Engineering versus commercial viability"
draft: true
noted: "2026-12-01" # when the idea came up in conversation
order: 157
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

You could build a streaming application in a few weeks: user accounts, a catalog, a video player, payments. It would work. It would also be completely useless without films to stream, customers who want them, and the operations to keep it running.

Exploring a regional streaming idea made the gap between **technical feasibility** and **commercial feasibility** particularly clear. A feature-complete application is a product. A business is an organization that can repeatedly deliver value to customers and sustain itself doing it.

## What a product needs

A product needs to work. It needs features, reliability and a decent user experience. Engineers are good at this, and it's tangible: you can see progress.

## What a business needs

A business needs everything a product needs, and also:

- **Customers:** people who want it and will pay.
- **Pricing:** a model that covers costs and fits customers.
- **Supply:** for streaming, content rights; for other businesses, whatever inputs make the product useful.
- **Distribution:** a way to reach customers.
- **Support:** help when things go wrong.
- **Operations:** billing, compliance, infrastructure, accounting.
- **Feedback:** learning what customers need and adapting.

The streaming app is maybe 10% of a streaming business, a rough guess rather than a measurement. The rest is rights, customers and operations.

## Customer discovery

Before building, you can learn a lot by talking to potential customers. How do they currently solve this problem? What frustrates them? What would they pay? Customer discovery is cheap compared with building, and it can save months.

## Engineering under uncertainty

When demand is uncertain, engineering decisions change:

- **Build less.** The minimum needed to test demand, not the full vision.
- **Avoid premature scale.** Don't design for a million users before you have a hundred.
- **Keep it changeable.** You'll learn things that change the product.
- **Prefer reversible decisions.** Easy-to-undo choices are worth more when you might need to undo them.

That's different from engineering for a known requirement. It means accepting a less elegant system in exchange for learning faster.

## Business hypotheses deserve scrutiny too

Engineers often scrutinize architecture carefully while treating business assumptions casually: "people will want this," "we'll find customers," "the rights will be available." Those assumptions deserve the same rigor as a database choice. They can be tested, and they're more often wrong.

## An illustrative lifecycle

*A hypothetical product lifecycle, with experiments at each stage:*

1. **Idea:** a regional streaming platform.
2. **Problem test:** interview potential viewers. Is there an unmet need?
3. **Supply test:** talk to rights holders. Can we get the content?
4. **Demand test:** a landing page or waitlist. Will people sign up?
5. **Willingness to pay:** a pre-order or pilot price. Will they pay?
6. **Minimal product:** a small catalog, basic app. Do they watch?
7. **Retention test:** do they come back next month?
8. **Scale:** only now invest in the full product.

Steps 2 to 5 involve little or no code. Implementation starts after demand is tested, and retention is tested separately from implementation.

## Back to the question

What's the difference between building a product and building a business? A product works; a business repeatedly delivers value and sustains itself. The gap is filled by customers, pricing, supply, distribution, support and operations. What the lifecycle supports is testing business hypotheses with the same rigor as technical ones, and mostly before the code.

What I'm unsure about is how far you can test demand without a product. Some questions only get honest answers when people can actually use something. Finding the smallest thing that gives honest answers is the next experiment.
