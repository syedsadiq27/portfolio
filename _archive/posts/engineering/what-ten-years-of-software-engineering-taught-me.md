---
title: "What Ten Years of Software Engineering Taught Me"
summary: "Lessons across commerce, infrastructure and AI"
draft: true
# noted: unverified — no conversation date found
order: 128
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Over roughly a decade, my engineering work has moved across commerce, distributed systems and AI infrastructure. The technologies have changed completely. Frameworks I relied on early are now legacy. Problems that once required careful hand-built infrastructure are now a managed service. The field I work in today barely existed in its current form when I started.

What I want to capture here isn't a résumé. It's what stayed useful when the technology didn't.

<!-- AUTHOR: This essay needs your real career examples, with verified dates and non-confidential details. The structure and themes below are a scaffold; replace the bracketed prompts with your own experiences before publishing. -->

## From commerce: domain knowledge is half the job

Commerce systems taught me that the hard problems are rarely technical. Pricing rules, tax, inventory, returns, promotions: each looks simple and turns out to be full of exceptions that matter to real customers and real money. Engineers who understood the business domain built systems that handled those exceptions. Engineers who treated the domain as "just requirements" built systems that broke on them.

<!-- AUTHOR: Add a specific example from your e-commerce work: a domain rule that turned out to be more complex than expected, and what you learned. -->

## From distributed systems: everything fails, so design for it

Moving into distributed systems changed how I think about reliability. Networks partition. Clocks drift. Messages arrive twice or not at all. The question stopped being "how do I make this work?" and became "what happens when this doesn't work?" Timeouts, idempotency, retries with backoff, clear ownership of data: these stopped being advanced topics and became the baseline.

<!-- AUTHOR: Add an example: an outage, a design review or a failure mode that shaped how you build systems. Keep it non-confidential. -->

## From AI infrastructure: measure outcomes, not impressions

AI systems added a new kind of uncertainty. The same input can produce different outputs, and a demo that works perfectly says little about production. The lesson I keep relearning is to measure: build evaluations, trace requests end to end, and judge changes by outcomes rather than by how good a few examples look.

<!-- AUTHOR: Add an example from your AI infrastructure work (gateway, evaluation, agents) that you can discuss publicly. -->

## The themes that recur

Looking across those three areas, a few themes keep coming back:

**Clear ownership.** Systems, data and decisions all work better when exactly one person or team is responsible. Shared ownership tends to become no ownership.

**Simple interfaces.** The best designs I've worked with had narrow, well-documented interfaces between parts. The worst had clever, broad ones that everyone used differently.

**Measurable outcomes.** "It feels faster" and "users seem happier" aren't evidence. The habit of asking "how would we know?" has saved me from many confident mistakes.

**Operational feedback.** Systems teach you what they need if you watch them run. Logs, metrics, incidents and support tickets are a stream of free information about your design.

## Collaboration

Most of what I'm proudest of was built with other people. The skills that mattered most weren't technical: explaining a trade-off clearly, disagreeing productively, writing a design note someone else could act on, and knowing when to stop defending my own idea.

<!-- AUTHOR: Optionally add a reflection on a collaboration or mentor that shaped you. -->

## Learning through delivery

I've learned more from shipping things, and watching them succeed or fail in the real world, than from any amount of reading. Reading gives you vocabulary; delivery gives you judgment. The fastest way I know to understand a technology is to build something real with it and operate it for a while.

## Personal lessons, not general advice

These are lessons from *my* path. Someone who spent ten years in embedded systems, or games, or research would have different ones, and equally valid. I'd treat this as one data point, not a prescription.

## Back to the question

What has ten years of software engineering taught me? That the durable lessons are rarely about specific technologies. Ownership, simple interfaces, measurement and listening to operational feedback have held up across commerce, distributed systems and AI, while nearly every tool has changed.

The uncertainty I carry into the next decade is whether AI changes this. If more code is written by machines, the human part of engineering, deciding what to build, owning outcomes and judging trade-offs, may become a larger share of the job. I suspect the lessons above will matter more, not less, but that's a prediction I'll have to check in another ten years.
