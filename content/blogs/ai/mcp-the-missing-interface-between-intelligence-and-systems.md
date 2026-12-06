---
title: "MCP: The Missing Interface Between Intelligence and Systems"
summary: "Designing discoverable domain capabilities, trust boundaries and reliable execution through the Model Context Protocol."
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 111
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

An AI agent does not become useful merely because it can reason. It becomes useful when that reasoning can be grounded in the state of an external system and translated into an operation that the system understands.

Consider an assistant answering a question about a customer's subscription. It needs to know the current subscription, whether a change is pending, when that change takes effect, and whether the customer is eligible for another change. None of these facts can be inferred reliably from the model's training data. They belong to an operational system whose state changes independently of the model.

The interesting engineering problem is not how to teach a model to make an HTTP request. It is how to expose the capabilities of a system in a way that multiple intelligent applications can discover, understand and use without each application becoming an expert in the underlying implementation.

The Model Context Protocol (MCP) provides a standard boundary for that interaction. But the protocol is only the beginning. The more consequential decisions concern what crosses that boundary, who owns its meaning, and what authority an agent has when it invokes a capability.

My position is that MCP is most valuable when it exposes stable domain capabilities rather than merely making existing APIs available to a language model.

## The integration problem is larger than the transport

Suppose an organization has five agent applications and twenty backend systems. Each application needs some combination of those systems. Without a shared integration boundary, every application may implement its own authentication, endpoint mapping, schema translation, error handling and tool definitions.

In the worst case, this creates approximately N × M integration relationships. The number of actual relationships depends on which applications consume which systems, but the ownership problem remains: every consumer can interpret the same backend differently.

MCP can move the protocol-level integration cost toward N + M. Each application implements a compatible client, while each system exposes a compatible server. That does not mean the complete integration cost becomes linear. Every consumer still needs to decide which tools it can use, how their results enter its reasoning loop, and whether its model can use them correctly.

| Concern | What a shared protocol can reduce | What still needs engineering |
|---|---|---|
| Connectivity | Custom client and server message formats | Deployment, network access and availability |
| Discovery | Handwritten capability catalogs | Tool selection and relevance |
| Schemas | Bespoke descriptions of callable operations | Domain semantics and compatibility |
| Authorization | Common mechanisms for protected HTTP servers | Business permissions and delegation |
| Execution | Inconsistent invocation envelopes | Transactions, idempotency and recovery |
| Evaluation | Repeatable invocation boundaries | Correctness of actions and answers |

The distinction matters because otherwise MCP adoption becomes a migration of connectors rather than an improvement in architecture. Moving an inconsistent integration behind a standardized endpoint does not make its semantics consistent.

## Where MCP sits in an agent architecture

MCP defines a host-client-server architecture. The host is the application responsible for the interaction with the user and the model. Its MCP clients communicate with servers. A server exposes capabilities backed by external systems or local functionality.

```text
 User
   |
   v
 Agent host
   |-- Conversation state and orchestration
   |-- Model invocation / LLM gateway
   |-- Tool selection and execution policy
   |-- MCP client A ----------------> Subscription MCP server
   |                                    |-- Domain services
   |                                    `-- Operational data
   `-- MCP client B ----------------> Knowledge MCP server
                                        `-- Search infrastructure
```

The model is not necessarily the MCP client. In a common architecture, the host discovers tools, converts their descriptions into the model provider's tool format, interprets a model-generated tool request and invokes the appropriate server. The host then decides how to return the result to the model.

This distinction establishes two separate abstraction boundaries. An LLM gateway can normalize how applications access models. MCP can normalize how applications access external capabilities. Neither boundary needs to absorb the responsibilities of the other.

The host remains responsible for orchestration. The domain service remains responsible for the operation it exposes. The model proposes what to do with the information available to it.

The protocol uses JSON-RPC messages and supports local process communication through stdio as well as remote communication through Streamable HTTP. Exact lifecycle, transport and optional feature behavior depends on the protocol revision and SDK support. I use the July 28, 2026 revision as the reference for version-specific discussion below; deployments using earlier revisions need different lifecycle handling.

## Tools, resources and prompts are different contracts

MCP provides several ways to expose capabilities. Tools represent callable operations. Resources expose contextual data identified through resource references. Prompts offer reusable interaction templates. These primitives serve different purposes and should not be treated as interchangeable ways to return JSON.

A subscription lookup that requires a customer-specific query is a natural tool. A stable product reference document may be a natural resource. A reusable template for reviewing a subscription change could be a prompt. The host determines how these primitives are surfaced and used.

Tool discovery is not equivalent to giving the model unrestricted access to every available operation. The discovered catalog describes what a server offers; the effective catalog describes what this application and user may use in this particular context.

That distinction also makes it possible to maintain a stable server interface while different hosts expose different subsets of its capabilities.

## Expose domain capabilities, not database access

The easiest MCP server to build is a wrapper around an existing API. The harder question is whether the API is the right contract for an intelligent consumer.

Consider these two possible interfaces for a subscription system:

```text
Implementation-oriented tools:
  retrieve_subscription_record(id)
  list_subscription_transactions(id)
  retrieve_scheduled_change(id)
  retrieve_plan_configuration(plan_id)

