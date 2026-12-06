---
title: "Are We Overengineering Software?"
summary: "Recognizing unnecessary architectural complexity"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 120
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A routing change I was reviewing introduced a configuration block with nine settings. The requirement it served could be stated in one sentence: "send search traffic to the read replica." I wasn't sure whether the design was thoughtful or overbuilt, and that uncertainty is the interesting part. Overengineering rarely looks like overengineering from the inside. It looks like being prepared.

## Essential versus accidental complexity

Fred Brooks drew a useful distinction decades ago. **Essential complexity** comes from the problem itself: tax rules are complicated because tax law is complicated. **Accidental complexity** comes from our solutions: the layers, configuration and abstractions we add along the way.

Overengineering is accidental complexity that was added on purpose, usually to handle needs that might arrive later.

## The test I prefer

Identify the simplest rule that satisfies the *real* constraints. Then add complexity only for exceptions that have actually been demonstrated.

That sounds obvious, but it cuts against a common instinct: making systems flexible "in case." More flexibility isn't automatically more useful. Every option is a state the system can be in, a combination someone must test, and a decision someone must make correctly.

## What complexity costs

**Maintenance.** Each configurable option must keep working as the system changes. Options nobody uses still break, and still need fixing.

**Debugging.** When behavior depends on configuration, the first step of every investigation becomes "what's the configuration?" With many interacting options, that's a combinatorial question.

**Cognitive load.** New team members must understand the whole design to change it safely, including the parts that exist only for hypothetical futures.

**Reversibility.** Here's the asymmetry that matters most: it's usually easier to add complexity later than to remove it. Once something is configurable, someone will configure it, and removing the option becomes a migration.

## Comparing two designs fairly

"Fewer lines of code" isn't the right measure. A clever one-liner can be harder to maintain than ten plain lines. A better comparison counts **states** and **tests**.

Requirement (identical for both designs): *search traffic goes to the read replica; everything else goes to the primary.*

**Design A — flexible:**

```yaml
routing:
  strategy: per_service          # or: global, weighted, header_based
  default_target: primary
  services:
    search: { target: replica, weight: 100, fallback: primary }
  header_override_enabled: false
  weighted_split_enabled: false
```

States to reason about: 4 strategies × fallback on/off × header override on/off × weighted split on/off = 32 combinations, most of which nobody needs. Tests needed for reasonable confidence: at least one per strategy, plus interactions.

**Design B — minimal:**

```yaml
default_target: primary
overrides:
  search: replica
```

States: each service goes to one of two targets. Tests needed: default applies; override applies; unknown override key is rejected.

Design A isn't wrong. If header-based routing were a real, demonstrated requirement, its extra states would be essential complexity. But for *this* requirement, they're accidental. They are paid for now, for a benefit that may never come.

## When the extra flexibility is right

Sometimes building ahead is justified:

- The change is **expensive to make later**, such as a database schema, a public API or a data format other teams will depend on.
- The future requirement is **concrete and near**, not hypothetical.
- The flexibility is **cheap to carry**: few states, easy to test.

The key question is reversibility. If adding the capability later is cheap, wait. If it's expensive and likely, plan for it.

## Back to the question

Are we overengineering software? Often, yes, in a specific way: building flexibility for imagined needs, and paying the maintenance, debugging and cognitive costs immediately. The comparison suggests counting states and tests rather than lines, and favoring designs that are easy to extend over designs that try to anticipate everything.

The uncertainty I can't fully resolve is judging "likely" future needs. Experience helps, but it can also become an excuse: "I've seen this before" justifies a lot of speculative design. I'd like to track, over a year, how many "just in case" options in a codebase actually get used. My guess is very few, but I'd rather measure it.
