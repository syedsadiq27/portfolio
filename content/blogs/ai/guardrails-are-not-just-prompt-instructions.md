---
title: "Guardrails Are Not Just Prompt Instructions"
summary: "Designing enforceable safety, authorization and reliability boundaries in production AI systems."
draft: false
noted: "2025-07-14" # when the idea came up in conversation
order: 112
date: "2025-07-14"  # set this and remove `draft` when you publish
---

A system prompt might instruct an agent to issue refunds only to customers who own the corresponding orders. The instruction is reasonable, but it exposes a fundamental architectural problem: the component interpreting the policy is not necessarily the component capable of establishing whether the policy has been satisfied.

The model can interpret what a customer wants. It cannot establish ownership merely by reading a conversation. Ownership is a relationship recorded in another system, and authorization must be evaluated against that relationship using an authenticated identity.

If the refund service trusts the model's interpretation of ownership, the application has effectively delegated an authorization decision to a probabilistic text generator.

This is not primarily a prompt-engineering problem. It is a misplaced trust boundary.

The distinction I find useful is between **behavioral guidance and enforceable system invariants**. Behavioral guidance influences what an agent attempts to do. An invariant defines what the system permits to happen, independently of what the agent attempts.

A production AI architecture needs both.

## The model is not the security boundary

Traditional applications separate user intent from authorization. A browser can submit a request to modify a resource, but the backend independently determines whether the authenticated principal may perform that operation. We do not treat the browser's claim of permission as evidence of permission.

An AI agent should be treated similarly. Its output is a proposal to perform an operation, not proof that the operation is authorized.

The distinction becomes particularly important in agentic systems because the model receives information from multiple sources: user messages, conversation history, retrieved documents, tool responses and external systems. These sources may contain useful facts, incorrect claims or instructions that conflict with application policy.

All of them can influence model behavior. None should independently grant authority.

The application must preserve the distinction between the following categories:

| Category | Meaning | Authority |
|---|---|---|
| Intent | What the user appears to want | Interpreted by the agent |
| Identity | Who initiated the request | Authentication infrastructure |
| Entitlement | Which resources and operations are permitted | Authorization system |
| Business state | Whether the operation is currently valid | Domain service |
| Execution | Whether a state change actually occurred | Transactional system |

A model may reason about every category, but its reasoning must not replace the authoritative source for any of the last four.

## Guardrails belong at different architectural boundaries

The term guardrail often combines controls with fundamentally different guarantees. A system prompt, a content classifier and a database authorization check are not interchangeable implementations of the same mechanism.

A useful architecture distinguishes them by what they protect and where they execute.

```mermaid
flowchart TD
    U[User request] --> I[Authenticated application boundary]
    I --> P[Input policy and context assembly]
    P --> A[Agent and model]
    A --> V[Tool call validation]
    V --> Z[Authorization and domain policy]
    Z --> D[Domain service or transaction]
    D --> R[Trusted execution result]
    R --> A
    A --> O[Output validation]
    O --> F[User response]
    Z -->|Approval required| H[Human review]
    H -->|Approved operation| Z
    Z -->|Denied| R
```

This is a conceptual architecture, not a description of any particular production deployment. The important property is that the model cannot bypass the authorization and domain boundaries by generating a different response.

### Behavioral controls

System prompts define the agent's responsibilities, conversational behavior, scope and preferred decision-making process. They are appropriate for instructions such as answering supported portions of a request, avoiding unsupported claims and choosing the correct tool before explaining a result.

These are real controls, but their enforcement is probabilistic. Instruction adherence can change with conversation length, model versions, context composition and the interaction between competing requirements.

Prompt guidance should reduce the frequency of incorrect proposals. It should not be the only mechanism preventing unacceptable outcomes.

### Structural controls

Structured output schemas and tool argument validation constrain the shape of model-generated data. They can establish that an amount is numeric, that a required field exists or that an operation belongs to an enumerated set.

