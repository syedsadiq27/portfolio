---
title: "Subscription vs Credit-Based Pricing"
summary: "Different software monetization models"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 154
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Some software costs almost nothing to run per user. Other software has real costs every time someone uses it. A creative tool that converts images to vectors, like Vectenza, falls in the second group: each conversion uses compute, and a complex image costs more than a simple one.

That makes pricing harder. While defining support questions for Vectenza, I found myself thinking about daily credits, usage limits and reprocessing rules. Should users pay a flat subscription, or pay for what they use?

<!-- AUTHOR: Confirm Vectenza's actual pricing and credit policies separately before mentioning them. This post discusses pricing models in general and should not claim financial results. -->

## Subscriptions

A subscription charges a fixed amount for a period of access.

- **For users:** predictable cost; no worrying about each action.
- **For the business:** predictable revenue.
- **The risk:** heavy users can cost more than they pay, and light users may feel they're overpaying.

## Credits

Credits charge for consumption: each action costs some credits.

- **For users:** pay for what you use; fair for occasional users.
- **For the business:** revenue tracks costs.
- **The risk:** users may hesitate before every action ("is this worth a credit?"), which can discourage experimentation.

## Free quotas

A free tier, such as a few credits per day, lets people try the product without commitment. It helps distribution, but costs money for every user who never pays.

## Hybrid pricing

Many products combine models: a subscription that includes a monthly credit allowance, with extra credits available. That aims for subscription predictability with protection against extreme usage.

## Predictability

Users want to know what something will cost *before* they do it. Credit systems need to show costs clearly: how many credits an action uses, how many are left, and what happens when they run out. Surprises erode trust.

## Fairness

Pricing also has to *feel* fair. Some questions that come up with credits:

- If a conversion fails, are credits refunded?
- If a result isn't good, does reprocessing cost the full amount again?
- Do unused credits expire?

These aren't just policy details; they shape whether users trust the product.

## Unit economics

Whatever the model, revenue per user needs to exceed the cost of serving them, over time. For a compute-heavy tool, that means knowing roughly what a typical conversion costs and how usage is distributed across users.

## Hypothetical usage cohorts

*Illustrative assumptions only:*

- **Light users** (60% of users): 5 conversions per month.
- **Regular users** (30%): 30 conversions per month.
- **Heavy users** (10%): 200 conversions per month.
- Assumed cost per conversion: 1 unit.

**Subscription at 20 units per month:** light users pay 20 and cost 5; regular users pay 20 and cost 30; heavy users pay 20 and cost 200. Heavy users are deeply unprofitable unless capped.

**Credits at 2 units per conversion:** light users pay 10; regular users pay 60; heavy users pay 400. Every cohort covers costs, but light users might hesitate, and heavy users might look for alternatives.

**Hybrid at 15 units with 20 included conversions, then 1.5 units each:** light users pay 15; regular users pay 30; heavy users pay 285. Every cohort covers costs in this example, with predictable entry pricing.

*(All numbers are invented to show the shape of the trade-off.)*

## User experience

The best pricing model is one users don't have to think about too much. If every click makes them calculate cost, the tool becomes stressful. If they're surprised by a bill, they leave.

## Back to the question

Subscription or credits for a tool with variable processing costs? Neither is automatically better. Subscriptions offer predictability but risk losses on heavy users; credits align price with cost but can discourage use. What the illustrative cohorts suggest is that a hybrid, with a predictable base and usage-based overage, can balance both, if the rules are clear and fair.

What I don't know is how users actually perceive these options. The next experiment would be to show potential users different pricing pages and ask which they'd choose and why, before committing to one.
