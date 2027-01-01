# Island: premium green and cream, depth blur, soft 3D

Reference: [island.the.brand, Showreel 2026](https://www.instagram.com/p/DhmkwfjJeGJ/), 0:28, landscape.

**Feel:** expensive and light. Very fast, yet nothing is harsh, because everything enters out of a soft blur.

**Pace:** the fastest of the three, a strong picture change about every 0.5 s (middle half: 0.38-0.75 s). The closing logo holds for more than 2 s.

**Sound:** 115 BPM, one beat 0.52 s, so the pace is about one picture per beat. The match is looser than in Wrapped: the strongest changes gather around the beat, on average about 10 ms before it, and many fall between beats. The level stays even until the music fades under the logo.

## Look

| Role | Value |
|---|---|
| Dark background | `#061615`, green that is nearly black |
| Light background | cream `#f8f4f2`, deeper cream `#e2d7d2` |
| Mid background | gradient `#083322` to `#17795e` |
| Accent | mint, about `#45eda9`, on selected words and light lines |

**Material:** large rounded corners, landscapes, fabric, embroidery, wood, real product photos. Interface cards float in soft 3D.

**Type:** a clean sans serif. One italic serif phrase inside a sans serif line gives the stress ("in the *right direction*").

## Moves

| Move | At | How |
|---|---|---|
| **Focus by depth** | 0:00-0:01 | Very large type glides sideways. Its far end is blurred and mint, and it turns sharp and dark grey as it comes near. |
| **Pictures orbit the title** | 0:00.6-0:01.7 | Rounded pictures circle the title on an ellipse; those behind are more blurred and paler. |
| **Selection box walks over words** | 0:01.7-0:02.2 | A design-tool selection box jumps from word to word, 0.1-0.2 s each; the selected word turns mint. |
| **Cards unfold into a dashboard** | 0:04.3-0:05.0 | A blurred stack of pictures flips and splits into interface cards in about 0.6 s. Numbers and charts keep running afterwards. |
| **Pill swells into a screen** | 0:05.5-0:06.1 | A rounded button grows, tilts, rushes past the camera, and becomes a ribbon carrying the same words. |
| **Dots multiply** | 0:15.3-0:17.4 | One labelled colour dot, then a few, then a full grid of dark dots with a gap left for one line of text. |
| **Matched pairs** | 0:22.5-0:23.6 | Two frames side by side, a person and a sculpture in the same pose, changed every 0.4-0.5 s. |
| **Logo drawn in light** | 0:25.3-0:26.3 | Close to a glowing line tracing the logo's edge, cut wide, and the mint logo turns white. |

## How the depth is made

Read frame by frame on 2027-01-02, then rebuilt in After Effects. The author's software is not stated; After Effects with 3D layers fits everything seen. Except for the renders at 19.3-21.8 s it is **2.5D**: flat pictures standing in 3D space in front of one camera.

| What you see | How to build it |
|---|---|
| Near pictures race past, far ones crawl (0:00.6) | 3D layers at 5-6 depths, moved by one parent. A layer at depth `z` shows at `zoom / (zoom + z)` of its size and speed; the nearest here runs about 6 times faster than the farthest. |
| The ring opens (0:01.2) | A circle whose tilt towards us grows: animate the vertical radius from about 330 to 560 px while the angle turns 20 degrees. The cards always face the camera. The far side is smaller, paler and blurred. |
| Pictures turn into data cards (0:04.3) | Two layers per card. The front turns 0 to 88 degrees and ends there; the back starts at -84 and lands at 0. Tall cards turn on the vertical axis, wide ones on the horizontal. Start them 2-3 frames apart. |
| The pill swallows the screen (0:05.5) | It grows first, then tips its **top edge towards** the camera (Rotate X to about 58) while it comes 1200 px closer. Its colour becomes the next background. |
| Pages roll over (0:06.0) | A stack anchored at the bottom edge, tops peeking out about 80 px apart, each falling towards the camera 1 frame after the last. |
| Ribbon with words (0:06.2) | One path drives both a thick stroke and the text on it. Animate 6 points and the text's first margin. |
| Picture corridor round a number (0:17.4) | Cards above and below at equal depth steps; one number counts the steps, so the whole corridor moves from a single keyframed value. |
| Soft right edge (0:00) | Two adjustment layers with feathered masks, 17 and 34 px of blur. |

Motion blur is on everywhere, shutter about 240 degrees. Camera aperture 110-420 depending on how much should go soft.

## Sound effects

One sound for one visible action, its loudest moment on the cut or one frame after it. Whooshes only on large moves, shutter clicks on hard picture cuts, a button click on the switch, page flicks on pages, small pops on the bubbles, and one riser into one impact: the logo. Never the same whoosh twice in a row.

## Scene order

1. Title with orbiting pictures (0-1.7 s)
2. The team (1.7-3 s)
3. Objects: clothing, print (3-4.3 s)
4. Interface cards, then the ribbon line (4.3-7 s)
5. Real materials up close (7-8.2 s)
6. Social, web, events (8.2-14 s)
7. Product idea told with dots, one big number (14-19 s)
8. 3D scene (19-21.7 s)
9. Behind the scenes, logo construction (21.7-25 s)
10. Logo in light, held (25-28 s)

Each item gets 1-4 s, and a full-screen picture never stays longer than about 1 s.

## Watch out

- The blur has a reason: distance or speed. Blur on something near and still looks like a bad export.
- Change the background tone between neighbouring scenes (dark, cream, green). At this pace that contrast is what keeps the cuts readable.
- At 0.5 s per picture nobody reads a sentence. Text beats need 1 s or more and should be three or four words.