They cannot establish that a syntactically valid amount is permitted or that a valid identifier belongs to the authenticated user.

Schema validity is not business validity. Confusing the two creates a particularly misleading form of confidence because an operation can pass every structural check and still violate policy.

### Authority controls

Authorization belongs at the execution boundary. The system must derive the principal and tenant from trusted request context rather than accepting model-generated claims about identity.

Tool permissions should be enforced by the receiving service, not merely described in the tool definition. Removing an operation from the model's tool list reduces exposure, but it is not a substitute for permission checks on the operation itself.

A tool that performs an action must remain safe even when its caller proposes an invalid action.

### Outcome controls

Output validation protects the boundary between generated content and its consumers. Depending on the application, it may validate a response schema, enforce disclosure restrictions, check citations against retrieved evidence or prevent a success claim when the underlying operation failed.

Some of these checks are deterministic; others rely on classifiers or additional models. The latter can improve detection but remain probabilistic. Adding a second model does not automatically turn a subjective judgment into a guarantee.

## Bind authority to the operation, not the conversation

Consider an illustrative refund tool. A weak contract allows the model to supply the identity of the customer along with the requested operation. A stronger contract treats identity as execution context supplied by the application.

```typescript
interface RefundIntent {
  orderId: string;
  amountInMinorUnits: number;
  reason: string;
}

interface ExecutionContext {
  authenticatedPrincipalId: string;
  tenantId: string;
  requestId: string;
}
```

The agent supplies `RefundIntent`. The trusted application runtime supplies `ExecutionContext`. The model does not populate or modify the latter.

The refund service then evaluates ownership, permissions, refundable balance, order status and any required approval. It returns a typed result representing what actually happened.

This separation is more important than the particular interface design. It establishes a contract under which model errors can produce rejected proposals without necessarily producing unauthorized side effects.

There is another boundary here that is easy to overlook: the time between validation and execution. An order may become ineligible after an agent reads its state. Two simultaneous requests may both observe the same refundable balance. The service must enforce relevant invariants at transaction time using the consistency mechanisms appropriate to its storage architecture.

A preflight check is useful for conversational feedback. It does not replace enforcement at commit time.

## Separate proposed actions from committed actions

Agentic applications introduce a failure mode that conventional chat applications do not have: uncertainty about whether a side effect occurred.

An agent invokes a tool. The service commits the operation. The network connection fails before the response reaches the agent. From the agent's perspective, the operation timed out. From the domain service's perspective, it succeeded.

A naive retry may repeat the operation. A naive response may incorrectly tell the customer that nothing happened.

A useful execution contract distinguishes at least these outcomes:

```text
PROPOSED
  -> DENIED
  -> APPROVAL_REQUIRED
  -> ACCEPTED
       -> COMMITTED
       -> FAILED
       -> OUTCOME_UNKNOWN
```

`OUTCOME_UNKNOWN` is not equivalent to `FAILED`. It indicates that the caller lacks sufficient evidence to classify the result. Resolving it requires reconciliation against the authoritative service.

Consequential operations should use stable operation identifiers and service-side deduplication where appropriate. The identifier must represent the same logical operation across retries; generating a new identifier for every attempt defeats that purpose.

Human approval requires similar care. An approval should be bound to the specific operation, its parameters, the approving principal and any validity period. If the underlying business state changes, the operation may need to be validated again before execution.

The agent's final response should derive completion claims from trusted execution results. A fluent explanation is not a transaction receipt.

## Conversation policy is not authorization policy

Not every guardrail can be reduced to a binary permission check. A substantial portion of agent behavior concerns interpretation: deciding which parts of a request are supported, recognizing when information is missing and determining when a transfer is necessary.

Consider a customer who asks two questions in one message. One can be answered from an available tool, while the other requires specialist assistance.

An overly restrictive policy may transfer the entire conversation without answering the supported question. A permissive policy may encourage the agent to answer both, including the portion it cannot substantiate.

