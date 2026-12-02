"""Convert extracted Rosette PDF catalog images (Products 01-11) into
1200x1200, 600x600 (-thumb), and 1200x900 (-gallery) WebPs under
public/images/website-ready-images/06_Other_Website_Images/Jasmonite_Home_Decor/.
"""

from __future__ import annotations

import os
from PIL import Image, ImageOps

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXTRACT_DIR = (
    r'C:\Users\HP\.gemini\antigravity\brain\2389d486-1099-4854-be5a-b2fe3ce5f615\scratch\pdf_extract'
)
DECOR_ROOT = os.path.join(
    BASE_DIR,
    'public',
    'images',
    'website-ready-images',
    '06_Other_Website_Images',
    'Jasmonite_Home_Decor',
)
PROD_1200 = os.path.join(DECOR_ROOT, 'product-1200x1200')
THUMB_600 = os.path.join(DECOR_ROOT, 'thumbnails-600x600')
GALLERY_1200 = os.path.join(DECOR_ROOT, 'gallery-1200x900')

for d in (PROD_1200, THUMB_600, GALLERY_1200):
    os.makedirs(d, exist_ok=True)

# Mapping: output stem -> (source jpg filename, optional transpose)
ITEMS: list[tuple[str, str, Image.Transpose | None]] = [
    # 01 Starfish Trinket Tray
    ('roshat-starfish-trinket-tray', 'p03_obj054_Image20_1000x1000.jpg', None),
    # 02 Flower Shape Storage Box
    ('roshat-flower-shape-storage-box', 'p04_obj061_Image21_1000x1000.jpg', None),
    ('roshat-flower-shape-storage-box-blush-open', 'p04_obj062_Image22_1000x1000.jpg', None),
    ('roshat-flower-shape-storage-box-top-lid', 'p04_obj063_Image23_1000x1000.jpg', None),
    ('roshat-flower-shape-storage-box-terracotta', 'p04_obj064_Image24_1000x1000.jpg', None),
    # 03 Christmas Theme Decor (use upright p05_obj075 as main!)
    ('roshat-christmas-theme-decor', 'p05_obj075_Image26_1000x1000.jpg', None),
    ('roshat-christmas-theme-decor-set-view', 'p05_obj074_Image25_1000x1000.jpg', Image.Transpose.ROTATE_180),
    # 04 Oval Decoration Tray
    ('roshat-oval-decoration-tray', 'p06_obj085_Image28_1000x1000.jpg', None),
    # 05 Double Mouth Decoration Tray
    ('roshat-double-mouth-decoration-tray', 'p07_obj092_Image29_1000x1000.jpg', None),
    ('roshat-double-mouth-decoration-tray-top', 'p07_obj093_Image30_1000x1000.jpg', None),
    ('roshat-double-mouth-decoration-tray-side', 'p07_obj094_Image31_1000x1000.jpg', None),
    # 06 Oval Bubble Decoration Tray
    ('roshat-oval-bubble-decoration-tray', 'p08_obj105_Image33_1000x1000.jpg', None),
    ('roshat-oval-bubble-decoration-tray-pink', 'p08_obj106_Image34_1000x1000.jpg', None),
    # 07 Round Bubble Decoration Tray
    ('roshat-round-bubble-decoration-tray', 'p09_obj114_Image35_1000x1000.jpg', None),
    ('roshat-round-bubble-decoration-tray-green', 'p09_obj115_Image36_1000x1000.jpg', None),
    ('roshat-round-bubble-decoration-tray-caramel', 'p09_obj116_Image37_1000x1000.jpg', None),
    ('roshat-round-bubble-decoration-tray-pink', 'p09_obj117_Image38_1000x1000.jpg', None),
    ('roshat-round-bubble-decoration-tray-teal', 'p09_obj118_Image39_1000x1000.jpg', None),
    # 08 New Year Numbers (2027) (rotate sideways stone-cream 90 deg CCW so 2027 reads horizontally)
    ('roshat-new-year-numbers-2027', 'p10_obj129_Image40_1000x1000.jpg', None),
    ('roshat-new-year-numbers-2027-green', 'p10_obj130_Image41_1000x1000.jpg', None),
    ('roshat-new-year-numbers-2027-mint', 'p10_obj131_Image42_1000x1000.jpg', None),
    ('roshat-new-year-numbers-2027-cream', 'p10_obj132_Image43_1000x1000.jpg', Image.Transpose.ROTATE_90),
    # 09 Lily of the Valley Carved Tray
    ('roshat-lily-of-the-valley-carved-tray', 'p11_obj142_Image44_1000x1000.jpg', None),
    ('roshat-lily-of-the-valley-carved-tray-green', 'p11_obj143_Image45_1000x1000.jpg', None),
    ('roshat-lily-of-the-valley-carved-tray-cream', 'p11_obj144_Image46_1000x1000.jpg', None),
    # 10 Wave Shape Tray
    ('roshat-wave-shape-tray', 'p12_obj154_Image48_1000x1000.jpg', None),
    ('roshat-wave-shape-tray-green', 'p12_obj155_Image49_1000x1000.jpg', None),
    ('roshat-wave-shape-tray-cream', 'p12_obj156_Image50_1000x1000.jpg', None),
    # 11 Yarn Knitting Socks
    ('roshat-yarn-knitting-socks', 'p13_obj165_Image51_1200x1200.jpg', None),
]


def sample_corner_bg(im: Image.Image) -> tuple[int, int, int]:
    w, h = im.size
    pts = [
        im.getpixel((4, 4)),
        im.getpixel((w - 5, 4)),
        im.getpixel((4, h - 5)),
        im.getpixel((w - 5, h - 5)),
    ]
    r = sum(p[0] for p in pts) // 4
    g = sum(p[1] for p in pts) // 4
    b = sum(p[2] for p in pts) // 4
    return (r, g, b)


def build_gallery(im_sq: Image.Image) -> Image.Image:
    # Fit square studio image cleanly inside 1200x900 on matching studio corner color
    bg_color = sample_corner_bg(im_sq)
    canvas = Image.new('RGB', (1200, 900), bg_color)
    fitted = im_sq.resize((840, 840), Image.Resampling.LANCZOS)
    canvas.paste(fitted, ((1200 - 840) // 2, (900 - 840) // 2))
    return canvas


def main() -> None:
    for stem, src_file, op in ITEMS:
        src_path = os.path.join(EXTRACT_DIR, src_file)
        with Image.open(src_path) as raw:
            im = ImageOps.exif_transpose(raw).convert('RGB')
            if op is not None:
                im = im.transpose(op)

            im_1200 = im.resize((1200, 1200), Image.Resampling.LANCZOS)
            im_1200.save(os.path.join(PROD_1200, f'{stem}.webp'), 'WEBP', quality=90)

            im_600 = im.resize((600, 600), Image.Resampling.LANCZOS)
            im_600.save(os.path.join(THUMB_600, f'{stem}-thumb.webp'), 'WEBP', quality=88)

            im_gal = build_gallery(im_1200)
            im_gal.save(os.path.join(GALLERY_1200, f'{stem}-gallery.webp'), 'WEBP', quality=90)

    print(f'Generated {len(ITEMS)} Jasmonite decor assets cleanly in {DECOR_ROOT}')


if __name__ == '__main__':
    main()
