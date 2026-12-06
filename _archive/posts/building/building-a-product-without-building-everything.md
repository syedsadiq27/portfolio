---
title: "Building a Product Without Building Everything"
summary: "Leveraging existing libraries and infrastructure"
draft: true
# noted: unverified — no conversation date found
order: 131
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A vector editor needs rendering, geometry, path operations, file parsing, export, color handling and an undo system. You could write all of it yourself. Some people do, and some of what they build is remarkable. But for most products, writing a geometry engine from scratch is a way to spend a year solving a solved problem while the actual product waits.

I prefer to reuse mature components where their behavior matches the product's needs, and to concentrate custom engineering on the experience that makes the product different. The trade-off is real: dependencies bring constraints and integration costs of their own.

## Build versus buy

The question for any component: is this where the product is *different*, or is this infrastructure every similar product needs?

For an editor like Vectenza:

- **Differentiating:** the editing experience for non-designers, the conversion quality, the workflow from image to usable asset.
- **Infrastructure:** SVG parsing, rendering, Bézier math, boolean path operations, file export.

Custom engineering belongs in the first category. The second is usually better served by mature libraries that have already handled years of edge cases.

## Library boundaries

Using a library well means deciding where it ends and your product begins. A clear boundary, such as "our editor calls the geometry library through this narrow interface," means:

- you can swap the library later if needed,
- the library's quirks don't leak throughout your code,
- your tests can cover the boundary.

A blurry boundary, with library objects passed everywhere and its conventions baked into every component, makes the library impossible to replace and its bugs impossible to contain.

## Licensing

Before choosing a library, check its license against how you intend to distribute the product. Permissive licenses (MIT, BSD, Apache 2.0) are generally simple to use in commercial products. Copyleft licenses (GPL, AGPL) may impose obligations on how you distribute your own code. This is a decision to make deliberately at the start, not discover at launch.

## Integration cost

A library isn't free just because it's free to download. You pay to learn its model, adapt your data to its formats, work around its limitations, and debug the cases where its behavior doesn't match your assumptions. Sometimes integration costs more than expected, which is a reason to prototype before committing.

## Maintenance

Every dependency is a relationship. It will release updates, some with breaking changes. It may fix security issues you need. It may be abandoned. Before depending on something, I'd look at how actively it's maintained, how it handles breaking changes, and what would happen if it stopped being maintained tomorrow.

## Differentiation

The point of all this is to spend your limited time where it matters. If users choose your product because the editing experience is better, every hour spent reimplementing boolean path operations is an hour not spent on that experience.

## Comparing alternatives with a proof of concept

When choosing between libraries, or between a library and building your own, a small proof of concept answers more than reading documentation. For a geometry library, a useful test might be:

1. Load a representative complex SVG, such as a traced image with many paths.
2. Perform the operations the product needs: transform, union, subtract.
3. Check correctness visually and by comparing output geometry.
4. Measure performance on a realistic file size.
5. Note how much glue code was needed.

<!-- AUTHOR: Document an actual library decision for Vectenza here if you can confirm it: which libraries were considered, what the proof of concept showed, and why you chose what you did. Verify licenses. -->

## Back to the question

Do you need to build everything to build a product? No. Mature components can handle infrastructure that every similar product needs, freeing custom engineering for the experience that differentiates. What the reasoning supports is choosing deliberately, with clear library boundaries, licenses checked up front, and integration and maintenance costs counted honestly.

What I'm unsure about is when a dependency's limitations start to shape the product more than the product's needs do. At some point, working around a library becomes more expensive than replacing it. Recognizing that point early, before the workarounds multiply, is the judgment I'd most like to improve.
