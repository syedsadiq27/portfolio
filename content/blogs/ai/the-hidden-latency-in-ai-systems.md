---
title: "The Hidden Latency in AI Systems"
summary: "Why optimizing individual components doesn't always improve end-to-end performance"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 4
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Here's a puzzle I ran into while comparing execution times. One version of an agent ran noticeably faster than another. Yet the end-to-end time a user experienced barely changed. How can a faster component not produce a faster system?

The answer is that the component wasn't where the time was going. And in AI systems, the time is often going somewhere you aren't looking.

## Where request time actually goes

A single AI request is a chain of stages, and the model call is just one of them. Roughly:

- **Queueing.** Waiting for a worker, a connection, or a rate-limit window before anything happens.
- **Routing and orchestration.** Choosing a model, building the prompt, loading context, retrieving documents.
- **Model inference.** Time to first token, then generation time, which scales with output length.
- **Tool calls.** Every external API, database query or search the agent makes, each with its own latency and its own failures.
- **Network.** Round trips between services, regions and providers.
- **Streaming and post-processing.** Validating output, formatting, writing to storage.

An agent that makes three tool calls and two model calls has at least five places to wait, plus everything in between.

## The critical path

When some of these stages run in parallel, the end-to-end time isn't the sum of all stages. It's the length of the longest dependent chain: the **critical path**.

Suppose an agent fetches a customer record (400 ms) and their order history (1,200 ms) in parallel, then calls the model (900 ms). End-to-end time is about 1,200 + 900 = 2,100 ms. If you make the customer-record fetch twice as fast, nothing changes. It wasn't on the critical path. If you make the order-history fetch twice as fast, you save 600 ms.

Optimizing the most visible component, often the model, can be wasted effort if the critical path runs through something else.

## The rate-limited dependency

A particularly sneaky version of this: one dependency is rate-limited. Requests queue up behind it. Any improvement upstream just means requests arrive at the bottleneck sooner and wait longer. The system's throughput, and therefore its latency under load, is set by the slowest gate, not by the average speed of its components.

This is how "the agent got faster" and "users saw no improvement" can both be true.

## Reading a trace waterfall

The tool that makes this visible is a distributed trace, drawn as a waterfall: each span is a horizontal bar positioned by its start time and sized by its duration. An illustrative trace, not from any real system:

```
request                |==========================================| 3,400 ms
  queue wait           |====|                                       500 ms
  build context             |==|                                    250 ms
  tool: get_customer           |===|                                400 ms
  tool: get_orders             |===========|                      1,200 ms
  model call #1                            |======|                 900 ms
  tool: check_policy                              |==|              250 ms
  model call #2 (stream)                             |=====|        700 ms
```

Reading it, the long bars on the *sequential* path are the queue wait, `get_orders`, and the two model calls. `get_customer` overlaps with `get_orders` and contributes nothing to the total. That's where effort would be wasted.

<!-- AUTHOR: Replace with a trace waterfall from a synthetic setup you control. Do not publish internal traces. -->

## Measure distributions, not averages

Latency should be reported as percentiles: p50 (the typical request) and p90 or p99 (the slow ones users remember). A change can improve p50 while making p90 worse, for example by adding a retry that helps usually and hurts badly when it fires.

The honest way to evaluate a latency change is to measure end-to-end p50 and p90, before and after, on comparable workloads. Not the component time, and not the average.

<!-- AUTHOR: Add a before/after measurement of one change (p50/p90 end-to-end) from your own experiment. Include request count and how the workload was held constant. -->

## Back to the question

Why might faster execution fail to improve user-visible latency? Because the execution wasn't on the critical path, or because a bottleneck downstream absorbed the gain. What the reasoning supports is a simple rule: trace first, optimize second, and judge the result end-to-end.

What I'm still uncertain about is how to attribute latency in agents whose path changes from request to request. If one request makes two tool calls and the next makes five, the critical path is different each time. Aggregating traces across non-deterministic paths, and finding the bottleneck that matters *on average*, is the next thing I want to experiment with.