Domain-oriented tools:
  get_subscription_state(id)
  get_subscription_history(id, date_range)
  get_available_plan_changes(id)
```

The first interface gives the agent more flexibility. It also transfers domain interpretation into every consuming application. To answer a seemingly simple question, the model may need to call multiple tools, resolve conflicting records and infer which transaction determines the effective state.

The second interface can centralize that interpretation in a domain service. The agent receives a meaningful representation instead of a collection of implementation artifacts.

This is not an argument for hiding all raw information. Detailed history is useful for explanations and investigation. But a current-state question should not require every agent to independently reconstruct a state machine.

A practical boundary is to expose current state and historical evidence separately, while ensuring that both derive from explicitly defined domain rules.

### The source of truth must be part of the contract

Imagine a record showing that a subscription is active while a scheduled termination is also present. Both facts can be correct. The answer depends on the time at which the question is asked and the effective date of the termination.

An illustrative domain result might look like this:

```json
{
  "subscriptionId": "sub_example",
  "asOf": "2026-12-03T12:00:00Z",
  "currentState": "ACTIVE",
  "currentPeriodEnd": "2026-12-31T23:59:59Z",
  "scheduledChange": {
    "type": "TERMINATION",
    "effectiveAt": "2027-01-01T00:00:00Z"
  },
  "stateBasis": "EFFECTIVE_TRANSACTION_HISTORY",
  "dataStatus": "COMPLETE"
}
```

The agent should explain that the subscription is currently active and scheduled to terminate later. It should not have to decide whether a scheduled event overrides current state.

The important fields here are not just the status and dates. `asOf` makes the temporal basis explicit. `stateBasis` communicates the derivation rule. `dataStatus` distinguishes complete information from missing evidence. These are domain-level fields, not mandatory MCP fields.

When information is missing, the contract should preserve uncertainty. An unavailable scheduled-change record must not automatically become a claim that no change exists. Treating unknown as false creates a correctness problem that neither the protocol nor a better model can reliably repair.

## Tool schemas are interfaces for reasoning

A conventional API has a developer who reads documentation and writes an integration. A model-facing tool has a second audience: the model must infer when the operation is appropriate from its description and surrounding context.

That makes the name, description, input schema and result semantics part of the behavioral contract.

A tool named `get_details` is syntactically valid but semantically weak. A tool named `get_subscription_state` with a description that distinguishes current effective state from scheduled changes establishes a clearer decision boundary.

The schema should encode constraints the caller can understand, while the implementation independently validates those constraints. For example, a date range should have well-defined inclusivity, a currency amount should specify its units, and a status should use a documented vocabulary.

Structured tool output, where supported by the negotiated protocol and client, is preferable for facts that downstream code must interpret. Human-readable explanations can coexist with structured output, but they should not be the sole representation of critical state.

There is also a cost to excessively broad schemas. Hundreds of optional fields and vaguely related operations increase ambiguity and consume context. Conversely, splitting every small field into an individual tool increases round trips and makes agents reconstruct business logic.

The design question is therefore not how many tools a system can expose. It is what unit of domain work should be independently discoverable and callable.

## Discovery is not orchestration

An MCP server can advertise that it supports a lookup, a search or an update. The protocol does not determine the sequence in which those operations should be used to fulfill a user's request.

Consider a request to change a subscription. The workflow might involve discovering the current state, checking eligibility, obtaining confirmation and executing the change. Some of those steps are conversational. Others are mandatory business invariants.

If eligibility is a prerequisite for changing a subscription, the final domain operation must enforce it even if the host has already performed an eligibility lookup. The state could have changed between the two calls. A separate read is useful for explanation, but it is not a substitute for enforcement at execution time.

The host can orchestrate the interaction. The server must preserve the correctness of its operations regardless of whether the host follows the expected sequence.

This is where MCP and agent workflows complement each other. MCP supplies callable boundaries; the orchestration layer supplies sequencing and user interaction; the domain layer supplies enforceable invariants.

## Identity, delegation and the trust boundary

A server being discoverable does not establish that it is trustworthy. A tool being advertised does not establish that a user may invoke it. An argument supplied by a model does not establish the identity of the caller.

For protected remote HTTP servers, MCP defines authorization mechanisms based on OAuth. The server must validate the applicable access token and its intended audience, scope and other required properties. The domain operation must then enforce any finer-grained permission, such as access to a particular record.

```text
 User identity
      |
      v
 Host -- authorized MCP request --> MCP server
                                      |
                                      | validate credentials
                                      | resolve effective principal
                                      | enforce domain permission
                                      v
                                  Domain operation
