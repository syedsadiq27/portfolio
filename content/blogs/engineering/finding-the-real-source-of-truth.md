---
title: "Finding the Real Source of Truth"
summary: "Why competing data sources create inconsistent behavior"
draft: true
# noted: unverified — no conversation date found
order: 121
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Here's a bug pattern that has many disguises. The order service says order 1042 is `shipped`. The customer-facing order history says `processing`. The analytics dashboard says `cancelled`. A support agent looks at all three, picks one, and tells the customer something that may or may not be true.

Which one is right? The instinctive answer, "whichever was updated most recently," is often wrong. And the deeper problem is that the system never decided which one was supposed to be right.

## Ownership first

The principle I've come to rely on: **every fact has exactly one owner.** For each piece of business state, one system is authoritative. Everything else is a derived view.

- The **order service** owns order status.
- The **payment service** owns whether money was captured or refunded.
- The **carrier** owns where the package physically is.

That doesn't mean other systems can't hold copies. It means their copies are explicitly *projections*, derived from the owner, and when they disagree with the owner, the owner wins.

## Authoritative state, projections, timestamps

**Authoritative state** is the record the owner maintains. Changes to it are the events everything else reacts to.

**Projections** are views built from those events for convenience: a search index, a cache, an analytics table, a customer-facing summary. They're allowed to lag. They are never allowed to be the reason the truth changes.

**Timestamps** are tempting as a tiebreaker, but they're unreliable in distributed systems. Clocks on different machines drift. An event can be generated at 10:00:01 and arrive after one generated at 10:00:02. A snapshot taken recently may have been built from old data.

## Why newest isn't always authoritative

Consider a fictional order lifecycle:

1. 10:00 — order placed (`placed`)
2. 10:05 — payment captured (`paid`)
3. 10:40 — shipped (`shipped`)
4. 11:15 — the analytics pipeline rebuilds its table from a backup taken at 10:02, writing `placed` with a fresh timestamp of 11:15.

Now the analytics table has the *newest timestamp* and the *oldest information*. "Most recent update wins" would roll the order back to `placed`. The timestamp records when the snapshot was written, not when the state was true.

## A documented precedence rule

For the fictional system, a precedence rule might read:

1. The order service is authoritative for status. Other systems' status fields are projections.
2. Projections must record the **source version** (a sequence number from the order service) they were derived from, not just a wall-clock time.
3. When reconciling, a projection is updated only if the incoming source version is higher than the one it holds.
4. If the authoritative source is unavailable, projections may be *displayed* with a "may be out of date" marker, but never used to make decisions that change state.

A test for the rule:

```
given order 1042 at source version 7 (shipped)
and projection holds source version 7 (shipped)
when a rebuild writes source version 2 (placed) at a later wall-clock time
then projection remains at version 7 (shipped)
```

The test encodes the bug from the lifecycle above and proves the rule prevents it.

## Reconciliation

Even with clear ownership, projections drift: messages get lost and pipelines fail. A periodic **reconciliation** job compares projections against the authoritative source and repairs differences. That job should report what it fixed. A rising repair count is an early warning that something upstream is broken.

## Future changes and missing information

Two cases often go unspecified:

- **Scheduled future changes.** "This subscription will cancel on the 30th" is not the same as "this subscription is cancelled." The authoritative record should represent pending changes explicitly, rather than projections guessing.
- **Missing information.** If a projection has never heard about an order, it should say "unknown," not default to a status. A default can look like a fact.

## Back to the question

When two sources disagree, which one is right? The one that owns the fact, and the system should have decided that in advance. What the example supports is that recency is a poor tiebreaker, because timestamps record when data was written, not when it was true. Ownership plus source versioning is much sturdier.

What I'm unsure about is facts with no natural single owner, such as a customer's "current address," which might legitimately be updated through several systems. Assigning ownership there means centralizing writes, which has its own costs. How to handle genuinely shared facts without a central bottleneck is the part I'd like to explore further.
