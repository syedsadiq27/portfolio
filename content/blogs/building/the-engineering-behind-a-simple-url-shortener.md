---
title: "The Engineering Behind a Simple URL Shortener"
summary: "Minimalist software architecture"
draft: true
noted: "2026-12-06" # when the idea came up in conversation
order: 132
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A URL shortener is one of the most common "build this" exercises in software. Take a long link, return a short one, redirect when someone visits it. You can write a working version in an afternoon.

I built one called [Snip](https://github.com/syedsadiq27/snip) with FastAPI and SQLite, and the afternoon version turned out to be the easy part. The interesting work is in the edges: what happens when two aliases collide, when a link expires, when two people click at the same moment, when someone submits something that isn't really a URL. This post walks through the design and the trade-offs it makes.

## The shape of the system

Snip has four endpoints:

- `POST /api/links` creates a short link.
- `GET /{alias}` redirects to the original URL.
- `GET /api/links/{alias}` returns stats for a link, including expired ones.
- `GET /health` reports that the service is up.

There's a small Vite/React frontend that talks to the API, with CORS allowed for the local development origin.

## The data model

Everything lives in one SQLite table:

```sql
links(
  id,
  alias        UNIQUE COLLATE NOCASE,
  original_url,
  created_at,
  expires_at,
  visit_count
)
```

with an index on `expires_at`.

Two details here do a lot of work. `UNIQUE` on the alias means the database, not the application, is the final authority on whether an alias is taken. And `COLLATE NOCASE` means `MyLink` and `mylink` are the same alias, which avoids links that look identical to people but resolve differently.

SQLite runs in WAL (write-ahead logging) mode, which lets reads continue while a write is in progress. For a service that is overwhelmingly reads (redirects) with occasional writes (new links and visit counts), that's a good fit.

## Generating aliases

When a user doesn't choose an alias, Snip generates one with Python's `secrets.token_urlsafe(6)`. That produces a short, URL-safe random string drawn from a cryptographically secure source, so aliases can't easily be guessed in sequence.

Random aliases can collide. Rather than check "does this exist?" and then insert, which leaves a window for another request to insert the same alias in between, Snip simply tries the insert. If the database raises an `IntegrityError` because the alias already exists, it generates a new one and tries again, up to `MAX_ALIAS_RETRIES = 5` times. If all five attempts collide, the request fails with a 500.

At this alias length and any realistic number of links, five consecutive collisions should be vanishingly rare. The retry limit exists so a pathological case fails clearly instead of looping forever.

## Custom aliases

Users can choose their own alias, which needs rules:

- 3 to 32 characters,
- only letters, digits, underscores and hyphens (`^[A-Za-z0-9_-]+$`),
- not one of the reserved words that would clash with the service's own routes: `api`, `health`, `docs`, `openapi.json`, `redoc`.

If a custom alias is already taken, the API returns **409 Conflict** rather than silently choosing another one. The user asked for a specific name; quietly giving them a different one would be surprising.

## Validating URLs

Not every string is a URL worth redirecting to. Snip accepts only `http` and `https` schemes, requires a network location (a host), and caps length at 2048 characters. Restricting the scheme matters: a shortener that will redirect to `javascript:` or arbitrary custom schemes is a tool for abuse.

## Expiration

Links can carry an `expires_at` time. Snip requires it to be **timezone-aware** and **in the future**. Timezone-naive timestamps are a classic source of bugs: "expires at 5pm" means different things on different servers. Requiring an explicit timezone removes the ambiguity at the point of creation.

An expired link behaves like a missing one: the redirect returns **404**. The stats endpoint, however, still returns information for expired links, because the owner may want to know how a link performed after it ended.

## Redirects and counting visits

A visit has to do two things: check that the link exists and hasn't expired, and increment its visit count. Done naively, as read the row, check expiry, write the new count, two simultaneous visits can both read the same count and both write count + 1, losing a visit.

Snip does both in a **single atomic `UPDATE`**: increment the visit count *where* the alias matches and the link hasn't expired. If the update affects a row, the link was valid and the visit is counted; if it affects none, the link is missing or expired and the response is 404. There's no window between check and write.

The redirect itself uses **307 Temporary Redirect**. A permanent redirect (301 or 308) invites browsers and intermediaries to cache it, which would mean later visits might skip the server entirely, uncounted and unaware of expiration. A temporary redirect keeps every visit flowing through the service.

## Tests

The test suite is organized around the behaviors above: alias generation and validation, concurrency, creation, expiration and redirects. The concurrency tests matter most to me, because race conditions are the bugs that don't show up when you click through the app by hand.

## What it doesn't do (yet)

To be clear about limits: Snip is a learning project, not a production service. It doesn't have user accounts, rate limiting, abuse detection or malicious-URL scanning, all of which a public shortener would need. SQLite is a deliberate choice for simplicity; at large scale, the single-writer model would eventually become a constraint.

<!-- AUTHOR: Confirm this list of missing features against the current repo before publishing. Add a short screen recording or screenshot of the frontend if you want. -->

## Back to the question

What does it take to build a "simple" URL shortener properly? Less code than you'd think, but more decisions: letting the database enforce uniqueness, retrying collisions instead of checking first, refusing ambiguous timestamps, combining the expiry check and visit count into one atomic statement, and choosing a redirect status that keeps every visit visible. What the project supports is that correctness lives in those small choices more than in the overall architecture.

What I haven't tested is how this design behaves under real load. The next experiment would be a load test with many concurrent redirects and creates, to see where SQLite's single-writer model starts to show, and whether batching visit counts would be worth the added complexity.