```

A useful architectural invariant is that the effective principal comes from trusted authentication and delegation context, not from a model-generated `userId` argument.

A server may need to call downstream services on behalf of a user. That requires a deliberately designed delegation mechanism. Forwarding an incoming token to an unrelated service is not a general-purpose delegation strategy; downstream audiences and permissions must be respected.

Local servers have different risks. A stdio server is a process running with operating-system privileges. The fact that it communicates over MCP does not sandbox its filesystem access or isolate its secrets. Installing such a server is a software supply-chain decision.

The host must also treat tool descriptions, resources and returned content as data from a particular trust boundary. A server's response may contain misleading claims or instructions unrelated to the task. The application's authority model should not change merely because a returned string asks it to.

## Execution semantics: a successful message is not a successful operation

A tool invocation can fail at several layers:

- The transport may fail before the server receives the request.
- The protocol may reject an invalid invocation.
- The server may receive the invocation but reject the domain operation.
- A dependency may fail while processing the request.
- The operation may complete, but its response may be lost.

These cases require different handling. Collapsing them into `TOOL_FAILED` makes recovery ambiguous. MCP provides ways to represent protocol errors and tool execution errors, but the business meaning of a result still belongs to the application contract.

For read-only operations, retrying a transient failure is often reasonable within a time budget. For state-changing operations, a timeout can mean the outcome is unknown rather than that the operation did not happen.

A robust mutation contract should define whether the operation is idempotent, how repeated requests are recognized, and how the caller can determine an uncertain outcome. An illustrative result vocabulary might include `COMPLETED`, `REJECTED`, `CONFLICT` and `OUTCOME_UNKNOWN`, with a durable operation reference where appropriate.

The protocol request identifier correlates messages; it is not automatically a durable business idempotency key. That distinction matters when the network fails after a transaction has committed.

Cancellation also deserves careful treatment. Cancelling a request or abandoning a conversation does not necessarily reverse a committed business operation. The underlying service must define what can actually be cancelled and what requires a separate compensating operation.

## Protocol lifecycle and deployment topology

The July 2026 MCP revision introduced a stateless protocol core and explicit mechanisms for interactions that need multiple exchanges. Earlier revisions used an initialization handshake and could maintain transport-level sessions. SDKs and existing clients may support different revisions, so interoperability is a deployment concern rather than an assumption.

Stateless protocol communication is useful for horizontally scaled services, but it does not make business workflows stateless. A pending approval or a long-running operation still needs durable ownership and expiration semantics. Explicit server-issued references can represent that state without tying correctness to a particular server process.

I would separate three kinds of state:

| State | Appropriate owner |
|---|---|
| Conversation history and reasoning context | Agent host |
| Protocol and interaction metadata | MCP client/server implementation |
| Business operation and workflow state | Domain service or durable workflow store |

This separation allows an agent application to reconnect or a server instance to restart without silently losing the authoritative state of a business operation.

The 2026 revision also introduced HTTP routing metadata and cache hints for relevant discovery and resource responses. These improve infrastructure integration, but caching still needs to respect the applicable scope, authorization and expiry rules. A cached tool catalog is not a substitute for validating permission when a tool executes.

## The catalog becomes an operational system

Once an organization has dozens of servers and hundreds of capabilities, discovery itself becomes an architectural problem.

Putting every tool definition into every model request is rarely a sensible default. Tool schemas consume tokens, similar names compete for selection, and irrelevant capabilities increase the reasoning burden. A smaller task-specific catalog can improve efficiency and make the agent's choices easier to evaluate.

A possible enterprise arrangement is:

```text
                         Control plane
               +-------------------------------+
               | Approved server registry      |
               | Capability ownership          |
               | Schema and version metadata   |
               | Host / tenant access policy   |
               +---------------+---------------+
                               |
                               v
 Host --> Effective tool catalog --> MCP clients --> Domain servers
