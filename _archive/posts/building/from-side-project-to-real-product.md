---
title: "From Side Project to Real Product"
summary: "Challenges beyond writing software"
draft: true
noted: "2026-11-25" # when the idea came up in conversation
order: 134
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A prototype has one user who forgives everything: the person who built it. They know which buttons not to press, which inputs break it and what the error messages actually mean. They don't need onboarding, because they wrote the code.

A real product has users who don't know any of that, who arrive with their own expectations, and who leave the moment something is confusing. The gap between the two is where many side projects quietly stop.

I started thinking about this gap while considering outbound email for Vectenza. Before reaching out to anyone, I had to ask what would happen when they arrived. Would they understand what the product does? Could they get a useful result on their first try? If something went wrong, who would they ask?

## The code is the beginning, not the end

It's easy to treat everything after the code as a launch checklist: write docs, set up payments, announce it. But each of those is a product problem in its own right, and each can be treated as an experiment with a measurable outcome rather than a box to tick.

## Onboarding

The first few minutes decide whether a new user becomes a returning one. For a tool like Vectenza, the key question is: **how quickly does a new user get a result they're happy with?**

That suggests things to measure:

- the share of new users who complete their first conversion,
- the time from signing up to that first result,
- where users drop off before reaching it.

Each of those points to a different fix. A drop-off at signup is a friction problem. A drop-off after the first conversion might be a quality problem.

## Reliability

A prototype that fails one time in twenty is fine for its builder. For a stranger, a failure on the first try is often the last try. Reliability means handling bad inputs gracefully, explaining errors in plain language, and making sure a failed job doesn't silently cost the user anything.

## Pricing

Pricing is a statement about who the product is for and what it's worth to them. For a credit-based product, pricing also has to be *predictable*: users should know what an action will cost before they take it. Unclear pricing creates distrust that's hard to undo.

## Support

Someone will get stuck. The question is whether they can get unstuck without giving up. For a small product, support might be a help page, a clear contact path, or an assistant that can answer common questions about credits and processing. Whatever the form, the answers have to be consistent with the product's actual rules.

## Feedback

Users are the only reliable source of information about what's confusing, missing or unnecessary. But feedback needs a channel, and it needs someone to read it. A side project that collects feedback and never acts on it is worse than one that doesn't ask.

## Maintenance

A product people rely on needs updates, dependency upgrades, security fixes and someone paying attention when something breaks. This is the cost that side projects underestimate most, because it continues long after the interesting work is done.

## Where Vectenza is

<!-- AUTHOR: Add actual milestones here only if confirmed: e.g. launched publicly (date), payments live, first external users. Don't include user counts or revenue unless you're comfortable sharing them and they're accurate. -->

## One measurable next experiment

**Proposed, not yet run:** measure first-session success. For a defined period, track what share of new users complete one conversion and download the result in their first session. Then make one onboarding change, such as a sample image they can try immediately, and compare.

The point isn't the specific number; it's turning "is onboarding good?" into a question with an answer.

<!-- AUTHOR: If you run this, report the actual before/after numbers and the time period. If not, keep it labelled as proposed. -->

## Back to the question

What does it take to turn a side project into something others can use? Working code is necessary but not sufficient. It also takes onboarding that gets people to a useful result quickly, reliability that survives strangers, predictable pricing, a support path, a feedback loop, and ongoing maintenance. What this view supports is treating each of those as a product experiment with something to measure, rather than as chores that start after the "real" work.

The uncertainty is prioritization. A solo builder can't do all of these well at once. Which one matters most at each stage, and which can safely wait, is something I expect to learn only by trying, starting with the onboarding experiment above.
