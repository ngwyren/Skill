#!/usr/bin/env python3
"""Kiểm tra bảng màu thương hiệu: tương phản WCAG, màu dễ nhầm, và mô phỏng mù màu.

Dùng:  python3 kiem_tra_mau.py "#114634" "#FBF9ED" "#F8D145"
Trắng và đen được thêm tự động để biết màu nào làm nền chữ được.
"""
import re
import sys
from itertools import combinations


def parse(text):
    h = text.strip().lstrip("#")
    if re.fullmatch(r"[0-9a-fA-F]{3}", h):
        h = "".join(c * 2 for c in h)
    if not re.fullmatch(r"[0-9a-fA-F]{6}", h):
        sys.exit(f"Mã màu không hợp lệ: {text!r} (cần dạng #RRGGBB)")
    return "#" + h.upper()


def linear(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]


def contrast(a, b):
    def lum(h):
        r, g, b_ = linear(h)
        return 0.2126 * r + 0.7152 * g + 0.0722 * b_
    hi, lo = sorted((lum(a), lum(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


# Ma trận mô phỏng mù màu, Machado và cộng sự 2009, mức nặng nhất.
BLINDNESS = {
    "mắt thường": None,
    "mù màu đỏ": ((0.152286, 1.052583, -0.204868), (0.114503, 0.786281, 0.099216),
                  (-0.003882, -0.048116, 1.051998)),
    "mù màu lục": ((0.367322, 0.860646, -0.227968), (0.280085, 0.672501, 0.047413),
                   (-0.011820, 0.042940, 0.968881)),
}


def lab(hex_color, matrix=None):
    rgb = linear(hex_color)
    if matrix:
        rgb = [min(1, max(0, sum(m * c for m, c in zip(row, rgb)))) for row in matrix]
    r, g, b = rgb
    xyz = (
        (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047,
        0.2126 * r + 0.7152 * g + 0.0722 * b,
        (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883,
    )
    x, y, z = (v ** (1 / 3) if v > 0.008856 else 7.787 * v + 16 / 116 for v in xyz)
    return 116 * y - 16, 500 * (x - y), 200 * (y - z)


def verdict(ratio):
    if ratio >= 4.5:
        return "chữ mọi cỡ"
    if ratio >= 3:
        return "chỉ chữ lớn, biểu tượng"
    return "KHÔNG dùng cho chữ"


def main(argv):
    if not argv:
        sys.exit(__doc__)
    colors = list(dict.fromkeys(parse(a) for a in argv))
    everything = colors + [c for c in ("#FFFFFF", "#000000") if c not in colors]

    print("TƯƠNG PHẢN CHỮ / NỀN (WCAG 2.2 AA)")
    pairs = [(contrast(a, b), a, b) for a, b in combinations(everything, 2)
             if a in colors or b in colors]
    usable = [p for p in sorted(pairs, reverse=True) if p[0] >= 3]
    for ratio, a, b in usable:
        # Cắt bớt thay vì làm tròn, để 4,499 không hiện thành 4,50.
        print(f"  {a} / {b}  {int(ratio * 100) / 100:5.2f}:1  {verdict(ratio)}")
    print(f"  Còn lại {len(pairs) - len(usable)} cặp dưới 3:1, không dùng cho chữ.")

    print("\nMÀU DỄ NHẦM VỚI NHAU (Delta E 76 dưới 20)")
    found = False
    for label, matrix in BLINDNESS.items():
        for a, b in combinations(colors, 2):
            distance = sum((p - q) ** 2 for p, q in zip(lab(a, matrix), lab(b, matrix))) ** 0.5
            if distance < 20:
                found = True
                print(f"  {label}: {a} và {b} ({int(distance * 10) / 10})")
    if not found:
        print("  Không có.")
    else:
        print("  Nếu hai màu này phân biệt hai sản phẩm, thêm chữ to hoặc hình, hoặc đổi độ sáng.")

    print("\nKết quả này chỉ đúng cho màn hình. Màu in cần in thử trên chất liệu thật.")


if __name__ == "__main__":
    main(sys.argv[1:])
