---
title: "Designing a Model-Agnostic LLM Gateway"
summary: "Separating provider infrastructure from model behavior through explicit contracts, policy-driven routing, failure isolation, and evaluation."
draft: false
noted: "2025-12-16"
date: "2025-12-16"
order: 110
---

The difficult part of building an LLM gateway is not integrating multiple providers. It is deciding which differences between those providers the application should be allowed to ignore.

A conventional API integration has a relatively predictable contract: if two implementations satisfy the same interface, a caller can usually substitute one for the other. Language models complicate that assumption. Two models can accept identical messages, advertise the same capabilities, return valid JSON, and still produce materially different outcomes.

This distinction shapes the architecture. A gateway should decouple applications from provider infrastructure without decoupling them from model behavior. Provider independence is an infrastructure property. Behavioral interchangeability is an empirical property that must be established through evaluation.

## The abstraction boundary

Consider an enterprise with multiple applications consuming language models. Without a shared gateway, each application owns provider credentials, request translation, retry policies, rate-limit handling, streaming integration, and usage accounting. Every new provider multiplies the integration surface.

Centralizing those responsibilities is attractive, but centralization alone does not produce a good abstraction. A gateway that exposes only the intersection of all provider features becomes a lowest-common-denominator API. A gateway that exposes every provider's native schema merely relocates the integration problem.

I would separate the contract into three layers:

- **Portable semantics:** messages, tool definitions, output requirements, deadlines, and normalized results.
- **Explicit requirements:** capabilities and constraints that must be satisfied for a request to be valid.
- **Provider extensions:** namespaced options for features that cannot be represented faithfully through the portable contract.

The third layer is deliberately nonportable. If an application depends on a provider-specific feature, that dependency should be visible rather than disguised as a generic parameter.

For example, a structured-output requirement should specify whether schema enforcement is mandatory. A provider that merely follows a prompt requesting JSON should not automatically qualify as equivalent to one that enforces the schema during generation.

The contract needs versioning as well. Adding a field is easy; changing its meaning is not. A gateway must preserve the semantics of existing requests as adapters and providers evolve.

## Model identity is not deployment identity

A model, a provider, and a deployment are three different entities.

A model identifies a generation capability and version. A provider identifies the infrastructure through which that capability is accessed. A deployment identifies a concrete endpoint, region, credential boundary, and capacity allocation.

One model may be accessible through multiple deployments, and different deployments may have different quotas, network characteristics, or data residency constraints. Treating a model name as an endpoint identifier collapses these distinctions and makes routing unnecessarily rigid.

An illustrative registry entry might look like this:

```yaml
model: model-x
revision: revision-1
capabilities:
  tool_calling: true
  structured_output: schema_enforced
  streaming: true
deployments:
  - id: deployment-east
    provider: provider-a
    region: region-east
    capacity_pool: pool-a
  - id: deployment-west
    provider: provider-a
    region: region-west
    capacity_pool: pool-b
```

The registry should distinguish declared capabilities from verified capabilities. Provider documentation describes what an endpoint is intended to support; contract tests establish what the integration actually supports.

Applications can request a pinned model revision when reproducibility matters, or use an approved model alias when operational flexibility matters. Alias changes should be treated as controlled releases, not invisible configuration edits.

## Separate the control plane from the data plane

The control plane owns model registration, deployment configuration, tenant entitlements, routing policies, and rollout decisions. The data plane executes inference requests using a validated version of that configuration.

```mermaid
flowchart TD
    A[Applications] --> B[Gateway API]
    B --> C[Authentication and admission]
    C --> D[Capability and policy filtering]
    D --> E[Deployment selection]
    E --> F[Provider adapter A]
    E --> G[Provider adapter B]
    F --> H[Provider A]
    G --> I[Provider B]
    C -.-> J[Telemetry and accounting]
    E -.-> J
    F -.-> J
    G -.-> J
    K[Control plane: registry and policies] -.-> D
    K -.-> E
```

This separation prevents every inference request from depending on a live configuration service. A data-plane instance can use a locally cached, versioned policy snapshot, with an explicit expiration policy for security-sensitive configuration.

The control plane can then evolve independently of the hot path. Configuration changes should be validated before publication, distributed atomically where practical, and attributable to a specific version in request traces.

A gateway is a shared dependency. Its availability and latency now affect every consuming application. The architecture must justify that additional failure domain through measurable operational benefits.

