---
name: ae-motion-tools
description: Work faster in After Effects with the Flow and Motion Tools Pro panels, or do the same jobs by script without them - 20 named Flow curves from the Workbench library (GB Overshoot, Zip, Teleport, Dropkick, Oh snap!...), which Motion Tools Pro button and modifier key does what, and a tested script for loops, spring, bounce, cloning and reversing keyframes, snapping keys to frames, sequencing layers, control nulls and anchor points. Use whenever the user names Flow, Motion Tools, MTP or one of these curves, or asks to loop, bounce, overshoot, stagger, reverse or rig layers in After Effects, even if no plugin is mentioned ("làm nảy", "lặp", "so le layer", "đổi anchor point").
---

# After Effects motion tools

Two panels cover most of the small jobs: **Flow** sets the easing between keyframes, **Motion Tools Pro** has one-click tools for everything around it. Both are paid plugins with their own licences; nothing of theirs is in this skill. `scripts/ae_tools.jsx` does the common jobs without either.

## Choose the way

- **The user is at the panel:** name the button and the modifier key from the tables below.
- **You can run scripts, or the plugin is missing:** use `scripts/ae_tools.jsx` for the jobs, and `scripts/apply_curve.jsx` of the `motion-curves` skill for a curve.
- **The work is not in After Effects:** only the curve numbers matter. `motion-curves` turns them into CSS, GSAP, Motion, Remotion, Lottie or Blender.

## Flow: the Workbench curves

Flow's four numbers are an ordinary cubic Bezier, `x1, y1, x2, y2`. The last column is the progress at 25%, 50% and 75% of the time, so you can choose without seeing the graph.

| Name | Curve | What it does | 25 / 50 / 75% |
|---|---|---|---|
| GB Overshoot | `0.99, 0.03, 0.41, 1.32` | waits, arrives late, 5% past the end | 4 / 23 / 101 |
| Quick Shoot | `0.99, 0.03, 0.48, 2.00` | the same with a big overshoot, 28% | 6 / 31 / 125 |
| Zip | `1.00, -0.16, 0.00, 1.20` | all of it in the middle, 1 to 2% past at both ends | 0 / 51 / 102 |
| Teleport | `0.97, 0.17, 0.00, 0.59` | creeps, jumps halfway, slides in | 6 / 55 / 87 |
| Velcro | `0.98, 0.04, 0.01, 0.02` | sticks, rips off at the middle, slows | 1 / 21 / 73 |
| Mechanical | `1.00, 0.86, 0.00, 0.23` | steady, a jump in the middle, steady | 22 / 53 / 80 |
| Oh snap! | `1.00, 0.72, 0.24, 0.93` | steady first half, then snaps home | 20 / 50 / 96 |
| Electric Slide | `0.99, 0.03, 0.47, 0.95` | long wait, then one quick slide | 3 / 16 / 80 |
| Lunar Lander | `0.22, 0.01, 0.01, 0.96` | goes early, very long soft landing | 57 / 86 / 97 |
| Shaft! | `0.40, 0.65, 0.35, 0.99` | starts at speed, soft landing | 46 / 85 / 97 |
| Noice | `0.65, 0.45, 0.24, 0.96` | moderate start, quick middle, soft landing | 23 / 75 / 96 |
| Bolt Action | `0.69, 1.14, 0.00, 0.55` | most of the way early, crawls, then closes | 45 / 81 / 89 |
| Lever 2000 | `0.40, 0.05, 0.63, 0.57` | eases out, stops dead at the end | 10 / 34 / 68 |
| Lightswitch | `0.91, 0.04, 0.63, 0.57` | long wait, speeds up, stops dead | 3 / 12 / 47 |
| Toggle | `1.00, 0.77, 0.15, -0.11` | even start, slight hold, even end | 19 / 35 / 66 |
| Stutter | `0.11, 0.71, 0.44, 0.08` | jumps, hangs near the middle, goes on | 40 / 48 / 67 |
| Clink | `0.00, 0.96, 0.94, 0.61` | nearly half at once, drifts, jumps the last bit | 60 / 72 / 79 |
| Magnetism | `0.64, 0.88, 0.97, 0.33` | drifts, then is pulled in at the very end | 29 / 48 / 59 |
| Anti-gravity | `0.95, 0.40, 0.11, -0.44` | lifts a little, hangs, then goes | 9 / 11 / 58 |
| Dropkick | `0.97, 0.17, 0.03, -1.62` | swings 44% backwards in the middle, then shoots in | 0 / -42 / 30 |

Pick from them like this:

