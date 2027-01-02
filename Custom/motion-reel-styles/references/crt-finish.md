# CRT finish: make a flat dark scene look like an old screen

Reference: [vextrstudios, After Effects tutorial](https://www.instagram.com/p/Dhp4M7_RBoB/), 0:38, landscape, 30 fps. This is a **finish**, not a pack: it goes on top of a finished dark scene. It suits Wrapped best, and any scene with numbers, data or interface on black. It fights the light grounds of ElevenLabs, Island and Hectre.

**What it does:** the same layout, before, is flat grey with thin boxes. After, the blacks are deep, the large letters behind the numbers glow and are cut by horizontal lines, and the light moves.

## The recipe as shown

Layer order, top to bottom. The values were read from the effect panels in the video.

| Layer | What is on it |
|---|---|
| Adjustment layer 3 | Magic Bullet Looks, strength 86% (chain: Colorista, Mojo II, Film Negative on a Kodak stock, Film Print on Kodak 2383, Print Bleach Bypass with silver retention 50% and exposure +1.20), then the same Deep Glow again, then Curves |
| Adjustment layer 2 | BCC Film Grain: monochromatic, amount 15, grain size 0, auto animate on, tint amount 0 |
| Adjustment layer 1 | Deep Glow: radius 1000, exposure 0.03, threshold 55%, threshold smooth 55%, blend mode Screen |
| Nulls and camera | the scene's own movement |
| CRT footage | a video clip of a real screen, blend mode **Overlay**, with **Tint** on it so it is black and white |
| The scene | interface precomp twice, both on Screen; under it one huge word in capitals, cropped by the frame; a black solid at the bottom |

Curves: a gentle S on RGB, one point pulled down at about (0.27, 0.15) and one lifted at about (0.80, 0.82).

Which of the two upper adjustment layers is on top is inferred from the order in which they are explained; the glow on the lowest one is visible. Colorista's and Mojo's own values are not shown.

Why it works: the huge word gives the lines something bright and large to cut through. Without it the overlay has only thin text to act on and hardly shows. The glow is very wide and very weak, so it lifts the air around the light instead of blurring the text.

## Without the paid plugins

Deep Glow, BCC and Magic Bullet are paid. These come with After Effects. **Not tested yet: compare with a still before relying on them.**

| In the recipe | Instead |
|---|---|
| CRT footage | White solid with Venetian Blinds (direction 90 degrees, width 6-8 px at 1080 high, small feather) over black, plus a soft bright band drifting down; precompose, Overlay. For the torn edges put Turbulent Displace, horizontal only, on the huge word. |
| Deep Glow, radius 1000 | Three Glow effects in a row, threshold about 55%, radius 40 / 150 / 400, each weaker than the last, operation Screen. Work in 16 bits or the dark falloff shows bands. |
| Film Grain 15 | Noise at 4-6% with Use Color Noise off |
| Looks | Lumetri Color with the Creative look "Kodak 5218 Kodak 2383 (by Adobe)", saturation about 50, contrast up |
| Curves | the same Curves |

## Use

1. Finish the scene first. Check that it has one very large light shape.
2. Add the overlay and the three adjustment layers in the order above.
3. Turn the finish off and on. The numbers must be as easy to read with it as without it. If not, lower the overlay before anything else.
4. Look at the exported file, not only the preview: thin lines and grain are the first things compression destroys. Lines under about 4 px turn to shimmer. Export at 40 Mbps or more, and check again at phone size.

Keep it off small text and off photographs of people. Use one strength for the whole film.

## Worth taking from the video itself

- **Before and after side by side** (0:01.8-0:03.2): the finished scene shrinks to the left, the plain one appears to the right, same frame, same moment. It proves the point in one second.
- **Text word by word:** the next word is already there in dim grey, 1-2 words ahead, rises a little and turns white. The line leaves in a short blur.
- **Only the menu stays sharp** (0:14.5-0:16.3): everything in the screen recording but the open menu is blurred, so the eye has one place to go.
- **Ghost of the sentence:** the same words, huge, in an italic serif at about 10% brightness, drift behind the small line.
- **Ground:** near black with a faint grid and small crosses at the corners of each field.
- The screen recording is never shown whole. The camera moves from panel to panel, a strong change about every 1.5-3 s.
