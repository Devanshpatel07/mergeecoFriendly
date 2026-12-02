import os
import shutil
from PIL import Image, ImageDraw, ImageFilter

BASE = os.path.abspath('public/images/website-ready-images')
CANDLE_DIR = os.path.join(BASE, '02_Candle_Products')
TRANSPARENT_DIR = os.path.join(CANDLE_DIR, 'transparent-png')
PROD_1200 = os.path.join(CANDLE_DIR, 'product-1200x1200')
THUMB_600 = os.path.join(CANDLE_DIR, 'thumbnails-600x600')
GALLERY_1200 = os.path.join(CANDLE_DIR, 'gallery-1200x900')
HERO_DIR = os.path.join(BASE, '01_Hero_Images')
MFG_DIR = os.path.join(BASE, '04_Manufacturing_Unit')
DECOR_DIR = os.path.join(BASE, '06_Other_Website_Images', 'Jasmonite_Home_Decor')

for d in [PROD_1200, THUMB_600, GALLERY_1200, HERO_DIR, MFG_DIR]:
    os.makedirs(d, exist_ok=True)

for sub in ['product-1200x1200', 'gallery-1200x900', 'thumbnails-600x600', 'transparent-png']:
    os.makedirs(os.path.join(DECOR_DIR, sub), exist_ok=True)

