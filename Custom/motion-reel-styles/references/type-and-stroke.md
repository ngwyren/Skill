# Type & Stroke: words carry the film, lines draw themselves

For a film in which the words are the picture: a manifesto, a hiring post, a lyric or slogan film, a studio reel, a brand line that must be felt. Also the place to look up one type or stroke move for another pack.

Learned from [Buff Motion](https://www.buffmotion.com/) (site, 50 s reel, one hiring post) and [OVO Egg Tart by The Lab](https://www.thelabsaigon.com/work/ovo-egg-tart), with the type moves of the four packs beside them. Ready to run: `assets/templates/kinetic-type.jsx`, a 24-second film in After Effects.

## The five ideas

1. **Every word moves the way it means.** "Bounce" appears on the hit of a ball, "slide" slides, "falls apart" falls apart. Decide the verb of each word before its curve.
2. **A line is drawn by a hand, not by an ease.** The pen races along the straights and nearly stops in every bend. One smooth ease over the whole path is what makes a drawn line look like a progress bar.
3. **The letter becomes the transition.** An outline that fattens until it has swallowed the screen, a ball that fills it, a line that wipes it: the next scene stands on the colour the last one left.
4. **Size is the contrast.** Draw back to about half, then burst to full in four frames. The small state makes the big one big.
5. **One word at a time when it is fast, whole lines when it must be read.** 3 to 7 frames a word in a run, then a line that stays for a second.

## Strokes

Read from the keyframes in Buff's own site files (50 frames a second), so these are exact.

| What | Numbers |
|---|---|
| Build | one path, one stroke, one trim path on **End**. Butt caps; mitre or bevel joins |
| Width | fat: 7 to 18% of the picture's width. Thin: about 1%. Nothing in between |
| Keys on End | 7 to 12 for a squiggle, **one at each bend**. Between two bends about `.4, .07, .33, .96` |
| Hold | 1 to 2 frames without movement at one bend, before the last stretch |
| Landing | the stretch after the last bend, 2 to 26% of the path, takes about a third of the time |
| Length | 0.66 to 1.0 s for 3 to 5 bends, 1.3 to 1.7 s for a long one |
| Leaving | trim **Start** along the same path, 0.5 to 0.8 s. The line runs off; it never fades |
| As a transition | Start sets off while End still has its last 2% to go, so the line covers the screen and is already leaving |

Example, the page transition: End 0, 17, 36, 68, 88, 88, 98.5, 100% at 0, 7, 13, 18, 22, 23, 32, 51 frames. Start 0, 2.5, 82, 100% at 33, 43, 64, 74.

**Arrow.** The shaft draws in 0.36 s and speeds up all the way. Both head strokes start at the frame the shaft arrives, take 0.26 s, pull back to 90% and settle at 93%.

**Flat-pen ribbon** ("Buff" written over the block letters REEL). One handwritten line, 1.9 s, with rests of about 0.15 s between letters; the ribbon shows its edge in another shade, and some block letters lie in front of it and some behind. In After Effects: the same path 17 times, each copy shifted a few pixels along the nib (a repeater inside the group), plus one thin copy as the lit edge. Choose which letters lie in front so that the word can still be read.

**Marker ring.** An ellipse of about 400 degrees, so the ends overlap, drawn in 0.2 to 0.25 s in the reel (slower in the template). Three short ticks at one corner follow two frames apart.

**Line round the frame.** It starts as thick as a sixth of the screen, thins to a hair as it travels, turns into the wipe to the next scene, and ends as the full stop of the last word. One object, four jobs.

**Underline to box.** The underline of one word runs on and draws the box round the next words (0.45 s); they appear when it closes.

## The outline that swallows the screen (OVO)

The word stands still. Then its outline grows round, in the colour of the letters: hardly visible for the first half, then everything at once. Measured at 15 frames a second: width about 1, 3, 10, 55, 100% at 20, 40, 60, 80, 100% of 0.3 to 0.4 s, which is close to `.85, 0, .8, .6`. The next word is already in place at about 80%, before the old background is gone, and takes the next colour. Its second line follows 0.2 s later.

In After Effects: stroke colour equal to the fill, round joins (`lineJoinType`, the property is not called `lineJoin`), a text animator with **Stroke Width** from 0 up. The width stops at 1,000, so set the text small and scale the layer up, or the stroke cannot reach the corners.

More from the same film:

- **Poured logo** (2.4 s): a thin stream from above feeds the line that is drawn; the stream swings with the pen, drops pile up and melt into the letter.
- **One shape becomes the pattern:** the scalloped ring grows past the frame, its bumps become teeth, the teeth stretch down into stripes (0.9 s), the stripes get thin and many, and stay as the ground under all the text.
- **The screen becomes the poster:** the full-screen pattern shrinks to a sheet in the middle while the product lands on it, then one sheet becomes three.

## Type moves

Times at 30 frames a second. "From" is where it was seen.

| Move | How | From |
|---|---|---|
| Roll in | each letter comes out of a tight mask in 12 to 13 frames, 1 to 2.5 frames apart; a second line 8 frames later | Buff, Hectre |
| Up and down | one word rises from below, the next drops from above; they leave the way they were going, 7 to 8 frames a letter, speeding up | Hectre |
| Draw back and burst | the lines shrink to 50 to 80% in 5 to 9 frames, rest 2, then fly apart to full size in 4 to 10. A picture flips open from a flat line between them (X rotation 90 to 0) | Buff |
| One word at a time | 3 to 7 frames each, tracking closing in from wide | Buff |
| Falls apart | the last word of a run: every letter turns upside down and drifts on its own | Buff |
| Ball on letters | the word springs up on the hit; each letter the ball touches gives way to 70% and comes back | Buff |
| Long slide | a line wider than the screen runs left, its letters light up from pale to white, then the camera draws back to show the whole | Buff |
| Giant letters | 2 to 3 frames each, larger than the screen, then the whole word at a medium size for a second | Wrapped |
| Slices | the picture is cut into six strips that leave left and right, 1 to 3 frames apart | Wrapped |
| Wall of one word | rows in different weights run against each other, tilted; a hit every half beat changes the colours | Wrapped |
| List | a new line every 3 frames with a coloured band running down two lines behind the front; it folds from the top, 2 frames a line | Buff |
| Digits with pictures | the picture inside starts as coarse blocks and is sharp after half a second | Hectre |
| Depth | words far apart in space, the camera whips from one to the next, loose letters in between | Island |
| Erase | from the last letter, 1.5 frames a letter | ElevenLabs |

Buff's own ease for things that arrive: `0, .837, .2, .999` over 0.6 s, a little harder than this skill's enter curve. Staggers 0.025 to 0.1 s.

## Build it

Run `assets/templates/kinetic-type.jsx` in After Effects (File > Scripts > Run Script File). Everything that changes is in the block `CFG` at the top: words, colours, fonts, pictures. It is timed for 120 beats a minute, and every scene puts a marker on the film.

- Its helpers can be used alone: `ink` (a pen line with a key at each bend; kind 1 in the list of points marks a bend, 2 a sharp corner), `marker`, `snake`, `swell`, `roll`, `split`.
- The handwritten word is the list of points `RIBBON`. It says "lab"; another word needs its own points. After changing `sign`, look at the last second and set `signFront` so that no thin letter (I, L, J) is hidden behind a stem of the ribbon.
- Short words fit best: see the comments beside each word. After changing them, look at stills of every scene.
- Fonts are those of a Mac. Pick others that carry the marks of the language; many display fonts lack the Vietnamese ones.
- **Keep pictures away from Vietnamese marks.** A picture that overlaps the top of a line hides the accent and changes the word.

## Sound

A soft whoosh with its loudest moment on the burst or the swallow, a click where each drawn line lands, paper under the pen lines, one deep hit when the big word arrives. Keep the sum under -2 dB, because After Effects adds the layers up without a limiter.

## How sure this is

Stroke numbers, site eases: read from the files, exact. Times in the videos: frames sampled at 10 to 20 a second, so right to about two frames. The poured logo, the shape that becomes the pattern, the screen that becomes the poster, underline to box and erase were only studied, not built. Everything else was built and its stills compared with the sources on 2027-01-02. The sound of both sources was not studied.
