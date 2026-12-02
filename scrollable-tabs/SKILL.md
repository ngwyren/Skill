---
name: scrollable-tabs
description: Build a horizontally scrolling tab bar (or chip row, segmented nav, category strip) that works with a mouse, a finger and a keyboard - edge fades, scroll buttons for pointer users, fades that follow the scroll position, and focus that never lands under a fade. Use when tabs or chips overflow their container, when building or reviewing a scrollable tab list, or when an overflowing row gives no sign that more items exist.
---

# Scrollable tabs

An overflowing tab row looks simple until it is used three ways. Each input needs something different:

| Input | Problem | Fix |
|---|---|---|
| Finger | No scrollbar, so nothing says more tabs exist | 1. Fade the edges |
| Mouse | A vertical wheel does not scroll sideways | 2. Scroll buttons |
| All | A fade on a side with nothing hidden is misleading | 3. Fade follows the scroll |
| Finger | Buttons cover tabs and do nothing on touch | 4. Buttons only for a hovering pointer |
| Keyboard | The focused tab can stop under a fade | 5. Keep focus clear of the fade |

Points 1, 3 and 5 are pure CSS; point 2 needs a few lines of JS; point 4 is CSS.

## Markup

```html
<div class="tabs">
  <button class="tabs-scroll" data-dir="-1" tabindex="-1" aria-hidden="true">‹</button>
  <div class="tabs-list" role="tablist" aria-label="Sections">
    <button role="tab" aria-selected="true" tabindex="0">Overview</button>
    <button role="tab" aria-selected="false" tabindex="-1">Activity</button>
    <button role="tab" aria-selected="false" tabindex="-1">Members</button>
    <!-- … -->
  </div>
  <button class="tabs-scroll" data-dir="1" tabindex="-1" aria-hidden="true">›</button>
</div>
```

The scroll buttons are for the mouse only. Keyboard users move between tabs with the arrow keys (roving `tabindex`), so the buttons stay out of the tab order and the accessibility tree.

## 1. Fade the edges

Mask the scroll container so tabs fade out at an edge where more content waits.

```css
.tabs-list {
  --fade: 48px;
  --fade-start: 0px;
  --fade-end: var(--fade);
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  mask-image: linear-gradient(to right,
    transparent, #000 var(--fade-start),
    #000 calc(100% - var(--fade-end)), transparent);
}
.tabs-list::-webkit-scrollbar { display: none; }
```

Use `mask-image`, not an overlay gradient: an overlay must match the background colour and breaks on images, gradients and theme changes.

## 3. The fade grows with the scroll

A fade on the left at scroll position 0 hides nothing and suggests there is content before the first tab. Drive both fade widths from the scroll position with a scroll-driven animation:

```css
@property --fade-start { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --fade-end   { syntax: "<length>"; inherits: false; initial-value: 0px; }

@supports (animation-timeline: scroll()) {
  .tabs-list {
    --fade-end: 0px;
    animation: tabs-fade linear both;
    animation-timeline: scroll(self inline);
  }
  @keyframes tabs-fade {
    0%   { --fade-start: 0px;          --fade-end: var(--fade); }
    10%  { --fade-start: var(--fade); }
    90%  { --fade-end: var(--fade); }
    100% { --fade-start: var(--fade);  --fade-end: 0px; }
  }
}
```

`@property` registration is what lets the custom properties interpolate. Without scroll-driven animation support, the static fade from step 1 remains as the fallback; if exact behaviour matters there, toggle the two values from a `scroll` listener instead.

When the row does not overflow, there is no scroll range and the animation is inactive, so both values keep the `0px` set inside `@supports` and no fade shows. Outside `@supports`, the base values give a start-free, end-faded row.

## 2. Buttons for the mouse

```js
for (const button of document.querySelectorAll(".tabs-scroll")) {
  const list = button.parentElement.querySelector(".tabs-list");
  button.addEventListener("click", () => {
    const dir = Number(button.dataset.dir);
    list.scrollBy({ left: dir * list.clientWidth * 0.8, behavior: "smooth" });
  });
}
```

Scroll by most of a page, not one tab, so the user sees new tabs with each click. Show a button only on a side that has more tabs.

At an end, **disable** the button but do not remove it while the pointer is over it (see step 4). Check `scrollLeft` against `0` and `scrollWidth - clientWidth` on `scroll`, and set `disabled` on the button for that end.

Respect reduced motion: use `behavior: "auto"` when `matchMedia("(prefers-reduced-motion: reduce)")` matches.

## 4. The button waits for the pointer

Show the buttons only on devices with a hovering pointer, and only while it is over the bar:

```css
.tabs { position: relative; }
.tabs-scroll { display: none; }

@media (hover: hover) and (pointer: fine) {
  .tabs-scroll {
    display: grid;
    position: absolute; inset-block: 0;
    opacity: 0; pointer-events: none;
    transition: opacity 150ms;
  }
  .tabs-scroll[data-dir="-1"] { inset-inline-start: 0; }
  .tabs-scroll[data-dir="1"]  { inset-inline-end: 0; }
  .tabs:hover .tabs-scroll { opacity: 1; pointer-events: auto; }
}
```

Place each button over its fade, so it covers only tabs that are already faded out. On touch screens the buttons never appear; the swipe and the fade do the job.

The button waits for the pointer. When a click scrolls the row to its end, the button has no use any more, but it must not vanish from under the pointer: the next fast click would land on the tab that slid into its place. Keep it there, disabled, until the pointer leaves:

```css
/* a disabled button is hidden, except while the pointer is still on it */
.tabs-scroll:disabled { cursor: default; }
.tabs-scroll:disabled:not(:hover) { opacity: 0; pointer-events: none; }
.tabs-scroll:disabled:hover { opacity: 0.4; }
```

Like the fade, the buttons can grow with the scroll: small at the start of the row, full size once the first tab has scrolled away. Drive their scale or width from the same scroll timeline as step 3.

## 5. Focus stays clear of the fade

When arrow keys move focus to a tab near the edge, the browser scrolls it into view, but "in view" can mean under the fade or the scroll button. `scroll-padding` makes the browser stop the focused tab before both. Set it to the fade width, or the button width if that is larger:

```css
.tabs-list { scroll-padding-inline: var(--fade); }
```

This also applies to `element.scrollIntoView()`, so use it (with `block: "nearest", inline: "nearest"`) when selection changes from code. Give the focus ring room as well: vertical padding on the list, or `outline-offset` that stays inside it, because the overflow clips outlines.

## Checklist

- [ ] Swipe on a phone: a fade shows only where tabs are hidden.
- [ ] Scroll to each end: that side's fade goes away.
- [ ] Mouse: buttons appear on hover, scroll by about a page; at an end the button stays under the pointer, disabled, and a fast double click never selects a tab.
- [ ] Touch: no buttons.
- [ ] Keyboard: Tab enters the selected tab; arrow keys move; the focused tab is never under a fade; the focus ring is not clipped.
- [ ] Screen reader: tablist and tab roles announced; scroll buttons not announced.
- [ ] Right-to-left layout: fades and buttons swap sides (logical properties and `scroll(self inline)` handle this; the JS `scrollBy` direction needs flipping).