## Routing is constraint satisfaction before optimization

Routing should not begin by asking which model is cheapest or fastest. It should begin by eliminating candidates that cannot legitimately serve the request.

Hard constraints can include required capabilities, context and output limits, approved model revisions, tenant entitlements, data residency, and task-specific evaluation thresholds. Only after those constraints have been satisfied should the gateway optimize for cost, available capacity, or observed latency.

Conceptually:

```python
# Eligible = deployments satisfying all hard constraints

if eligible is empty:
    #reject with an actionable reason

selected = rank(eligible, routing_policy, runtime_health)
```

The ranking function is a policy decision, not a universal algorithm. A latency-sensitive interactive application and an asynchronous document processing pipeline should not necessarily use the same policy.

I would also keep model selection separate from deployment selection. Moving traffic between equivalent deployments is primarily an infrastructure decision. Moving traffic between different models changes the behavior of the application and requires a different level of validation.

## Rate limits and capacity are admission problems

Provider rate limits are not simply errors to retry. They represent finite capacity, often shared across applications, deployments, or credentials. Limits may be expressed in requests, tokens, concurrent operations, or combinations of these dimensions.

A gateway should perform admission control before dispatching requests. Tenant quotas, concurrency limits, bounded queues, and estimated token consumption can protect shared capacity. Actual usage should subsequently reconcile the estimate.

An important distinction is the difference between a tenant exhausting its allocation and a provider exhausting a shared capacity pool. The first calls for tenant-level throttling. The second may justify rerouting to an eligible deployment with independent capacity.

Retries cannot create capacity. If all applications retry a throttled endpoint simultaneously, they can amplify the original overload. Retry budgets, jittered backoff, bounded queues, and pool-aware circuit breakers are therefore part of the architecture, not optional middleware.

## Failure handling is a semantic decision

A timeout does not necessarily mean that a provider failed to process a request. It may mean that the response was lost after generation had already started. Retrying can incur additional cost or produce a different answer.

The gateway needs a failure taxonomy that preserves the information necessary to make a retry decision. An invalid request, an exhausted quota, an unavailable deployment, and an interrupted stream should not be treated identically.

There are at least three distinct recovery paths:

| Recovery path | Primary concern |
|---|---|
| Retry the same deployment | Transient failure, deadline, duplicate work |
| Switch deployments of the same model revision | Independent capacity and deployment compatibility |
| Switch to a different model | Task-level behavioral compatibility |

Every attempt should consume the original request's deadline and retry budget. Otherwise, a caller with a short timeout may unknowingly trigger a long chain of provider attempts after it has already abandoned the request.

Provider-supported idempotency mechanisms can help where available, but a gateway cannot promise exactly-once inference across arbitrary external providers. Tool execution introduces an additional boundary: retrying a generation request is not equivalent to safely repeating an external side effect.

## Streaming changes the failure contract

A non-streaming request can generally fail before a result is returned. Streaming makes the response externally observable while it is still being generated.

Before the first chunk is delivered, the gateway may be able to retry or select another eligible deployment. After content has been delivered, silently replacing the stream with another model's response risks duplication or semantic inconsistency. The client may already have displayed text, parsed a structured fragment, or received a tool invocation.

A normalized streaming contract should preserve event order, tool-call identifiers, incremental arguments, termination reasons, and usage information when available. It should distinguish successful completion from interruption and propagate cancellation where the upstream integration supports it.

Backpressure also matters. An upstream provider may generate data faster than a downstream client can consume it. Unbounded buffering turns a slow client into a gateway memory problem. Bounded buffering and explicit slow-consumer handling are preferable to pretending that streaming is merely a different response format.

## Observability must explain the request, not just count it

A single latency metric is inadequate for diagnosing a distributed inference path. Gateway-side queueing, policy evaluation, upstream connection establishment, provider processing, streaming, retries, and downstream delivery can all contribute to the observed duration.

At minimum, I would instrument:

- Admission delay and routing duration.
- Upstream attempt duration and time to first output.
- Stream completion time and cancellation status.
- Selected model revision, deployment, and routing-policy version.
- Retry and fallback reasons.
- Estimated versus reported token usage and cost.

These measurements require careful boundaries. Client-observed time to first token is not necessarily the same as gateway-observed time to first upstream byte. Streaming stages can overlap, so their durations should not be blindly added to reconstruct end-to-end latency.

