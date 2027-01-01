"""List the frame that carries each beat, so cuts and hits can be placed on it.

python beats.py 160
python beats.py 115 --fps 25 --first 0.20 --seconds 28 --every 0.5
"""
import argparse
import math


def grid(bpm, fps, first=0.0, seconds=15.0, every=1.0):
    """(beat number, exact time, frame). The frame is the last one that starts at or before the beat:
    a picture slightly before its sound goes unnoticed far longer than one after it."""
    rows, n = [], 0
    while (t := first + n * every * 60 / bpm) < seconds - .5 / fps:  # from the index each time, so nothing drifts
        rows.append((n * every, t, math.floor(t * fps + 1e-6)))
        n += 1
    return rows


def main():
    p = argparse.ArgumentParser(description='The frame that carries each beat.')
    p.add_argument('bpm', type=float)
    p.add_argument('--fps', type=float, default=30)
    p.add_argument('--first', type=float, default=0, help='seconds: where the first beat of a bar is heard')
    p.add_argument('--seconds', type=float, default=15)
    p.add_argument('--every', type=float, default=1, help='1 for beats, 0.5 for half beats, 4 for bars')
    p.add_argument('--bar', type=int, default=4, help='beats in a bar')
    o = p.parse_args()
    if min(o.bpm, o.fps, o.seconds, o.every) <= 0:
        p.error('bpm, fps, seconds and every must be more than 0')
    print(f'one beat = {60 / o.bpm:.4f} s = {60 / o.bpm * o.fps:.2f} frames')
    for b, t, f in grid(o.bpm, o.fps, o.first, o.seconds, o.every):
        print(f'{"bar " + str(int(b // o.bar) + 1) if b % o.bar == 0 else "":7} beat {b:<6g} {t:8.3f} s  frame {f}')


if __name__ == '__main__':
    main()
