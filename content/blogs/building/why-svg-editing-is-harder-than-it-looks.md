---
title: "Why SVG Editing Is Harder Than It Looks"
summary: "Paths, transformations and geometric operations"
draft: true
# noted: unverified — no conversation date found
order: 129
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

In any vector editor, you click a shape and drag it. It moves. It feels like the simplest interaction in the world.

Underneath, that drag touches coordinate systems, transform matrices, curve mathematics, hit testing, history management and export. An SVG document is both a visual artifact and structured geometry, and editing it means keeping both consistent. Working on Vectenza has given me a lot of respect for how much is hiding behind "just drag it."

## Coordinate spaces

An SVG has more than one coordinate system:

- The **viewport**: the pixels on screen.
- The **viewBox**: the document's internal coordinate system, scaled to fit the viewport.
- **Local coordinates** of each element, which can be shifted, rotated or scaled by transforms on the element or any of its parent groups.

When a user drags the mouse 50 pixels to the right, that's 50 *screen* pixels. To move a shape correctly, you have to convert that movement into the shape's *local* coordinate space, which may be scaled, rotated or nested several groups deep.

## Transforms

SVG elements can carry a `transform` attribute: translations, rotations, scales and skews, combined as a matrix. Groups can have transforms too, and they compose: a shape inside a rotated group inside a scaled group has an effective transform that is the product of all of them.

A small example of transformed geometry:

```svg
<g transform="rotate(30) scale(2)">
  <rect x="10" y="10" width="20" height="10"/>
</g>
```

The rectangle's attributes say it starts at (10, 10) and is 20×10. On screen, it's twice that size and tilted 30 degrees. If the user drags it "right," the editor must decide: update the rectangle's `x`, add a transform to the rectangle, or change the group's transform? Each choice produces different SVG, and different behavior for every future edit.

## Bézier paths

Most real shapes, especially from traced images, are paths made of Bézier curves: segments defined by endpoints and control points that shape the curve between them. Moving a whole path is relatively easy. Editing a path means manipulating individual anchor and control points while keeping curves smooth where they should be smooth, which requires understanding the path's command structure (`M`, `L`, `C`, `Q`, `Z` and their relative variants).

## Hit testing

When the user clicks, which shape did they click? For a rectangle, check the bounds. For a curved path with a transparent interior and a 1-pixel stroke, under three rotated groups, it's harder. Is a click inside the fill? Near enough to the stroke? On a control handle? Hit testing has to apply all the transforms in reverse and handle curve geometry, and it has to be fast enough to run on every mouse movement.

## Path operations

Users expect operations like union, subtract and intersect: combining or cutting shapes. These are genuinely hard computational geometry problems. Curves intersect at points that must be computed numerically, results can have holes, and floating-point precision causes tiny gaps and slivers. This is an area where reusing a mature library is usually wiser than writing your own.

## History

Undo seems simple: remember the previous state. But storing a full copy of the document on every mouse movement during a drag would be wasteful, and a single drag should be one undo step, not hundreds. History needs to group changes into meaningful actions and record them efficiently.

## Export fidelity

Finally, what the user downloads should look exactly like what they saw. That means the editor must not depend on rendering behavior that differs from how other programs, such as browsers or design tools, will display the exported file.

## Why one source of truth helps

In Vectenza, I want the representation and the editing experience to stay consistent: undo, path operations, rendering and export all respecting the same underlying SVG document, rather than separate copies of the design.

If the editor kept its own internal model and converted to SVG on export, every one of the problems above would be solved twice, once in the internal model and once in the conversion, with opportunities for them to disagree. With the SVG as the source of truth, the canvas is a rendering of the document, edits are changes to the document, and export is the document itself.

<!-- AUTHOR: Verify how the specific libraries Vectenza uses handle transforms, hit testing and path operations before describing them here. Add a small screen recording or before/after of a transformed shape being edited. -->

## Back to the question

Why is dragging an SVG shape harder than it looks? Because the drag passes through coordinate conversions, composed transforms, curve geometry, hit testing, history and export, all of which must agree. What the analysis supports is that keeping a single SVG source of truth removes a whole class of inconsistencies, though it doesn't make the underlying geometry any easier.

What I'm still unsure about is the "where should the edit go?" question: update coordinates, add a transform, or modify a parent group? Each choice is defensible, and each produces SVG that behaves differently in later edits and in other tools. I'd like to test which strategy produces files that users find easiest to work with over a series of edits.