Distributed tracing makes individual attempts visible under a single logical request. Aggregated metrics reveal whether an apparent provider improvement is being offset by admission delay, network overhead, or another part of the request path.

Usage accounting should preserve provider-reported token counts and distinguish categories such as cached input and generated output where available. Estimates are useful for admission control, but should not be presented as authoritative billing records.

Observability is also a privacy boundary. Raw prompts and completions should not be logged by default simply because they are technically accessible. Metadata, redaction, retention policies, and controlled diagnostic sampling are architectural requirements.

## Tenant isolation extends beyond authentication

Authentication establishes who is making a request. Isolation determines whether that caller can affect another caller's resources or data.

A multi-tenant gateway needs tenant-scoped authorization, quotas, concurrency budgets, usage attribution, and appropriate credential management. Shared upstream capacity should be modeled explicitly rather than assumed to be isolated merely because the gateway issues different tenant identifiers.

The same applies to caching. A cache key built solely from message content can accidentally cross security boundaries. Any shared caching mechanism needs a deliberate policy for tenant scope, model revision, request semantics, and data sensitivity.

The goal is not necessarily dedicated infrastructure for every tenant. It is a clearly defined isolation contract that the platform can enforce and test.

## Evaluation belongs in the routing lifecycle

Capability compatibility is necessary but insufficient. Two models can both support tool calling while differing substantially in tool selection, argument correctness, instruction adherence, or handling of ambiguity.

This is why automatic cross-model failover cannot be justified by a capability registry alone.

I would maintain task-specific evaluation evidence for approved model revisions. An illustrative policy could require a candidate to meet thresholds for tool selection accuracy, schema validity, answer completeness, and latency before it becomes eligible for a particular workload.

Those thresholds are not universal. A retrieval assistant, a coding agent, and a transactional workflow have different failure costs. A single global model-quality score obscures those differences.

Evaluation should generally happen outside the inference hot path. Its results become versioned routing-policy inputs. Candidate models can be evaluated offline, introduced through controlled traffic allocation, and monitored against workload-specific outcome metrics before wider rollout.

A model that has not been evaluated for a workload should not automatically become its fallback just because it exposes a compatible API.

## Testing the abstraction

The architecture is only as reliable as its behavior under adverse conditions. A useful test suite would cover both provider contract conformance and platform-level invariants.

| Scenario | Expected invariant |
|---|---|
| Mandatory capability is unavailable | Reject rather than silently degrade |
| One deployment is throttled | Respect retry budgets and eligible capacity pools |
| Stream fails after output begins | Signal interruption without silently concatenating another response |
| Tenant exceeds quota | Other tenants retain their allocated capacity |
| Caller cancels | Stop unnecessary downstream and upstream work where supported |
| Provider extension cannot be translated | Reject or explicitly constrain routing |
| Model alias changes | Preserve traceability and require the appropriate rollout checks |
| Candidate fails task evaluation | Exclude it from that workload's approved fallback set |

These tests establish what the gateway guarantees independently of which provider happens to be configured. Provider integration tests can then verify how faithfully individual adapters implement those guarantees.

## Where the gateway should stop

There is a temptation to make the gateway responsible for every cross-cutting AI concern: conversation history, retrieval, prompt composition, agent orchestration, tool execution, and evaluation.

I would resist that by default. Those responsibilities often contain application-specific semantics. Moving them into a shared inference gateway can turn a focused infrastructure service into a centralized application runtime with a much larger release and failure surface.

The gateway should own inference access, execution policy, provider integration, and the operational guarantees that follow from those responsibilities. Agent runtimes and application services should retain ownership of their workflows and domain decisions. Evaluation infrastructure can inform the gateway without requiring the gateway to execute an evaluator on every request.

A simple gateway may only need adapters, authentication, and telemetry. A multi-tenant enterprise platform may justify a separate control plane, capacity-aware admission, and evaluation-informed routing. The additional complexity should follow demonstrated requirements rather than precede them.

Ultimately, the architectural objective is not to make every language model look identical. It is to make infrastructure differences manageable, behavioral differences explicit, and model changes controlled. A gateway succeeds when applications can evolve independently of provider integrations without losing visibility into the decisions that determine their outcomes.

The diagrams, registry entry, and policies above describe a proposed reference architecture, not a claim about a specific deployed implementation or measured production results.