# 1. Generate 1200x1200, 600x600 (-thumb), 1200x900 (-gallery) WebPs from real transparent PNGs
def composite_on_studio_bg(fg_rgba, target_w, target_h, bg_rgb=(248, 243, 234), padding_ratio=0.82):
    canvas = Image.new('RGB', (target_w, target_h), bg_rgb)
    # Subtle soft floor radial studio tint
    overlay = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    cx, cy = target_w // 2, int(target_h * 0.56)
    rx, ry = int(target_w * 0.42), int(target_h * 0.36)
    draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(235, 224, 212, 160))
    overlay = overlay.filter(ImageFilter.GaussianBlur(radius=max(12, target_w // 25)))
    canvas_rgba = canvas.convert('RGBA')
    canvas_rgba = Image.alpha_composite(canvas_rgba, overlay)

    w, h = fg_rgba.size
    max_w = int(target_w * padding_ratio)
    max_h = int(target_h * padding_ratio)
    scale = min(max_w / w, max_h / h)
    nw, nh = int(w * scale), int(h * scale)
    fg_resized = fg_rgba.resize((nw, nh), Image.Resampling.LANCZOS)

    # Create subtle natural contact shadow under cutout
    alpha = fg_resized.split()[3]
    shadow = Image.new('RGBA', (nw, nh), (60, 35, 80, 38))
    shadow.putalpha(alpha.point(lambda p: int(p * 0.22)))
    shadow_layer = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
    px = (target_w - nw) // 2
    py = (target_h - nh) // 2
    shadow_layer.paste(shadow, (px, py + int(target_h * 0.018)))
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(radius=max(6, target_w // 60)))

    canvas_rgba = Image.alpha_composite(canvas_rgba, shadow_layer)
    canvas_rgba.paste(fg_resized, (px, py), fg_resized)
    return canvas_rgba.convert('RGB')

pngs = sorted([f for f in os.listdir(TRANSPARENT_DIR) if f.lower().endswith('.png')])
print(f'Processing {len(pngs)} transparent candle PNGs...')
for fname in pngs:
    stem = os.path.splitext(fname)[0]
    src_path = os.path.join(TRANSPARENT_DIR, fname)
    with Image.open(src_path) as im:
        im_rgba = im.convert('RGBA')
        # Trim empty transparent margins neatly before placing
        bbox = im_rgba.getbbox()
        if bbox:
            im_rgba = im_rgba.crop(bbox)

        # 1200x1200 main image
        im_1200 = composite_on_studio_bg(im_rgba, 1200, 1200, bg_rgb=(250, 246, 238), padding_ratio=0.80)
        im_1200.save(os.path.join(PROD_1200, f'{stem}.webp'), 'WEBP', quality=90)

        # 600x600 thumbnail
        im_600 = composite_on_studio_bg(im_rgba, 600, 600, bg_rgb=(250, 246, 238), padding_ratio=0.82)
        im_600.save(os.path.join(THUMB_600, f'{stem}-thumb.webp'), 'WEBP', quality=88)

        # 1200x900 gallery image
        im_gal = composite_on_studio_bg(im_rgba, 1200, 900, bg_rgb=(245, 239, 230), padding_ratio=0.78)
        im_gal.save(os.path.join(GALLERY_1200, f'{stem}-gallery.webp'), 'WEBP', quality=90)

# 2. Populate 04_Manufacturing_Unit from real factory photos
mfg_map = {
    'public/images/factory/factory-forming-machine.webp': 'roshat-paper-cup-forming-unit.webp',
    'public/images/factory/factory-shopfloor-overview.webp': 'roshat-manufacturing-shopfloor.webp',
    'public/images/factory/factory-die-cutting.webp': 'roshat-cup-die-cutting-station.webp',
    'public/images/team/artisan-candle-making.webp': 'roshat-artisan-candle-studio.webp',
}
for src, dst_name in mfg_map.items():
    if os.path.exists(src):
        shutil.copyfile(src, os.path.join(MFG_DIR, dst_name))

# 3. Generate 1920x800 Hero slides with open clean left side for heading text overlay
def create_hero_slide(out_name, right_images, bg_top=(250, 246, 238), bg_bot=(242, 234, 248)):
    W, H = 1920, 800
    canvas = Image.new('RGB', (W, H), bg_top)
    draw = ImageDraw.Draw(canvas)
    # Soft vertical + horizontal subtle gradient on right half
    for y in range(H):
        t = y / H
        r = int(bg_top[0] * (1 - t) + bg_bot[0] * t)
        g = int(bg_top[1] * (1 - t) + bg_bot[1] * t)
        b = int(bg_top[2] * (1 - t) + bg_bot[2] * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b))

    # Decorative soft purple/green ambient circles strictly on the RIGHT half (x > 1050)
    overlay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    odraw.ellipse([1080, 60, 1880, 760], fill=(147, 112, 219, 32))
    odraw.ellipse([1220, 180, 1780, 740], fill=(46, 125, 50, 22))
    overlay = overlay.filter(ImageFilter.GaussianBlur(radius=45))
    canvas = Image.alpha_composite(canvas.convert('RGBA'), overlay)

    # Place right-side showcase image(s) cleanly in x=[1060..1860]
    if len(right_images) == 1 and right_images[0].endswith('.png'):
        with Image.open(right_images[0]) as fg:
            fg = fg.convert('RGBA')
            bbox = fg.getbbox()
            if bbox: fg = fg.crop(bbox)
            scale = min(720 / fg.width, 640 / fg.height)
            nw, nh = int(fg.width * scale), int(fg.height * scale)
            fg = fg.resize((nw, nh), Image.Resampling.LANCZOS)
            px = 1460 - nw // 2
            py = (H - nh) // 2
            canvas.paste(fg, (px, py), fg)
    elif len(right_images) >= 2:
        positions = [(1080, 110, 420, 420), (1440, 240, 420, 420)]
        for idx, path in enumerate(right_images[:2]):
            if not os.path.exists(path): continue
            with Image.open(path) as fg:
                fg = fg.convert('RGBA')
                bbox = fg.getbbox()
                if bbox: fg = fg.crop(bbox)
                x0, y0, mw, mh = positions[idx]
                scale = min(mw / fg.width, mh / fg.height)
                nw, nh = int(fg.width * scale), int(fg.height * scale)
                fg = fg.resize((nw, nh), Image.Resampling.LANCZOS)
                canvas.paste(fg, (x0 + (mw - nw) // 2, y0 + (mh - nh) // 2), fg)

    canvas.convert('RGB').save(os.path.join(HERO_DIR, out_name), 'WEBP', quality=90)

# Slide 1: Rosette Blush Rose Pillar & Scalloped Peony
create_hero_slide(
    'roshat-hero-candles-collection.webp',
    [
        os.path.join(TRANSPARENT_DIR, 'roshat-rose-pillar-candle-blush-pink.png'),
        os.path.join(TRANSPARENT_DIR, 'roshat-scalloped-tray-peony-candle.png'),
    ]
)

# Slide 2: Assorted Floral & Seashell Candles
create_hero_slide(
    'roshat-hero-floral-gifting.webp',
    [
        os.path.join(TRANSPARENT_DIR, 'roshat-floral-candles-assorted-pastel.png'),
        os.path.join(TRANSPARENT_DIR, 'roshat-seashell-shaped-floral-candles.png'),
    ]
)

# Slide 3: Double Tray & Flower Cluster Candles
create_hero_slide(
    'roshat-hero-festive-trays.webp',
    [
        os.path.join(TRANSPARENT_DIR, 'roshat-double-tray-floral-candles.png'),
        os.path.join(TRANSPARENT_DIR, 'roshat-flower-cluster-candles-pink-and-yellow.png'),
    ]
)

# Slide 4: Manufacturing Unit Machine framed on right half
W, H = 1920, 800
s4 = Image.new('RGBA', (W, H), (250, 246, 238, 255))
mfg_src = os.path.join(MFG_DIR, 'roshat-paper-cup-forming-unit.webp')
if os.path.exists(mfg_src):
    with Image.open(mfg_src) as mfg:
        mfg = mfg.convert('RGBA')
        scale = min(760 / mfg.width, 580 / mfg.height)
        nw, nh = int(mfg.width * scale), int(mfg.height * scale)
        mfg = mfg.resize((nw, nh), Image.Resampling.LANCZOS)
        # Rounded mask
        mask = Image.new('L', (nw, nh), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, nw, nh], radius=36, fill=255)
        s4.paste(mfg, (1460 - nw // 2, (H - nh) // 2), mask)
s4.convert('RGB').save(os.path.join(HERO_DIR, 'roshat-hero-manufacturing-unit.webp'), 'WEBP', quality=90)

print('01_Hero_Images:', sorted(os.listdir(HERO_DIR)))
print('02_Candle_Products product-1200x1200:', len(os.listdir(PROD_1200)))
print('02_Candle_Products thumbnails-600x600:', len(os.listdir(THUMB_600)))
print('02_Candle_Products gallery-1200x900:', len(os.listdir(GALLERY_1200)))
print('04_Manufacturing_Unit:', sorted(os.listdir(MFG_DIR)))