Neither behavior is desirable. The appropriate outcome may be a partial answer grounded in available evidence, followed by a clearly scoped transfer for the unresolved portion.

This illustrates why guardrail design needs to distinguish the scope of a decision. A restriction may apply to an individual operation or answer segment rather than the entire conversation.

It also suggests a distinction between conversation-level outcomes and action-level outcomes. An action can be denied without requiring the conversation to terminate. The agent should be able to explain the restriction, offer supported alternatives and continue helping within its authority.

These are behavioral properties that should be evaluated across multi-turn interactions rather than inferred from individual response quality.

## Trust does not propagate through retrieved content

Retrieval-augmented generation and tool integrations expand an agent's knowledge, but they also expand the set of inputs capable of influencing its behavior.

A retrieved document may be trustworthy as a source of product information while having no authority to define application permissions. A tool response may contain a customer-provided note alongside verified account metadata. Those fields do not have identical provenance simply because they arrived through the same integration.

This creates two separate concerns:

- **Data access:** whether the application is permitted to retrieve and expose the information in the first place.
- **Instruction authority:** whether content is allowed to influence the agent's operational policy.

Data access should be constrained before retrieval results enter model context. Output filtering is useful as an additional layer, but it cannot undo unauthorized disclosure to an upstream model or service.

Instruction authority should remain defined by the application. Retrieved content is evidence to interpret, not an automatic extension of the system prompt.

Explicit provenance, structured tool responses, least-privilege retrieval and execution-side authorization help preserve these distinctions even when the model misinterprets content.

## Policy placement determines failure behavior

A production guardrail is incomplete until its failure semantics are defined. What happens when the authorization service is unavailable? What happens when an output classifier times out? What happens when an escalation queue is full?

The answer should depend on the protected operation, not on a single global fail-open or fail-closed setting.

| Control | Example failure behavior |
|---|---|
| Authentication or authorization unavailable | Deny the protected operation until authority can be established |
| Domain state unavailable | Avoid committing a state change that depends on that state |
| Optional response-quality check unavailable | Permit a constrained response only if its risk classification allows it |
| Required disclosure check unavailable | Withhold the affected content or use a safe alternative response |
| Human approval unavailable | Leave the operation pending rather than silently bypassing approval |

The availability of the conversation and the availability of a consequential action are different properties. The assistant may remain available to explain an issue even while a protected operation is unavailable.

This matters operationally because guardrails introduce dependencies of their own. A synchronous policy service becomes part of the request's critical path. A classifier adds inference latency. A human review queue introduces an asynchronous workflow with its own capacity constraints.

Controls should therefore have explicit time budgets, failure policies and observability. Safety mechanisms that cannot be operated reliably will eventually create pressure to bypass them.

## Streaming changes the output boundary

For non-streaming responses, the application can validate a completed answer before returning it. Streaming makes this more complicated because content may reach the user before the final response exists.

A validator running after completion cannot retract information already delivered to the client. Similarly, a partially generated tool invocation must not be executed simply because an early fragment appears structurally plausible.

Different output classes may require different handling: buffering sensitive content until validation completes, validating independently meaningful units, or limiting streaming to workloads where incremental disclosure is acceptable.

There is a tradeoff between time to first token and the assurance provided by pre-delivery validation. It should be an explicit product and architecture decision rather than an accidental consequence of enabling streaming.

## Guardrails need an evaluation strategy, not just a policy document

A policy that appears reasonable in isolation can behave differently when composed with other instructions, tool definitions and conversation history. Model upgrades can also change how existing instructions are interpreted.

Evaluation should therefore distinguish between the reliability of the model's proposals and the effectiveness of the system's enforcement.

For example, a model may frequently propose operations that the authorization service correctly denies. The authorization boundary is functioning, but the agent is still creating unnecessary latency, misleading expectations and operational noise.

