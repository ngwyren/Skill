---
name: nested-radius
description: Make nested rounded corners fit, so an inner element (button, image, input, inner card) sits concentric with its rounded container. Use when writing or reviewing UI with a rounded element inside a rounded container, when choosing border-radius for cards, panels, modals, chips or app icons, or when someone says nested corners "look off".
---

# Nested radius

A rounded element inside a rounded container looks wrong when both use the same radius: the inner corner bulges toward the outer one and the gap at the corner is wider than the gap along the edges. Fix it so the two curves share a centre.

## 1. Concentric base

```
inner radius = outer radius − gap
```

`gap` is the distance between the two edges at the corner: the container's padding, plus its border width when the border sits inside the rounded box.

Example: card radius 24px, padding 8px → button radius 16px.

Read it the other way when choosing values: pick the inner radius first, then grow the outer radius as padding (or border) grows. Keeping the outer radius fixed while adding padding is what pushes the inner radius toward zero. (Ariakit states the same rule for tabs: "the radius of a tab is the outer radius less the padding and the edge".)

## 2. Clamp at the floor

When the gap is close to or larger than the outer radius, the formula gives 0 or a negative number and the inner element turns square, which clashes with a rounded container. Keep a floor:

```
inner radius = max(outer radius − gap, floor)
```

Use the design system's smallest radius token as the floor (often 4–8px). Once the gap is that large the corners are far apart, so exact concentricity no longer reads.

## 3. Check by eye, then adjust

The formula is the starting point, not the end. Look at the result at real size:

- Gap much smaller than the radius: the formula holds; leave it.
- Gap roughly half the outer radius or more: the inner corner can look too tight. Nudge it up toward the floor rule rather than following the formula to near-zero.
- Smoothed corners (squircles, `corner-shape: squircle`, iOS continuous corners, Figma corner smoothing): the curve is not a circular arc, so subtraction is only approximate. Match smoothing on both elements and check visually.

## Implementation

Derive the inner radius from the outer one instead of hardcoding both, so they stay in step when either changes.

CSS:

```css
.card {
  --radius: 24px;
  --pad: 8px;
  border-radius: var(--radius);
  padding: var(--pad);
}
.card > * {
  border-radius: max(var(--radius) - var(--pad), 4px);
}
```

Tailwind: define paired radius tokens in the theme (`card` and `card-inner`, the second derived from the first minus the padding), or use an arbitrary value with `calc()` over the same CSS variables. Check which syntax the project's Tailwind version uses for theme values.

Several levels of nesting: apply the rule at each level, each time from the immediate parent's radius and gap.

## Limits

- A device's own screen corners vary by model and are not exposed to web pages, so a full-bleed sheet cannot match them exactly. Pick a radius that reads well on common devices.
- Clipped children (`overflow: hidden` on the container) inherit the container's outer curve; the rule applies to children that keep their own background or border.