- **Interface and text:** Lunar Lander, Shaft!, Noice. They land softly and never leave their range.
- **Logo, sticker, pop-in:** GB Overshoot; Quick Shoot only where 28% past the end still fits the frame.
- **Transitions between shots:** Zip, Teleport, Velcro, with motion blur on.
- **Machines, glitches, jokes:** Mechanical, Stutter, Clink, Dropkick. One per piece; they draw attention to themselves.
- **Magnetism, Clink, Dropkick, Stutter, Anti-gravity, Toggle, Lever 2000, Lightswitch and Velcro are still moving when they reach the end.** Use them when something takes over there: a cut, a hit, a bounce.

To use one: select two or more keyframes of the same property and click the curve in Flow; or put the numbers in `CURVE` of `motion-curves/scripts/apply_curve.jsx`. GB Overshoot, Quick Shoot, Zip, Dropkick, Anti-gravity, Toggle and Bolt Action have a handle outside 0 to 1. That script refuses those on Position until it has Separate Dimensions, because a path has no "past the end".

To get them into Flow as a library, download [Workbench's Flow Library](https://workbench.tv/freebies/2017-01-03_FlowLibrary/) (free, by Joe Clay, 2017) and use Flow's Import library button.

## Motion Tools Pro: which button

From the maker's public guide. Newer versions add tools and may change keys, so the button's own tooltip wins. Alt is Option on a Mac.

| Job | Tool | Click | Other keys |
|---|---|---|---|
| Ease keys with sliders | Easy Keyframes | | |
| Copy keys to the playhead | Clone | as they are | Alt: and select the copies. Shift: reversed |
| Carry values and easing to other keys | Easings Manager, copy then paste | both | Alt: easing only. Shift: values only |
| Put keys back on whole frames | Fix Keys Time | | |
| Loop a property | Loop InOut | cycle | Alt: ping-pong. Ctrl: continue. Shift: offset |
| Spring or ball bounce after the last key | Elastic, Bounce | | |
| Stagger layers or keys | Sequencer | up, down or random | |
| Control null | Add Null To Layers | one in the middle of all | Alt: plain null. Shift: one for each layer |
| Anchor point | Move Anchor Point | | |
| One controller for all the colours | Get Colors | | |
| Split a shape layer | Extract Shapes | split and delete the source | Alt: keep the source |
| Join shape layers | Merge Shapes | join and delete the sources | Alt: keep the sources |
| Rig a path | Nulls To Point | nulls follow the points | Alt: points follow the nulls |
| Illustrator layer to shapes | Shapes From Vector | convert | Alt: and delete the source. Shift: and remove artboards |
| Arm, leg or hose | Create Limb | | |
| Fit a precomp to what it shows | Crop Comp | | |
| Copy a comp with the comps inside it | Comp Duplicator | copy, expressions updated | Alt: into a new folder |
| Undo a precomp | UnPreComp | | |
| Show a layer's path | Position Trace | | |
| Play a heavy comp smoothly | Simple Proxy | | |

Copying a comp in the Project panel leaves the comps inside it shared, so an edit in the copy changes the original too. That is what Comp Duplicator is for.

## The script

`scripts/ae_tools.jsx` works on the selection in the open composition, as one undo step. The list of jobs and their numbers is at its top. By hand, set `RUN` and use File > Scripts > Run Script File. From another script:

```
var AE_RUN = ['sequence', 3, 'down'];
$.evalFile('/path/to/ae_tools.jsx');
$.global.AE_NOTES;   // what it left alone, and why; empty when all went well
```

On a Mac you can run a file in an open After Effects from the shell:

```
osascript -e 'tell application "Adobe After Effects 2027" to DoScriptFile (POSIX file "/path/to/job.jsx")'
```

It hands nothing back, so have the job write its result to a file (Settings > Scripting & Expressions > Allow Scripts to Write Files). Work on the user's open project only when they asked for that, and never save it for them.

What to know about the jobs:

- **spring and bounce need speed at the last key.** They carry on from the speed of arrival. After an ease that lands at rest, such as Easy Ease or Lunar Lander, they do nothing. Make the last key linear, or use a curve that stops dead.
- **Overshoot by curve or by spring?** A curve overshoots once, inside the two keys. A spring swings several times after the last key and needs free time there.
- **loop** repeats from the first key to the last. For a seamless cycle the two must hold the same value. Motion that must not slow at the seam needs linear keys there.
- **anchor** skips layers whose scale, rotation or anchor is animated, since no single shift keeps those in place.
- **null** keeps the parent the layers shared: it goes between them and that parent.

## Check it

- Scrub over the last key and the loop seam frame by frame; that is where a kick or a double frame shows.
- Play at full speed and final size before changing a curve.
- After a script, read `AE_NOTES` and tell the user what was skipped.
