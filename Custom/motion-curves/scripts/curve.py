"""Print one easing curve in the form each tool wants.

python curve.py 80/80
python curve.py 0.34,1.56,0.64,1 --from 0 --to 100 --seconds 0.5
"""
import argparse


def parse(text):
    if '/' in text:  # 80/80: percent of influence out of the first key and into the second
        a, b = (float(v) for v in text.split('/'))
        c = (a / 100, 0.0, 1 - b / 100, 1.0)
    else:
        c = tuple(float(v) for v in text.split(','))
    if len(c) != 4:
        raise argparse.ArgumentTypeError('a curve is x1,y1,x2,y2 or out/in, such as 80/80')
    if not (0 <= c[0] <= 1 and 0 <= c[2] <= 1):
        raise argparse.ArgumentTypeError('x1 and x2 must be between 0 and 1')
    return c


def bez(p1, p2, t):
    return 3 * p1 * t * (1 - t) ** 2 + 3 * p2 * t * t * (1 - t) + t ** 3


def at(c, x):
    """Progress at a share x of the time."""
    lo, hi = 0.0, 1.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if bez(c[0], c[2], mid) < x:
            lo = mid
        else:
            hi = mid
    return bez(c[1], c[3], (lo + hi) / 2)


def ae(c, dv, dt):
    """(influence, speed) leaving the first key, then entering the second."""
    out, into = max(c[0], .001), max(1 - c[2], .001)
    return (out * 100, c[1] / out * dv / dt), (into * 100, (1 - c[3]) / into * dv / dt)


def stats(c, n=1000):
    ys = [at(c, i / n) for i in range(n + 1)]
    return min(ys), max(ys), max(abs(b - a) * n for a, b in zip(ys, ys[1:]))


def main():
    p = argparse.ArgumentParser(description='One easing curve in the form each tool wants.')
    p.add_argument('curve', type=parse, help='x1,y1,x2,y2 or out/in such as 80/80')
    p.add_argument('--from', dest='a', type=float, default=0)
    p.add_argument('--to', dest='b', type=float, default=100)
    p.add_argument('--seconds', type=float, default=1)
    o = p.parse_args()
    if o.seconds <= 0:
        p.error('--seconds must be more than 0')
    c = o.curve
    n = [f'{v:.4f}'.rstrip('0').rstrip('.') for v in c]
    lo, hi, top = stats(c)
    (oi, os), (ii, is_) = ae(c, o.b - o.a, o.seconds)
    print('CSS            cubic-bezier(' + ', '.join(n) + ')')
    print('Motion         ease: [' + ', '.join(n) + ']')
    print('Remotion       Easing.bezier(' + ', '.join(n) + ')')
    print(f'GSAP           CustomEase.create("curve", "M0,0 C{n[0]},{n[1]} {n[2]},{n[3]} 1,1")')
    print(f'Lottie         "o": {{"x": [{n[0]}], "y": [{n[1]}]}}, "i": {{"x": [{n[2]}], "y": [{n[3]}]}}')
    print(f'After Effects  {o.a:g} to {o.b:g} in {o.seconds:g} s: out {oi:.2f}% at {os:.2f}/s, in {ii:.2f}% at {is_:.2f}/s')
    print('Progress       ' + ', '.join(f'{q}%: {at(c, q / 100) * 100:.1f}%' for q in (25, 50, 75)))
    print(f'Range          pulls back {max(0, -lo) * 100:.1f}%, overshoots {max(0, hi - 1) * 100:.1f}%, top speed {top:.1f}x the average')


if __name__ == '__main__':
    main()
