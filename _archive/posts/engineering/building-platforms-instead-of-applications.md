---
title: "Building Platforms Instead of Applications"
summary: "Reusable capabilities versus isolated solutions"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 126
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Look across an organization's AI applications and you'll often find the same infrastructure built several times. Each team wrote its own model client, its own retry logic, its own logging format, its own prompt storage, its own deployment scripts. Each solution is slightly different, and each has slightly different bugs.

A shared agent definition and reusable deployment path is what got me interested in platform engineering. The distinction I find useful: **an application solves a specific problem; a platform provides capabilities that multiple applications can use.**

The hard part isn't building the shared thing. It's deciding which common needs justify a shared service, without forcing every team into the same workflow.

## What a platform provides

**Shared capabilities.** The things every application needs and nobody wants to rebuild: model access, authentication, telemetry, evaluation tooling, deployment pipelines.

**Interfaces.** Stable, documented contracts that applications build on. A platform is only as good as its interface. If using it is harder than building your own, teams will build their own.

**Self-service.** Teams should be able to adopt the platform, create a new service or change configuration without filing a ticket and waiting. A platform that requires the platform team's involvement for every change is a queue, not a platform.

## Adoption is the real measure

A platform nobody uses is a cost center. A platform people are forced to use but work around is worse. Adoption has to be earned by being genuinely easier than the alternative.

That usually means starting small: solving one painful, common problem well, rather than offering a comprehensive framework on day one.

## The bottleneck danger

Platforms fail in a predictable way. They become central, every team depends on them, and then every team's progress is limited by the platform team's roadmap. A feature one team needs sits in a backlog behind another team's request. Teams start building workarounds, and the duplication the platform was meant to remove comes back, now with extra complexity.

Ways to avoid it:

- **Escape hatches.** Let teams do something non-standard when they must, without leaving the platform entirely.
- **Narrow scope.** Do fewer things very well. Every capability added is a capability to maintain.
- **Contribution model.** Let application teams contribute to the platform under clear rules, instead of everything flowing through one team.

## Duplication versus a minimal shared component

An illustrative comparison:

**Duplicated:** five applications each implement model calls with retries, timeouts and logging. Each took a week to build. Each has its own retry behavior. When a provider changes its error format, five teams fix five implementations, some of them late.

**Minimal shared component:** a small library or service handles model calls with standard retries, timeouts and telemetry. It took three weeks to build properly. New applications adopt it in a day. When the provider changes its error format, one fix covers everyone.

The shared version costs more up front and pays off only if enough applications adopt it, and if it's maintained.

## Metrics I'd define

**Adoption metrics:**

- number of applications using the component,
- time for a new application to adopt it, from first try to production,
- share of eligible applications that chose it over building their own.

**Maintenance metrics:**

- platform team time spent on support requests versus improvements,
- time from a requested feature to its availability,
- number of workarounds or forks in application code (a sign the platform isn't meeting needs).

If adoption is high and workarounds are rare, the platform is working. If support load dominates and workarounds multiply, it's becoming a bottleneck.

<!-- AUTHOR: If you have a non-confidential example from your own work (e.g. the public llm-gateway-showcase), add what was shared and how adoption went. -->

## Back to the question

When should several applications' common problems become a platform? When the need is genuinely common, the shared solution is easier to use than building your own, and there's a commitment to maintain it. What the comparison supports is that platforms pay off through adoption, and fail by becoming bottlenecks, so narrow scope, self-service and escape hatches matter as much as the capability itself.

What I'm still uncertain about is timing. Building a platform too early means guessing at needs; too late means unwinding many divergent implementations. I suspect "the third time a team builds it" is a decent heuristic, but I'd like to test it against real histories.
