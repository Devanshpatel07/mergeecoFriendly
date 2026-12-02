"""Rotate website images to match the orientation in Rosette-Product-Catalog_(1).pdf."""

from __future__ import annotations

import os
from PIL import Image

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TRANSPARENT_DIR = os.path.join(
    BASE_DIR,
    'public',
    'images',
    'website-ready-images',
    '02_Candle_Products',
    'transparent-png',
)
INSTA_6_PATH = os.path.join(BASE_DIR, 'public', 'images', 'instagram', 'insta-6.webp')


def rotate_if_landscape(filename: str, transpose_op: Image.Transpose) -> None:
    path = os.path.join(TRANSPARENT_DIR, filename)
    with Image.open(path) as im:
        if im.width <= im.height:
            print(f'SKIP (already portrait {im.size}): {filename}')
            return
        rotated = im.transpose(transpose_op)
        rotated.save(path, 'PNG')
        print(f'ROTATED {im.size} -> {rotated.size}: {filename}')


def yellow_score(region: Image.Image) -> float:
    rgb = region.convert('RGB')
    pixels = list(rgb.getdata())
    if not pixels:
        return 0.0
    hits = sum(1 for r, g, b in pixels if r > 155 and g > 125 and (r - b) > 35)
    return hits / len(pixels)


def rotate_insta_6_if_horizontal() -> None:
    if not os.path.exists(INSTA_6_PATH):
        return
    with Image.open(INSTA_6_PATH) as im:
        w, h = im.size
        left_band = im.crop((0, int(h * 0.15), int(w * 0.25), int(h * 0.85)))
        top_band = im.crop((int(w * 0.15), 0, int(w * 0.85), int(h * 0.25)))
        left_y = yellow_score(left_band)
        top_y = yellow_score(top_band)
        if left_y <= top_y:
            print(f'SKIP insta-6.webp (already vertical: left={left_y:.3f}, top={top_y:.3f})')
            return
        rotated = im.transpose(Image.Transpose.ROTATE_270)
        rotated.save(INSTA_6_PATH, 'WEBP', quality=90)
        print(f'ROTATED insta-6.webp 90 deg CW (left={left_y:.3f}, top={top_y:.3f})')


def main() -> None:
    # PDF p.1 & p.14: purple roses top, tip bottom (90 deg CW)
    rotate_if_landscape('roshat-oval-tray-purple-rose-candle.png', Image.Transpose.ROTATE_270)
    # PDF p.14: round flower top, twin roses bottom (90 deg CW)
    rotate_if_landscape('roshat-double-tray-floral-candles.png', Image.Transpose.ROTATE_270)
    # PDF p.1 & p.14: round yellow/pink sunflower top, twin pink roses bottom (90 deg CW)
    rotate_if_landscape('roshat-double-tray-floral-candles-pink.png', Image.Transpose.ROTATE_270)
    # PDF p.15: pink cluster left, yellow cluster right, wicks up (90 deg CCW)
    rotate_if_landscape(
        'roshat-flower-cluster-candles-pink-and-yellow.png',
        Image.Transpose.ROTATE_90,
    )
    # Home Instagram showcase crop of pink double tray (90 deg CW)
    rotate_insta_6_if_horizontal()


if __name__ == '__main__':
    main()
