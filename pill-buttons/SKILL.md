---
name: pill-buttons
description: Style pill buttons (fully rounded, border-radius 999px, capsule buttons, rounded chips and tags) so the round ends do not steal space from the label or push the icon off-centre. Gives the CSS for a concentric leading or trailing icon and an optically even label edge, using lh, cap and pi. Use when writing or reviewing a pill or rounded button, chip, tag or badge with text and an icon, or when one side of such a button looks tighter than the other.
---

# Pill buttons

Plain `padding: 0.5em 1em; border-radius: 999px` looks right in a design tool and wrong on screen:

- **Round ends steal space from the text.** Padding is measured to the bounding box, but the round end curves away from it. The label looks closer to the edge than the padding says.
- **The icon sits off-centre.** A round icon at the end does not share a centre with the round end around it.

Source: Ariakit, "You (and Claude) have been styling pill buttons wrong all along" (Instagram reel, Nov 2026). The CSS below is transcribed from that video; the numbers were checked with the geometry in the last section.

## The CSS

```css
button {
  --py: 0.5em;
  --px: 1em;
  --pill: calc(var(--py) + 0.5lh);   /* half the button height */
  --r: var(--pill);                  /* corner radius, at most --pill */
  padding: var(--py) var(--px);
  gap: max(var(--py), var(--px) - (1lh - 1cap) / 2);
  border-radius: var(--r);
}

button > :first-child { margin-inline-start: var(--edge); }
button > :last-child  { margin-inline-end:   var(--edge); }

.icon {
  width: 1lh;
  height: 1lh;
  --edge: calc(var(--py) - var(--px));
}

.label {
  --edge: calc(var(--r) * (1 - pi / 4) * var(--r) / var(--pill));
}
```

Each child sets its own `--edge`, and the first or last child applies it on the button's outer side. That way the same rules work for icon + label, label + icon, label alone, and icon alone.

## Why each line

**`--pill`**: the button is `1lh` of content plus `--py` above and below, so its half height is `py + 0.5lh`. Use it as the radius instead of `999px`; the label formula needs the real radius, and `999px` would make it explode.

**Icon: concentric.** The icon is `1lh` square, exactly the content height, so it is `--py` from the top and bottom. A negative inline margin of `py − px` pulls it to `--py` from the side as well. Now the icon is the same distance from the edge all around, and its circle shares a centre with the round end.

**Label: same optical space.** The round end removes area that the padding still counts. For a corner radius `r` on a button of half height `pill`, the two corners at one end cut away `2 · r² · (1 − π/4)`; spread over the height `2 · pill`, that is an average of

```
r² · (1 − π/4) / pill
```

Add it back as the label's end margin. For a full pill (`r = pill`) this is about `0.21 · pill`. With a 16px font, 1.5 line height, `--py: 0.5em`, `--px: 1em`: half height 20px, lost width about 4px, so the label's end margin becomes about 20px and the space you *see* is 16px, the same as the padding promises (instead of about 12px).

**`gap`**: between icon and label, use `--py` (the space the icon has on its other three sides), but never less than the horizontal padding minus the room the font already leaves above its capitals (`(1lh − 1cap) / 2`). This keeps icon-to-text space visually equal to the icon's other sides.

**Smaller radius:** the formula works for any `--r` from 0 to `--pill`; at `--r: 0` the extra margin is 0 and the button is a plain rectangle.

## Requirements and limits

- Needs modern CSS: the `lh` and `cap` units and the `pi` constant in `calc()`. Check them against the project's browser support; without them, compute the values in px from the font size and line height.
- The label must be its own element (for example a `<span class="label">`) so it can carry `--edge`.
- The icon should be visually round or square and centred in its box; an icon with uneven padding inside its SVG breaks the concentric look.
- Keep `--r` at or below `--pill`.

## Checklist

- [ ] Icon-only end: same distance to the edge on top, bottom and side.
- [ ] Label end: the space you see between text and the round end looks like `--px`, not tighter.
- [ ] Icon + label, label + icon, label only, icon only all look balanced.
- [ ] Changing font size or `--py` / `--px` keeps it balanced (everything is in `em`, `lh`, `cap`).
- [ ] Focus ring follows the rounded shape.