```

This registry is an architectural option, not a requirement of MCP. For a small application with two known servers, static configuration may be entirely sufficient. A centralized registry becomes attractive when independently owned applications need consistent governance and discovery.

Tool selection should not weaken the server's own authorization. Even a correctly filtered catalog is only a presentation of available capabilities, not proof that a specific execution is permitted.

Compatibility must include semantics as well as syntax. Adding an optional field may be compatible for a parser but still change model behavior. Renaming a tool or modifying its description can affect selection. Changing a status definition without changing its type can invalidate an entire evaluation suite.

I would version these contracts, identify their owners and treat description changes as behavior changes that deserve regression testing.

## Latency is a property of the complete reasoning loop

A fast MCP server does not guarantee a fast agent. A single answer might involve discovery, model inference, several dependent tool calls, result processing and a final inference pass.

For a simple sequential execution, a useful approximation is:

```text
T_total = T_admission + T_discovery
        + sum(T_model_turn + T_tool_critical_path + T_orchestration)
        + T_delivery
```

Parallel independent tool calls contribute their critical-path latency rather than the sum of all durations. Cache hits can reduce discovery overhead. But neither optimization repairs a workflow that unnecessarily requires the model to make repeated decisions about domain facts.

This is another reason to prefer meaningful domain operations over thin endpoint wrappers. A well-designed current-state tool can reduce not only backend calls but also model turns, context size and opportunities for inconsistent interpretation. That benefit is workload-dependent and should be measured rather than assumed.

Tracing should connect the user's request, model turns, tool invocations and downstream dependencies. I would record tool identity, contract version, execution duration, outcome class, retry count and result size, with appropriate restrictions on sensitive payloads. The objective is to know whether a slow or incorrect answer originated in the model, the orchestration layer, the MCP boundary or the underlying system.

## Evaluation across the boundary

Testing an MCP server only as a JSON-RPC endpoint is not enough. Protocol conformance tells us whether messages are exchanged correctly. It does not tell us whether the model selects the right tool or whether the answer reflects the domain result.

I would organize evaluation into four independently diagnosable layers:

| Layer | Example test |
|---|---|
| Protocol | Supported revision, schema handling, discovery and errors |
| Domain | Effective dates, contradictory records, missing data, authorization |
| Agent | Correct tool selection, valid arguments, appropriate clarification |
| End-to-end | Grounded answer, correct operation outcome, latency and recovery |

For the subscription example, useful cases include a currently active subscription with a future termination, a missing transaction history, a change that becomes effective during the request, and a request for a record outside the caller's permissions.

The same domain cases should be run directly against the tool and through multiple model configurations. If the direct tool result is wrong, changing the model is unlikely to address the root cause. If the tool result is correct but the final answer misrepresents it, the issue belongs elsewhere in the reasoning pipeline.

I would track tool-selection precision, argument validity, domain result correctness, answer grounding, authorization enforcement and latency separately. A single end-to-end pass rate is useful for monitoring but insufficient for diagnosis.

These are proposed evaluation cases and measures, not reported benchmark results.

## When I would not introduce MCP

If one deterministic service calls another well-defined service and neither needs runtime capability discovery, an ordinary API or typed SDK may be simpler. MCP introduces another contract to maintain, another execution boundary to observe and potentially another network hop.

Likewise, an agent that needs exactly one fixed operation might not need a separate MCP server. The host can invoke an existing service directly if the integration is appropriately secured and maintained.

MCP becomes compelling when a capability has multiple intelligent consumers, when the set of available capabilities evolves independently of the host, or when interoperability is itself a product requirement. The decision should follow from the ownership and integration problem, not from a desire to put every service behind the newest protocol.

## The durable abstraction is the domain capability

Models will change. Agent frameworks will change. Transport and protocol revisions will evolve. The business meaning of a subscription state, a document lookup or an approved transaction should not change merely because the consumer uses a different model.

That is the architectural opportunity I see in MCP: a standard way to connect intelligent applications to capabilities whose ownership and semantics remain independent of those applications.

The protocol reduces integration friction. A well-designed domain contract reduces reasoning friction. Authorization and execution invariants preserve the integrity of the underlying system. Evaluation tells us whether the combination actually works.

The meaningful test of an MCP architecture is not how many tools an agent can discover. It is whether a new agent can consume an existing capability without having to rediscover the business rules that make that capability correct.

## References

- [Model Context Protocol — official documentation and specification](https://modelcontextprotocol.io/)
- [The July 28, 2026 MCP specification release](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Official Go SDK — protocol features and implementation](https://go.sdk.modelcontextprotocol.io/protocol/)
- [Official Java SDK — protocol generation compatibility](https://java.sdk.modelcontextprotocol.io/)
- [Official Python SDK — authorization](https://py.sdk.modelcontextprotocol.io/run/authorization/)
- [Official TypeScript SDK — client integration (v1)](https://ts.sdk.modelcontextprotocol.io/client)

The subscription domain, schemas, diagrams and evaluation cases in this article are illustrative architectural examples, not descriptions of proprietary systems or measured production results.
