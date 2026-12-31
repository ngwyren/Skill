---
name: app-shell
description: Design and build an app shell - collapsible sidebar, sidebar toggle, logo, top tab strip and content panel - so the toggle never moves, corners line up, tabs scroll, open and close predictably, the active nav item is easy to spot, and close buttons are not hidden behind hover. Use when building or reviewing an application layout with a sidebar and tabs (notes apps, editors, dashboards, admin panels, browser-like UIs).
---

# App shell

Five details of an app shell that you only notice when they are missing, plus three related rules on navigation and tab actions.

Source: Ariakit's app shell posts on Instagram (Nov 2026): "5 details of an app shell", "Stop making your sidebar toggle jump around", "Active nav item UI design in detail" and "Stop hiding close buttons behind hover". The rules are theirs; the code notes are a sketch.

## 1. The button stays put

The sidebar toggle sits on a layer **above** the sidebar and the tabs, at a fixed position. It opens and closes the sidebar from one place, so the pointer never has to move to undo a click.

The common mistake is a toggle inside the sidebar header when open and inside the top bar when closed: it jumps, and a second click misses.

```css
.shell { position: relative; }
.sidebar-toggle {
  position: absolute;
  inset-block-start: var(--shell-pad);
  inset-inline-start: var(--shell-pad);
  z-index: 2;
}
```

Reserve the toggle's space in both states: in the sidebar header when open, at the start of the tab strip when closed.

## 2. The logo joins the button

The logo sits beside the toggle, on the same layer. When the sidebar is open, toggle plus logo form the sidebar's header; when it is closed, they stay as the start of the top row. The brand never jumps or disappears.

## 3. The corners line up

The tab, its foot curve and the content panel share one radius. When the tab reaches the corner of the panel (first tab selected, or sidebar closed), the curves shrink until the two edges join, instead of overlapping or leaving a notch. Animate that change with the sidebar transition.

For the radius chain (tab radius = outer radius − padding − edge, the first tab's indent), follow the `folder-tabs` and `nested-radius` skills.

## 4. The tabs scroll

When the tabs do not fit, the row scrolls, and a scroll button shows on each side that has more tabs. Build it with the `scrollable-tabs` skill.

## 5. Tabs open and close

- **Open:** a new tab comes into view. When the row is full, it scrolls so the new tab is visible (`scrollIntoView({ inline: "nearest" })` with `scroll-padding` set).
- **Close:** when the selected tab closes, **the tab before it** takes the selection (the one after it if it was first). Move focus to the newly selected tab so keyboard users are not dropped to `<body>`.

## Close buttons: do not hide them behind hover

- A close button that appears only on hover shows up **under the pointer**: the user aims at the tab and closes it by mistake.
- Show destructive actions (close, delete, remove) **always**.
- Give the tab label room with `min-width`, so the always-visible close button does not squeeze the label to nothing.
- Hover-only is fine for a button that only **opens a menu**: revealing it by accident costs nothing.

## Active nav item

Make the current sidebar item obvious to everyone, including people with low vision:

1. A low-contrast background alone is hard to spot.
2. A heavier font weight helps, but is easy to miss.
3. More background contrast is still not enough for low vision.
4. Add a **high-contrast bar** beside the item. On the right it fights the scrollbar; on the left it blends into the screen bezel.
5. **Fix:** add room on both sides of the item so the bar is clear of both the scrollbar and the edge.

Also set `aria-current="page"` on the active link so screen readers announce it.

## Checklist

- [ ] Clicking the toggle twice without moving the mouse opens and closes the sidebar.
- [ ] The logo stays next to the toggle in both states.
- [ ] Tab, curve and panel corners stay round and joined when the first tab is selected and while the sidebar animates.
- [ ] Overflowing tabs scroll with buttons on the sides that have more tabs.
- [ ] Opening a tab scrolls it into view; closing the selected tab selects the one before it and moves focus there.
- [ ] Close buttons are always visible; tab labels keep a minimum width.
- [ ] The active nav item has a high-contrast bar clear of the scrollbar and edge, plus `aria-current`.
