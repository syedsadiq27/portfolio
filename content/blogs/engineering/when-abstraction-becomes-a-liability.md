---
title: "When Abstraction Becomes a Liability"
summary: "The hidden cost of premature generalization"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 127
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

An abstraction promises: "You don't need to know what's underneath." Sometimes that promise is a gift. Sometimes it's a lie, and the cost of the lie arrives at the worst possible time.

A discussion about routing defaults made me question whether some additional layers in a design were clarifying behavior or hiding it. The rule I've arrived at is simple: **an abstraction that requires more knowledge to use than the underlying operation should be removed.** Useful abstractions preserve meaning and isolate change. Harmful ones just move complexity out of sight.

## An abstraction that hides something users need

Consider a unified interface for language-model providers:

```
response = llm.complete(prompt, max_tokens=500)
```

It looks clean. But providers differ in ways that matter:

- **Structured output.** Some providers can guarantee output matches a JSON schema; others can only be asked nicely. The abstraction's `complete()` can't tell you which guarantee you're getting.
- **Prompt caching.** Some providers discount repeated prompt prefixes, but only if you structure requests in a specific way. An abstraction that normalizes request structure can silently disable caching, and your costs change with no code change you can see.

The user of `llm.complete()` *needs* to know these things, to decide whether to validate output and to understand their bill. The abstraction hides exactly the differences that matter.

## Leaky interfaces

Joel Spolsky called this the law of leaky abstractions: non-trivial abstractions eventually leak, forcing users to understand what's underneath. The danger isn't that abstractions leak; it's that they leak *unexpectedly*. A user who trusts the abstraction discovers the underlying behavior during an incident, not during design.

## Premature generalization

Many harmful abstractions start as an attempt to handle cases that don't exist yet. One provider, but an interface designed for ten. One storage backend, wrapped in a plugin system. The abstraction is shaped by guesses about future implementations, and when the real second implementation arrives, it often doesn't fit the guess.

A useful rule of thumb: wait until you have two or three real cases before abstracting. The abstraction will be shaped by reality rather than speculation.

## Escape hatches

Every abstraction over things that genuinely differ needs a way to reach underneath: a provider-specific options field, a way to get the raw response, a documented "if you need X, do this instead." Without escape hatches, users either fork the abstraction or abandon it. With them, the abstraction can stay simple for the common case without blocking the uncommon one.

## The cost of compatibility

Once an abstraction has users, changing it is expensive. Every method, parameter and behavior becomes something someone depends on. An abstraction that seemed cheap to build can become a long-term maintenance commitment, especially if it was designed for cases that never materialized.

## A deliberately narrow interface

Instead of pretending providers are identical, here's a narrower design:

```
response = llm.complete(
    prompt,
    max_tokens=500,
    require=["structured_output"],   # fail if the chosen model can't guarantee it
    provider_options={"cache": ...}, # escape hatch, passed through as-is
)

response.text
response.usage          # including cached vs uncached tokens, if reported
response.capabilities   # what was actually guaranteed for this call
response.raw            # the provider's original response
```

What makes it narrower, and more honest:

- It **declares requirements** rather than assuming them. If a request needs a guarantee the provider can't give, it fails clearly.
- It **reports what actually happened**: whether caching applied, what was guaranteed.
- It **passes through** provider-specific options rather than trying to normalize them.
- It **exposes the raw response** for anything the abstraction doesn't cover.

It abstracts what's genuinely common, sending a prompt and getting text back, and refuses to abstract what isn't.

## Back to the question

When does abstraction become a liability? When it hides differences its users need, requires more knowledge than the thing it wraps, or was generalized before real cases existed. What the provider example supports is that the best abstractions are narrow and honest: they cover the truly common path, declare their limits, and provide escape hatches.

What I'm still uncertain about is how to evolve an abstraction that's already too broad. Narrowing it breaks users who depend on the hidden behavior, even when that behavior is accidental. Finding safe migration paths for over-general abstractions is the problem I'd like to explore next.
