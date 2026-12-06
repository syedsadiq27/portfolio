---
title: "Observability for Non-Deterministic Systems"
summary: "Monitoring systems that don't always produce identical results"
draft: true
noted: "2026-12-04" # when the idea came up in conversation
order: 117
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

Send the same question to an AI system twice: "Summarize this support ticket." You get two different summaries. One leads with the customer's frustration; the other leads with the technical problem. Both are accurate. Both are useful.

Traditional monitoring has no vocabulary for this. In a deterministic service, the same input producing different output is a bug. In an AI system it's normal, and sometimes it's even fine. But it means the tools we rely on to understand production behavior need rethinking. Aggregate latency and availability can look perfectly healthy while the system quietly does the wrong thing.

## What to capture

**Connected traces.** A single request may pass through orchestration, retrieval, one or more model calls and several tools. Each should be a span in one trace, so you can see the full path a request took. Because AI requests can take different paths for similar inputs, with one tool call this time and three the next, the trace is often the only way to know what actually happened.

**Versions of everything.** Every model call should record the model identifier, the prompt or template version, and the tool versions involved. When behavior changes, the first question is "what changed?", and without versions you can't answer it.

**Tool outcomes.** Not just "the tool returned 200," but what it returned in structured terms: number of results, error type, whether the result was empty. "The search found nothing" is a key fact for explaining a bad answer.

**Evaluation signals.** Attach quality signals to traces where possible: did the output pass schema validation? Did a policy check flag it? Did the user retry, rephrase or escalate? Did an online grader score it? These connect infrastructure behavior to outcomes.

**Privacy-safe logging.** Full prompts and outputs are the most useful debugging data and the most sensitive. Decide deliberately what to store: redact or hash sensitive fields, sample full content rather than keeping everything, apply retention limits, and restrict access. The goal is to explain behavior without collecting data you don't need.

## Distributions, not equality

Because outputs vary, monitoring has to shift from "did the output match?" to "how is the distribution of outcomes behaving?"

- **Textual equality is not quality.** Two different summaries can both be right. Two identical ones can both be wrong. Comparing strings tells you about variance, not correctness.
- **Track rates and shapes.** What share of requests used each tool? What share hit the fallback? How is output length distributed? What's the validation failure rate? A shift in any of these is worth investigating, even if latency and errors look fine.

## A synthetic trace

An illustrative trace for a single request, invented for explanation:

```
trace 7f3a…  "summarize ticket"           2,140 ms   outcome: escalated
  orchestrator  prompt=summary@v14        
  retrieval     docs=0  (index: tickets)    180 ms   ← empty result
  model call    model=M-large  in=1.2k out=310   1,650 ms
  validator     schema=ok  policy=flag:"unsupported claim"
  escalation    reason=policy_flag
```

Infrastructure-wise, this request is healthy: no errors, normal latency. Outcome-wise, it failed. Reading the trace explains why: retrieval returned nothing, the model summarized without evidence, and the policy check caught an unsupported claim.

## A dashboard sketch with failure categories

Rather than one "error rate," I'd group outcomes into categories that point toward causes:

- **Infrastructure failure:** timeouts, provider errors, tool errors.
- **Empty or missing context:** retrieval returned nothing, or a tool returned no data.
- **Validation failure:** schema errors, policy flags.
- **User-signalled failure:** retries, rephrasings, thumbs-down, escalation requests.
- **Success:** passed checks, with no negative user signal.

Plotted over time and broken down by model and prompt version, this tells you not just *that* quality dropped, but roughly *where*.

<!-- AUTHOR: Optionally add a mock dashboard image built from synthetic data. -->

## Back to the question

How do you monitor a system that doesn't produce identical results? By tracing the full path of each request, recording versions, capturing tool outcomes and quality signals, logging privately, and watching distributions of outcomes rather than comparing outputs for equality. What the synthetic trace shows is that a request can be infrastructurally healthy and functionally failed, and only outcome-aware observability can tell the difference.

What's still open for me is root-causing slow drifts: a quality decline of a few percent over weeks, with no single change to blame. Distribution monitoring can detect it; I don't yet have a good method for explaining it.
