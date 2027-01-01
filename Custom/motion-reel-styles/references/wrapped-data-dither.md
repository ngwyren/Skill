# Wrapped: dark data, dither, decoding type

Reference: [q.vg_thedsgnr, year recap 2026](https://www.instagram.com/p/Dhnr_INsiNe/), 1:57, landscape.

**Feel:** a machine reading back a year of work. Loud, technical, full of pictures.

**Pace:** a strong picture change about every 1.0 s (middle half: 0.75-2.0 s). 58% of frames are dark.

**Sound:** 160 BPM, one beat 0.375 s, one bar 1.5 s. The cuts follow it: 54% of all picture changes are within 50 ms of a beat (27% would be by chance), and the strongest ones centre on it exactly. The whip's 0.4 s per stop is one beat, and big scene changes fall on bars or half bars. The opening is 8-10 dB quieter until the burst at 0:06. It gets quieter again for 5 s before the ending (1:32-1:37), which is the loudest part.

## Look

| Role | Value |
|---|---|
| Background | `#120d0e`, nearly black and slightly warm |
| Text | off-white, one plain sans serif, medium weight |
| Accent | the featured project's own colour; here blue `#0940d5` to `#0952e1` |
| Second accent, very little | lime `#ddf880` |
| Opening background | `#f7f5f8`, before the world turns dark |

**Texture:** faint blocks of code over the whole dark background, some lines slowly lighting up. People and objects built from characters or pixel cells. A small file-name label beside each picture.

## Moves

| Move | At | How |
|---|---|---|
| **Decoding type** | 0:00.3 | Each letter runs through patterned blocks (stripes, checks, solid) and becomes the real letter, left to right. The word is done in about 0.6 s. |
| **Picture board grows** | 0:00.5-0:02.4 | Pictures pop up around the title from the centre outwards. Each is a grey block first and the real picture about 0.2 s later, turned a few degrees. |
| **Whip through pictures** | 0:02.5-0:06 | The camera flies over the same board: about 0.4 s per stop, 0.2 s of blurred whip and 0.2 s nearly still. The last stretch drops the stops to build pressure, then lands on one picture. |
| **Burst into another world** | 0:06.0-0:06.5 | The last picture rushes at the camera with zoom blur, and the white board becomes a dark 3D space with the same pictures floating in it. |
| **Chapter card** | 1:01.3 | The old picture is sliced into horizontal strips (0.2 s). Giant letters jump in groups of 1-2, each 0.1-0.2 s. Then the full project name at medium size, held about 1.1 s. |
| **Picture opens with dither** | 1:03.0 | The frame opens from about half height to full in 0.1 s. Pixel cells scattered over the picture clear within 0.3-0.4 s. |
| **Wall of work** | 0:52, 1:12, 1:31 | A few pictures become a full grid that slides slowly. |
| **Ending** | 1:38-1:57 | All the work comes back in the 3D space, the year breaks into particles, they gather into the logo, and the logo dissolves. |

## Scene order

1. Title decodes, picture board grows (0-2.5 s)
2. Whip through the board, burst into the dark world (2.5-7 s)
3. Title of the year in the 3D world (7-13 s)
4. The biggest project, told at length (about 45 s here)
5. The other projects: each gets a chapter card and 2-5 picture beats (5-7 s each)
6. Everything returns in 3D, then the logo (about 19 s)

For a 30-second version keep 1, 2, one chapter of 8 s, three chapters of 4 s, and the logo.

## Watch out

- The code texture stays faint. If it competes with the title, lower its opacity first.
- Dither belongs to arrivals. A picture that keeps its pixel cells looks broken.
- Whip blur follows the direction of travel. A plain Gaussian blur looks like a focus fault.
