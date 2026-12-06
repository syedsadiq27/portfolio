---
title: "Designing Agent-Centric Repositories"
summary: "One logical agent, multiple deployment environments"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 114
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Here's a repository shape I've seen, in various forms, many times:

```
agents/
  support-agent-dev/
    prompt.md
    tools.yaml
    config.yaml
  support-agent-staging/
    prompt.md        # copied from dev, slightly edited
    tools.yaml       # copied from dev
    config.yaml
  support-agent-prod/
    prompt.md        # copied from staging two months ago
    tools.yaml
    config.yaml
```

Three copies of one agent. The prompts have drifted. Someone fixed a bug in staging's tool definitions that never reached prod. A reviewer looking at a pull request can't tell whether a change is a deliberate environment difference or an accident.

I explored a different design: **one logical agent** with a single shared definition and multiple environment-specific deployment targets. The key distinction is between *defining* an agent and *deploying* it.

## Logical agent identity

An agent is a thing with a purpose, instructions, tools and behavioral contract. That identity should exist exactly once in the repository. Environments don't define different agents; they deploy the same agent with different settings.

## Environment overlays

What legitimately differs between environments is usually narrow: endpoints, credentials references, model or capacity choices, feature flags, logging levels. These go in small overlay files that contain *only* the differences.

```
agents/
  support-agent/
    agent.yaml          # the logical definition: instructions, tools, contracts
    prompts/
      system.md
    tests/
      scenarios.yaml
    environments/
      dev.yaml          # only what differs in dev
      staging.yaml
      prod.yaml
```

This is a fictional tree, not a copy of any real configuration.

## Composition at build time

A composition step merges the base definition with an environment overlay *before* any deployment code runs. The output is a fully resolved artifact for that environment.

That matters for two reasons. First, existing deployment machinery doesn't need to change. It receives a resolved definition, just as it did when there were three copies. Second, there is a single execution path: the same composition code runs for every environment, so "works in staging, breaks in prod" can't come from different code paths.

## Immutable artifacts and promotion by commit

The composed artifact should be immutable and identified by the commit that produced it. Promoting a change from staging to production then means deploying the *same commit* with a different overlay, not copying files between folders. The question "what's running in prod?" has a precise answer: commit `abc123`, prod overlay.

## Preserving legacy compatibility

A migration doesn't need to be a big bang. A minimal path:

1. Pick one agent. Extract its common definition into the base, keeping per-environment differences in overlays.
2. Write the composition step to emit *exactly* the files the old per-environment folders contained.
3. Add a test that composes each environment and diffs the result against the legacy folder. They should match byte-for-byte, or differ only in known, reviewed ways.
4. Switch deployment to the composed output. Delete the legacy folders once the diff test has been green for a while.

The diff test is the safety net. It proves the new structure produces what the old one did before anyone relies on it.

<!-- AUTHOR: Add a minimal working example (fictional agent) with the composition script and the diff test, and link it. Do not copy any employer configuration. -->

## What this buys you

- **Reviewable intent.** A change to `agent.yaml` changes the agent everywhere. A change to `prod.yaml` is visibly a production-only difference.
- **No drift.** There's only one copy of the prompt and tools.
- **Simpler promotion.** Same commit, different overlay.
- **Better tests.** Scenario tests live with the logical agent and can be run against each composed environment.

## Back to the question

How do you avoid duplicating agent definitions across environments? By separating the agent's identity from its deployment: one base definition, thin overlays, composition before deployment, and promotion by commit. What the design supports is that this removes drift and makes intent reviewable, while letting existing deployment code stay as it is.

What I'm unsure about is where the line between "definition" and "overlay" should sit as agents grow. A model choice might be an environment detail in one team and part of the behavioral contract in another. I'd like to see how that boundary holds up across several real agents before recommending a rule.
