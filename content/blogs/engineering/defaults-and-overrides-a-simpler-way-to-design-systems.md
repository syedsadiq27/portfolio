---
title: "Defaults and Overrides: A Simpler Way to Design Systems"
summary: "Replacing complex conditional configuration with clear defaults"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 5
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A routing discussion once left me with a question I keep coming back to. The design had a flag for every service: `route_orders_to_primary: true`, `route_payments_to_primary: true`, `route_inventory_to_primary: true`, and so on for about a dozen services. All but one were set to `true`. The one exception, `route_search_to_primary: false`, was the only line that carried any information.

Why did the normal path need a dozen explicit flags when the exception could simply be written down as an exception?

## The pattern

**Default plus override** says: here is what happens normally; here are the specific cases where something different happens.

```
default_route = "primary"
overrides = {
  "search": "replica",
}

def route(service):
    return overrides.get(service, default_route)
```

Compare that with the flag version:

```
route_orders_to_primary    = true
route_payments_to_primary  = true
route_inventory_to_primary = true
route_shipping_to_primary  = true
route_search_to_primary    = false
# ...seven more lines that say "true"
```

Both produce the same routing today. But they say different things. The first says "everything goes to primary, except search." The second says "here are twelve independent decisions," and a reader has to scan all twelve to find the one that differs.

## Why it's easier to reason about

**The exception is visible.** In the override form, the unusual case is the only thing written down. It's what a reviewer sees, what a new team member notices, and what gets questioned.

**New cases have a defined behavior.** Add a `notifications` service. In the override design, it goes to primary automatically. In the flag design, someone has to remember to add `route_notifications_to_primary`, and if they forget, what happens? Depending on how the code reads a missing flag, it might be `false`, an error, or a crash.

**Changing the norm is one line.** If the default ever changes, you change `default_route`, not twelve flags.

## Precedence must be explicit

Overrides introduce one thing you must get right: **precedence**. Once there's more than one layer, such as a global default, a per-environment default and a per-service override, the order in which they apply has to be documented and tested.

A small truth table for a fictional system with three layers (global default, environment default, service override), where the more specific layer wins:

```
global   env(eu)   override(search)   service    →  route
primary  —         —                  orders     →  primary
primary  replica   —                  orders     →  replica      (env beats global)
primary  —         replica            search     →  replica      (override beats global)
primary  primary   replica            search     →  replica      (override beats env)
primary  replica   primary            search     →  primary      (override beats env)
```

The last row is the one people get wrong: a service override that sets the *same* value as the global default but *differs* from the environment default. Tests should include it explicitly.

## Validation

Overrides should be validated:

- **Unknown keys are errors.** An override for `serach` (a typo) should fail loudly, not silently do nothing.
- **Values are constrained.** Only legitimate route names are allowed.
- **Overrides are explained.** A short comment or linked reason for each exception makes it possible to remove it later when it's no longer needed.

## When flags are genuinely necessary

The pattern isn't universal. Explicit per-item flags make sense when:

- **There is no meaningful default.** If services are split evenly and each choice is deliberate, forcing every item to be declared prevents accidental inheritance.
- **Safety requires explicit opt-in.** For something dangerous, such as granting access or enabling deletion, "off unless explicitly turned on" is right, and each enabling flag is a deliberate decision.
- **Audit requires it.** Some environments want every decision written down, even redundant ones.

The test isn't "fewer lines." It's whether the representation makes the *actual* structure of the decision, a norm with exceptions or a set of independent choices, visible.

## Back to the question

Why should the normal path need explicit flags? Usually, it shouldn't. A default with narrowly scoped overrides puts the information where it belongs, on the exceptions, and gives new cases a defined behavior. What the analysis supports is that this simplification is valuable only when precedence is documented, overrides are validated, and the tests prove the required behavior is preserved.

What I'm still unsure about is how deep override hierarchies should go. Two layers are easy to reason about; five are not. I suspect there's a practical limit beyond which overrides become their own maze, and I'd like to find where that limit tends to fall.
