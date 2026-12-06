---
title: "Monoliths Are Not Always the Problem"
summary: "Challenging architectural trends"
draft: true
noted: "2026-12-05" # when the idea came up in conversation
order: 125
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Distributed systems give you independent deployment, independent scaling and team autonomy. They also give you network calls that fail, data spread across services that must stay consistent, distributed tracing, versioned APIs between your own components, and incidents where the cause lives three services away from the symptom.

In an agent repository discussion, I found that preserving compatibility with an existing configuration format was more useful than replacing everything at once. It reminded me of a broader point: the real issue in most systems isn't whether they're monolithic or distributed. It's whether their responsibilities and contracts are understandable.

## Two options, honestly compared

**A modular monolith** is one deployable unit with strong internal boundaries: modules with clear interfaces, owned data, and rules about what may call what. **Microservices** are separately deployed services communicating over the network.

**Boundaries.** Both can have clean boundaries. In a modular monolith, boundaries are enforced by code structure, linting and review. In microservices, they're enforced by the network, which is stronger, but also more expensive to change when you got the boundary wrong.

**Scale.** Microservices let you scale components independently. A modular monolith scales as a whole. That matters only if parts of the system have very different load profiles.

**Ownership.** Separate services let separate teams deploy independently. With a small number of teams, a monolith's shared deployment is rarely the bottleneck. With many teams, it can be.

**Deployments.** One deployable is simpler to release, roll back and reason about. Many deployables need versioning discipline: every service change must stay compatible with its callers.

**Failure modes.** In a monolith, a function call either works or throws. In microservices, a call can be slow, time out, partially succeed or succeed twice. Every boundary becomes a distributed-systems problem.

## A small commerce example

Consider a small online store with catalog, cart, checkout, payments and order management, built by one team of six.

As a **modular monolith**: one codebase, one database with schemas per module, modules calling each other through defined interfaces. Checkout calls payments as a function. A transaction can span cart and order creation. One deployment pipeline.

As **microservices**: five services, each with its own database. Checkout calls payments over the network and must handle timeouts and retries idempotently. Creating an order and clearing the cart now spans two services, so a distributed transaction or saga is needed. Five pipelines, five sets of dashboards.

For one team of six, the microservices version adds substantial operational work and new failure modes, in exchange for benefits, such as independent team deployment, that a single team doesn't need.

## Measurable triggers for splitting

Instead of splitting because it's fashionable, I'd split a module into a service when one of these is concretely true:

- **Load divergence:** one module needs far more capacity than the rest, and scaling the whole monolith for it is costly. *Measure:* resource usage by module.
- **Deployment contention:** teams are regularly blocked waiting on each other's releases. *Measure:* deploy queue time, or frequency of release conflicts.
- **Failure isolation:** a fault in one module repeatedly takes down unrelated functionality. *Measure:* incidents where blast radius exceeded the faulty module.
- **Different requirements:** one module needs a different runtime, security boundary or compliance regime. *Measure:* it's either required or it isn't.
- **Team ownership:** a separate team owns the module and needs an independent release cadence.

If none of these are true, the split solves a problem you don't have, and creates several you didn't.

## Monolithic representations, too

The same reasoning applies to data and configuration. A single configuration file isn't automatically worse than many small ones. If it's well structured and maintainable, splitting it may just spread complexity around. Split when there's a specific problem, such as ownership conflicts or unreviewable size, not by default.

## Back to the question

Are monoliths the problem? Usually not by themselves. Unclear boundaries are the problem, and they cause pain in either architecture. What the comparison supports is starting with a well-structured monolith and splitting along measured triggers, because distributed systems trade one set of problems for a harder one.

What I'm uncertain about is how well modular monoliths keep their boundaries over years. Without the network enforcing them, boundaries tend to erode under deadline pressure. Whether tooling and review can hold them as well as service boundaries do is something I'd like to see more long-term evidence on.
