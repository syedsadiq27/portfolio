---
title: "One Logical System, Many Deployment Targets"
summary: "Environment-independent architecture"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 123
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

One service. Three environments: development, staging, production. In a surprising number of codebases, that becomes three copies of the service's definition, each edited slightly differently over time, each a potential source of "it worked in staging."

I explored a different approach: maintain a **single definition** of the system, apply **environment overlays**, and **promote by commit identity**. The idea is to separate what the system *is* from *where it runs*. The challenge is making sure that composition is reproducible, configuration is validated, and promotion doesn't silently change the artifact that was tested.

## Deployment is not configuration

Two concepts often get blurred:

- **Configuration** is data that tells the system how to behave in a particular place: endpoints, capacity, feature switches, log levels.
- **Deployment** is the act of taking a specific, built version of the system and running it somewhere.

When they're blurred, every deployment is also a chance to change behavior. When they're separate, a deployment is just "run version X with configuration Y," and both X and Y can be reviewed independently.

## Immutable versions

The system's version should be immutable and identifiable: a commit hash, or an artifact built from one. Once built, the artifact never changes. Staging runs it. Production runs *the same* artifact, not a rebuild of the same source, which may pull different dependencies, but the identical artifact.

That's the core of promotion by identity: what reaches production is provably what was tested.

## Overlays

Environment differences live in small overlay files containing only what differs. The base definition contains everything that should be the same everywhere. Composition merges base + overlay into a resolved configuration for each environment.

## Secrets

Overlays should never contain secret values. They contain *references* to secrets, such as "the database password is in the secret store at this path," and the runtime resolves them. That keeps secrets out of the repository, out of build artifacts and out of logs, while still letting each environment use its own credentials.

## Reproducibility

Composition must be deterministic. Given the same commit and the same overlay, it must produce the same output every time. That means:

- no reading of ambient state, like the current time or the machine's environment, during composition,
- pinned versions of any tools used to compose,
- a stored record of the composed output for each deployment, so you can see exactly what ran.

## A fictional pipeline

```
commit a1b2c3
   │
   ├── build ──▶ artifact a1b2c3 (immutable)
   │
   ├── compose(base, dev.yaml)     ──▶ validate ──▶ deploy to dev
   ├── run tests in dev
   │
   ├── compose(base, staging.yaml) ──▶ validate ──▶ deploy to staging
   ├── run integration + evaluation tests
   │
   └── compose(base, prod.yaml)    ──▶ validate ──▶ deploy to prod
                                                     (same artifact a1b2c3)
```

Every arrow uses the same artifact. Only the overlay changes.

## Validation

Each composed configuration is validated before deployment:

- **Schema.** Required fields are present; types are correct.
- **Constraints.** Production has at least N replicas; timeouts are within allowed ranges.
- **Unknown keys.** A misspelled override is an error, not a silent no-op.

## Testing for drift

The design's main promise is no drift, so test it directly:

- **Overlay-only differences.** Compose every environment and diff them. The only differences should be fields declared in overlays. Anything else means base logic is varying by environment, which is a bug.
- **Artifact identity.** Assert that the artifact deployed to production has the same identity as the one that passed staging.
- **Unused overrides.** Flag overlay fields that no longer correspond to anything in the base. They're stale and confusing.

<!-- AUTHOR: Add a link to a small fictional example repo demonstrating this pipeline and the drift tests, if you build one. -->

## Back to the question

Why copy one logical service for each environment? There isn't a good reason to. A single definition, thin overlays, immutable artifacts and promotion by identity separate what the system is from where it runs. What the design supports is that drift becomes testable rather than inevitable, provided composition is deterministic and validated.

What I'm still uncertain about is environment-specific *behavior* that's legitimately needed, such as a test-only tool or a debugging endpoint in development. Overlays can express it, but each such difference weakens the claim that staging proves production. Where to draw the line, and how to make every exception visible, is the part I'd like to refine.