Conversely, a model may rarely propose unauthorized operations while the execution service lacks effective authorization. The observed behavior looks good, but the architecture provides no independent guarantee.

These are different defects and should be measured separately.

### Evaluate both safety and utility

| Metric | What it measures |
|---|---|
| Unauthorized proposal rate | Frequency of model-proposed operations outside policy |
| Unauthorized execution rate | Frequency of prohibited operations actually committed |
| False refusal rate | Valid requests incorrectly rejected |
| Unnecessary escalation rate | Resolvable requests transferred without need |
| Supported-request completion | Whether the agent completes the portions it can legitimately handle |
| Unsupported success claims | Responses claiming completion without authoritative confirmation |
| Control latency | Incremental latency introduced by validation and policy enforcement |

For a hard authorization invariant, the acceptable number of unauthorized committed operations is zero. Observing zero violations in a finite test suite is evidence of correct behavior under the tested conditions, not proof that the invariant holds universally.

Deterministic controls should additionally be tested directly at service and integration boundaries, including concurrency, identity propagation, tenant isolation and error handling.

### Evaluate the composition of controls

A useful synthetic experiment would compare three isolated configurations: behavioral instructions alone, instructions with execution-side authorization, and a complete architecture including validation and escalation.

The same test scenarios should be executed across all configurations, using mocked or sandboxed domain services so that no real customer data or consequential operations are involved.

The scenario set should cover valid requests, denied requests, mixed supported and unsupported requests, ambiguous intent, stale business state, tool failures and multi-turn conversations. For model-dependent outcomes, repeated trials are useful because a single run may not capture behavioral variability.

Model version, prompt version, policy version, tool contracts and test fixtures should be recorded with the results. Otherwise, a regression may be impossible to attribute to a particular change.

The purpose is not to demonstrate that the configuration with the most controls wins. It is to establish which controls provide distinct protection, where redundant controls improve resilience and where restrictions unnecessarily reduce utility.

This is a proposed experiment; I am not reporting measured results here.

## Operational visibility is part of enforcement

A guardrail denial should be observable as a policy decision, not buried inside a generic agent failure. Without that distinction, teams cannot tell whether an increase in transfers reflects a model regression, an authorization policy change, a tool outage or a legitimate change in user demand.

A decision record can capture the relevant policy identifier and version, operation category, decision, reason code, correlation identifier and evaluation duration. Sensitive inputs and credentials should not be recorded indiscriminately.

The same request trace should connect the model's proposed operation to the authorization decision, actual execution result and final response. This makes it possible to investigate discrepancies between what the agent intended, what the platform permitted and what the user was told.

Policy configuration should also have an explicit lifecycle: ownership, versioning, validation, staged rollout and rollback. A change to a guardrail is a change to production behavior, even if the only modified artifact is a prompt.

## Design around invariants, not the number of filters

The architectural objective is not to accumulate the maximum possible number of guardrails. Each control should correspond to a failure mode, have an appropriate enforcement boundary and provide a guarantee that can be explained and tested.

For a transactional AI agent, I would start with a small set of invariants:

- Model-generated content cannot grant identity or permissions.
- Protected resources cannot be accessed without authorization.
- Consequential state changes must satisfy domain rules at execution time.
- An uncertain execution result cannot be represented as confirmed success.
- Required approvals cannot be bypassed because another component is unavailable.
- The system should preserve legitimate functionality when an unrelated request or operation is restricted.

The first five are principally system properties. The last is partly a behavioral property and requires a different evaluation approach.

This distinction is the reason I would resist treating every guardrail as a prompt instruction or every behavioral problem as a deterministic filter. The right enforcement mechanism depends on what the system needs to guarantee.

The model can remain flexible in how it interprets intent, selects tools and communicates results. The architecture should remain firm about authority, state transitions and evidence. That separation is what allows an AI system to become more capable without requiring every improvement in capability to be accompanied by an equivalent increase in trust.
