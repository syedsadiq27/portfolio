---
title: "Configuration Is Not Architecture"
summary: "Separating environment configuration from system design"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 115
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

It starts innocently. A config file gets a flag: `use_cache: true`. Then `use_cache_v2: false`. Then `enable_fallback_model: true`, `fallback_only_in_eu: true`, `skip_validation_for_internal: true`. A year later, the system's behavior can't be understood from its code. It depends on which of 40 flags are set, in which environment, and how they interact. Nobody would have *designed* this system. It was configured into existence.

A deployment design discussion made this concrete for me: how easily environment-specific configuration becomes entangled with the *definition* of a system. I've come to think of it as a category error. Configuration and architecture are different things, and treating them as the same makes both worse.

## Four things that often hide in one config file

**Behavior contracts.** What the component does: its inputs, outputs, guarantees and the steps it follows. "Validate the order before issuing a refund" is a behavior. It belongs in code and its tests, and it should be the same everywhere.

**Deployment topology.** Where and how the component runs: which region, how many replicas, which upstream services it connects to. This legitimately differs by environment.

**Runtime settings.** Tunable parameters that don't change what the component *is*: timeouts, batch sizes, log levels, model temperature within a tested range.

**Policy.** Rules owned by someone outside the engineering team: rate limits per customer tier, data retention periods, which features a region may use. These may change on a different schedule, approved by different people.

When all four live in the same file as flat flags, three problems appear: you can't tell which changes alter behavior, you can't tell who should approve them, and you can't test the combinations.

## An illustrative flag-heavy design

```yaml
# prod.yaml (illustrative)
use_new_pipeline: true
skip_validation_for_internal: true
validation_strict: false
fallback_model_enabled: true
fallback_model_only_in_eu: true
retry_count: 3
timeout_ms: 8000
```

Look at `skip_validation_for_internal` and `validation_strict`. They change what the system *does*, but they sit beside timeouts as if they were equivalent. Someone tuning timeouts can accidentally ship a behavior change. Is `use_new_pipeline: false` anywhere? Then two architectures are running in production, and every bug report needs a "which pipeline?" question.

## A simpler composition model

Instead:

- **Behavior lives in code**, with one version, tested. If there are two pipelines, there are two named components, and choosing between them is an explicit, temporary migration step with an end date.
- **Topology lives in environment overlays**: endpoints, regions, scaling.
- **Runtime settings** have defaults in the component and documented, bounded overrides per environment.
- **Policy lives in its own file** (or system), with its own owners and review rules.

A composition step resolves these into one deployable artifact per environment. The base component stays stable; environment differences are resolved at composition time.

## Which changes belong where

A quick test for any proposed config change:

- *Does it change what the system does for a given input?* It's behavior. Put it in code, with tests.
- *Does it change where or how much it runs?* It's topology. Use the environment overlay.
- *Does it tune performance within tested bounds?* It's a runtime setting. An override with a default.
- *Does someone outside engineering decide it?* It's policy. Use the policy file, with its owners reviewing.

## Why it matters for review

The real payoff is reviewability. When behavior changes only through code, every behavior change gets a code review and a test. When a PR touches only an environment overlay, a reviewer knows it can't change the logic. When policy changes are separate, the right people approve them. And existing deployment machinery can stay unchanged, because it still receives a resolved configuration.

## Back to the question

Is configuration architecture? It shouldn't be. When behavior hides in flags, systems become impossible to reason about and risky to change. What the comparison supports is separating behavior, topology, runtime settings and policy, and resolving environment differences at composition time, so intent stays reviewable.

The remaining uncertainty is feature flags for gradual rollout, which genuinely do switch behavior at runtime. They're useful, but they're exactly how flag sprawl begins. I'd like to find a discipline, maybe expiry dates enforced by tests, that keeps rollout flags temporary rather than permanent architecture.
