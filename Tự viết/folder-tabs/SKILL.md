---
name: folder-tabs
description: Build folder-style tabs, where the selected tab merges into the panel below it with an outward curve at its foot (browser tabs, Chrome-style tabs, document tabs, connected tabs). Covers the sliding selection, the radius chain between tab, curve and panel, the indent the first tab needs, border width, and overflow. Use when designing or coding tabs whose selected tab joins its panel, or when such tabs show mismatched or square corners.
---

# Folder tabs

Folder tabs are easy to draw and hard to get right: every curve depends on another one. The selected tab is a folder: it joins the panel below it, and its foot flares out with a round curve on each side.

Source: Ariakit's "5 details of a tabs design" (Instagram, Nov 2026). The five rules are theirs; the code is a sketch of one way to build them.

## 1. The folder glides

The selected tab is one shape (tab, two foot curves) that moves. When the selection changes it slides to the next tab in about **200 ms**, instead of the old tab disappearing and a new one appearing.

Build the folder as a single positioned element behind the tab labels, and move it with a transform:

```css
.tab-indicator {
  position: absolute;
  inset-block: 0;
  translate: var(--x) 0;
  width: var(--w);
  transition: translate 200ms ease, width 200ms ease;
}
@media (prefers-reduced-motion: reduce) {
  .tab-indicator { transition: none; }
}
```

Set `--x` and `--w` from the selected tab's `offsetLeft` and `offsetWidth`. CSS anchor positioning can replace the JS where supported.

## 2. Padding keeps the corners round

The panel has an outer radius; the tab inside it sits behind padding and the panel's edge. The rule from nested radius applies:

```
tab radius = outer radius − padding − edge width
```

Read it the other way when choosing values: pick the tab radius first, then **grow the outer radius when padding grows**. If you keep the outer radius fixed and add padding, the tab radius shrinks toward zero and the tab turns square.

## 3. The first tab gets room

At the start of the row, two round corners meet: the foot curve of the folder and the top corner of the panel. Neither fits if the first tab starts flush at the edge. Indent the row so both curves have room:

```
row indent ≥ foot curve radius + panel corner radius   (with no edge in between)
```

Without the indent, the selected first tab either clips its curve or squares the panel corner.

## 4. The edge counts too

A border is not free: a wider edge takes room from the radius of the tabs, so include it in every radius sum (rule 2). When the panel has no outer edge, the foot curve and the panel corner share the same room, so the indent in rule 3 shrinks.

## 5. More tabs scroll

When the tabs do not fit, the row scrolls and a button scrolls it. As the row scrolls, the first tab fades out and the button grows in its place. Build this with the `scrollable-tabs` skill: edge fade with `mask-image`, a scroll button for fine pointers, fade and button size driven by a scroll timeline, and `scroll-padding` so the focused tab clears both.

## Drawing the foot curve

Two common ways to draw the outward curves:

- **Radial-gradient corners**: a small square on each side of the tab foot, filled with a `radial-gradient(circle at top left, transparent r, panel-colour r)` (mirrored for the other side). Simple, but the panel colour must be solid.
- **Mask or SVG path**: cut the whole folder shape (tab plus two curves) as one path. Works on any background, and the shape animates as one piece.

Keep the foot curve radius equal to the tab radius (rule 2) so the three curves read as one family.

## Checklist

- [ ] Selecting a tab slides the folder in about 200 ms; no jump with reduced motion.
- [ ] Tab radius = outer radius − padding − edge, at every size.
- [ ] First tab selected: both the foot curve and the panel corner are round.
- [ ] Changing the border width keeps every corner round.
- [ ] Overflowing row scrolls, with the behaviour from `scrollable-tabs`.
- [ ] Keyboard: tablist semantics, arrow keys, visible focus.
