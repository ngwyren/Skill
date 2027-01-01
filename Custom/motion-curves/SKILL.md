---
name: motion-curves
description: Choose the easing curve for a move and carry the same curve between tools - After Effects keyframes (influence and speed), CSS, GSAP, Motion, Remotion, Lottie and Blender. Use when keyframes feel stiff, floaty or robotic, when asked for easy ease, a speed graph, overshoot, anticipation, snap or an "80/80" ease, when scripting eases in After Effects, or when an animation must match in two tools.
---

# Motion curves

One curve describes how a move spends its time: `x1, y1, x2, y2`, the two handles of a cubic Bezier from (0, 0) to (1, 1). x is time, y is progress. Every tool below takes the same four numbers in its own form, so pick the curve once and convert it. Never judge it again by eye in each tool.

## Read the numbers

- **x1** is how long the start holds back. **1 - x2** is how long the end settles.
- **y1 = 0** starts from rest, **y2 = 1** arrives at rest. This is the normal case.
- **y1 < 0** pulls back first (anticipation). **y2 > 1** goes past the end and returns (overshoot).
- x must stay between 0 and 1. y may leave that range.
- Motion designers name a curve by its two holds: **80/80** is 80% influence out of the first key and 80% into the second, `0.8, 0, 0.2, 1`. In general **A/B** is `A/100, 0, 1 - B/100, 1`.

## Pick by what the move does

| The move | Curve | Why |
|---|---|---|
| Comes on screen | `0.16, 1, 0.3, 1` | fast at once, long settle |
| Leaves the screen | `0.7, 0, 0.84, 0` | gathers speed; nobody watches it stop |
| Goes from A to B in view | `0.65, 0, 0.35, 1` | leaves and arrives at rest |
| Hero move, camera push | `0.8, 0, 0.2, 1` | slow ends, quick middle |
| Whip or snap between shots | `0.9, 0, 0.1, 1` | nearly all the travel in the middle; add motion blur |
| Pop with a small overshoot | `0.34, 1.56, 0.64, 1` | about 10% past, then back |
| Spin, scroll, progress, loop | `0, 0, 1, 1` | easing a loop makes it pulse at the seam |
| Opacity or colour | `0.33, 0, 0.67, 1` | the eye hardly sees a strong ease here |

Not sure? Settle longer than you hold back, such as 50/75 (`0.5, 0, 0.25, 1`). In the five designers' libraries that come with Flow, 29 of 75 curves start and end near rest. 16 of those are even on both sides, 11 settle longer and only 2 hold back longer.

Then check these:

1. **Steeper curves need more time.** A 90/90 move covers most of its distance in a small part of its length, so at 10 frames it reads as a cut. Lengthen the move before you soften the curve.
2. **Overshoot only what has weight and room.** Not opacity, not a mask that would show its edge, not body text. One overshoot per beat.
3. **One family per piece.** Two or three curves used everywhere look designed. A new curve for each layer looks accidental.
4. **Offset, don't only ease.** Layers that start 2 to 4 frames apart on one curve read better than layers that move together on fancy ones.
5. **More than one bounce is not one curve.** Use more keyframes or a spring.
6. **Three keys in a row:** easing to rest at the middle key makes the move stop there. If it should flow through, the speed must match on both sides of that key.

## Convert

`scripts/curve.py` prints every form, with how far the curve overshoots and its top speed. It needs only Python 3.

```
python scripts/curve.py 80/80
python scripts/curve.py 0.34,1.56,0.64,1 --from 0 --to 100 --seconds 0.5
```

| Tool | The same curve |
|---|---|
| CSS | `cubic-bezier(x1, y1, x2, y2)` |
| Motion | `ease: [x1, y1, x2, y2]` |
| Remotion | `Easing.bezier(x1, y1, x2, y2)` |
| GSAP | `CustomEase.create("name", "M0,0 C x1,y1 x2,y2 1,1")` (register the CustomEase plugin) |
| Lottie | on the first keyframe: `"o": {"x": [x1], "y": [y1]}, "i": {"x": [x2], "y": [y2]}` |
| Flow (After Effects) | the same four numbers, typed or pasted into its value field |
| Blender | handles at `frame + x * length`, `value + y * change`, handle type `FREE` |
| After Effects | influence and speed, below |

## After Effects

After Effects stores no Bezier numbers. Each side of a key has an **influence** (percent of the gap) and a **speed** (units per second). For a change of `dv` over `dt` seconds:

```
leaving the first key:     influence = x1 * 100         speed = y1 / x1 * dv / dt
entering the second key:   influence = (1 - x2) * 100   speed = (1 - y2) / (1 - x2) * dv / dt
```

When y1 = 0 and y2 = 1, both speeds are 0 and only the influence matters. By hand that is Keyframe Velocity (Ctrl+Shift+K, Cmd+Shift+K on a Mac): speed 0, influence 80 out and 80 in for an 80/80. Easy Ease (F9) is 33.33 on both sides.

`scripts/apply_curve.jsx` puts a curve between the selected keyframes. Set `CURVE` at its top, then run it with File > Scripts > Run Script File. It is one undo step, and it leaves the outer sides of the first and last selected key alone.

What to know when scripting it yourself:

- Influence must be 0.1 to 100. Clamp x first, then work out the speed from the clamped value.
- `setTemporalEaseAtKey(key, inEase, outEase)` takes both sides at once. Read the side you are not changing and pass it back.
- It wants one `KeyframeEase` per dimension for Scale and other plain 2D or 3D values, and exactly one for Position, colour and everything else.
- Turn off auto-Bezier and continuous on the key first, or After Effects smooths your numbers away.
- **Position is spatial.** It has one speed along its path, so a curve that overshoots needs Separate Dimensions first. On a curved path the speed must come from the path's length, not the straight distance.
- Speed depends on `dv` and `dt`. If someone retimes the keys, a curve with speed 0 at both ends survives; an overshoot has to be applied again.
- Expressions take over from keyframes. If an ease seems to do nothing, look for one.

### With Flow or Motion Tools Pro

**Flow** draws and applies exactly these curves. `assets/motion-curves.flow` holds the table above as a Flow library: import it in the user library (the star tab).

- The arrow buttons choose the side: into the key, both, or out of it. Clicking a preset with Shift applies the ease in only, Alt the ease out only, Ctrl both.
- While dragging a handle, Shift snaps it to the floor or ceiling (speed 0), Ctrl keeps its length, Alt keeps its angle, Ctrl+Shift moves both handles alike.
- It can read the curve between two selected keys. Use that to copy a move you like, or to check what a script wrote.
- It writes to the keys, or to an expression. Keys are easier to hand over. An expression keeps its shape when someone retimes the keys.
- A `.flow` file is plain JSON: `{"name": "x1,y1,x2,y2"}`.

**Motion Tools Pro** has two sliders (Easy Keyframes) for the influence in and out, which are the two numbers of an A/B ease. Influence alone cannot make a curve that starts or ends at speed, such as the entrance `0.16, 1, 0.3, 1`, or an overshoot. Use Flow or `apply_curve.jsx` for those.

The `ae-motion-tools` skill has the named Workbench curves, the other Motion Tools Pro buttons, and a script for loops, bounce, sequencing and nulls.

## Check it

- Scrub frame by frame. The spacing between frames should grow and shrink smoothly, with no single odd gap.
- Watch it at full speed, at final size. Curves look slower on a small preview.
- Matching two tools: compare the value at 25%, 50% and 75% of the time. `curve.py` prints them.
- On the web, respect `prefers-reduced-motion`.
