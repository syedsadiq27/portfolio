---
title: "Building Vectenza"
summary: "The journey of creating an image vectorization platform"
draft: true
noted: "2026-12-03" # when the idea came up in conversation
order: 6
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

You have a logo as a PNG. It looks fine on a screen. Then you need it on a banner three metres wide, or you want to change one of its colors, or move one element slightly to the left. A raster image can't do any of that well. It's a grid of pixels, not a set of shapes. What you need is a vector version: an SVG where each shape is a path you can scale, recolor and edit.

Converting an image into a *usable, editable* vector asset is the problem behind Vectenza. It's my exploration of making vector graphics, and creative tools more generally, accessible to people who don't live inside professional design software.

This post documents the decisions behind the product as it evolves. I'll try to keep current features separate from the roadmap.

<!-- AUTHOR: Verify every product claim in this post against the live product before publishing. Mark anything not yet shipped as roadmap. -->

## More than conversion

The obvious framing is "image in, SVG out." But a conversion that produces an SVG nobody can work with isn't much better than the original image. Automatic tracing can produce thousands of tiny paths, overlapping fragments, or shapes split in ways that make no sense to a person trying to edit them.

So the product isn't just a conversion problem. It needs:

- conversion that produces **sensible shapes**, not just visually similar output,
- an **editing experience** where those shapes can be changed coherently,
- **transparent product rules** around processing, credits and re-processing, so users understand what they're paying for.

## SVG as the source of truth

One architectural decision shapes everything else: the SVG document is the **single source of truth** for a design.

The editor doesn't keep its own separate model of shapes that gets exported to SVG at the end. What the user edits *is* the SVG structure. Selection, transforms, undo and export all operate on the same underlying document.

Why this matters:

- **Export fidelity.** What you download is exactly what you were editing. There's no translation step that might drop or alter details.
- **Consistency.** Undo history, the rendered canvas and the exported file can't disagree, because they're views of one thing.
- **Simplicity.** One representation to reason about, test and debug.

The trade-off is that SVG is not always the most convenient structure for editing operations, which I'll write about separately.

## Editor operations

<!-- AUTHOR: List the editing operations Vectenza currently supports (e.g. select, move, recolor, delete, path edits), and separately the ones on the roadmap. Do not list unshipped operations as features. -->

The guiding principle for which operations to build is the same as for the product as a whole: start with what users actually need to do with a converted image, which is usually recoloring, removing a background element, adjusting a shape, before reaching for the full power of professional tools.

## Credits and re-processing

Processing an image costs real compute, so the product uses credits. That raised practical questions which came up in a discussion about a support agent for the product:

- If a conversion result isn't good enough, can the user re-process it, and does that cost another credit?
- What happens to credits if a processing job fails partway through?
- How does a user see what they've spent and what they have left?

These aren't glamorous engineering problems, but they determine whether users trust the product. A rule that's unclear will generate support tickets; a rule that feels unfair will generate churn. The design goal is that any user should be able to predict what an action will cost before they take it.

<!-- AUTHOR: Document the actual credit and reprocessing rules as they currently stand. Avoid publishing any customer data or support conversations. -->

## Before and after

<!-- AUTHOR: Add public screenshots and a before/after example: an original raster image and the resulting editable vector, ideally showing an edit (e.g. a recolor) applied. Use an image you have rights to. -->

## Current features versus roadmap

**Current:**

<!-- AUTHOR: Fill in with verified, shipped capabilities. -->

**Roadmap:**

<!-- AUTHOR: Fill in with planned work, clearly labelled as plans. -->

## Back to the question

How do you turn an image into a usable, editable vector asset? Not with conversion alone. It takes conversion that produces sensible shapes, an editor that works directly on the SVG as its source of truth, and product rules that users can understand and predict.

What I'm still uncertain about is the boundary between automatic and manual work. Better conversion means less editing, but no conversion will be perfect for every image. Finding where users are happiest, with how much automation and how much control, is the experiment I'm running as Vectenza evolves.
