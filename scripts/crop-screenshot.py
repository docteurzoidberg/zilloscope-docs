#!/usr/bin/env python3
"""Crops a screenshot of Home Assistant to a box and writes it as WebP.

Usage: python3 scripts/crop-screenshot.py SCREENSHOT.png OUT.webp LEFT TOP RIGHT BOTTOM

The box is in pixels of the screenshot. OUT is relative to the repository (public/media/...). See
illustrations/MAP.md, "Regenerating Home Assistant screenshots", for the boxes of each image.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    if len(sys.argv) != 7:
        sys.exit(__doc__.strip().split('\n\n')[1])
    from PIL import Image
    source, out = Path(sys.argv[1]), ROOT / sys.argv[2]
    box = tuple(int(v) for v in sys.argv[3:7])
    image = Image.open(source).convert('RGB').crop(box)
    out.parent.mkdir(parents=True, exist_ok=True)
    image.save(out, quality=90, method=6)
    print(f'{out.relative_to(ROOT)}: {image.width} x {image.height}, {out.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
