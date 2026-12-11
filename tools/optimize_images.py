#!/usr/bin/env python3
"""Build optimized site images from the original drive7.com.ua media.

Usage: python3 tools/optimize_images.py <originals_dir> <stills_dir>

<originals_dir> holds the files downloaded from drive7.com.ua/wp-content/uploads,
<stills_dir> holds frames extracted from drive7-video-2025.mp4 (named t<sec>.jpg).
Output goes to assets/img/. Every photo is written as WebP in several widths
(name-<w>.webp) so pages can serve them through srcset.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

SRC = Path(sys.argv[1])
ST = Path(sys.argv[2])
OUT = Path(__file__).resolve().parent.parent / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)
G = SRC  # gallery photos live with the other originals


def save_widths(im, name, widths, q=78):
    im = ImageOps.exif_transpose(im).convert("RGB")
    made = []
    for w in widths:
        if w > im.width:
            w = im.width
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(OUT / f"{name}-{w}.webp", "WEBP", quality=q, method=6)
        made.append(w)
    return made


def crop_ratio(im, ratio, fx=0.5, fy=0.5):
    """Crop to width/height ratio around focal point (fx, fy)."""
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio)
        x = min(max(0, round(w * fx - nw / 2)), w - nw)
        return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio)
    y = min(max(0, round(h * fy - nh / 2)), h - nh)
    return im.crop((0, y, w, y + nh))


def photo(src, name, widths=(640, 1280), ratio=None, fx=0.5, fy=0.5, q=78):
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
    if ratio:
        im = crop_ratio(im, ratio, fx, fy)
    return save_widths(im, name, widths, q)


def cutout(src, name, width=720):
    im = Image.open(src).convert("RGBA")
    im = im.crop(im.getbbox())
    im.thumbnail((width, width))
    im.save(OUT / f"{name}.webp", "WEBP", quality=85, method=6)


# --- Brand -----------------------------------------------------------------
logo = Image.open(SRC / "drive7-logo-2025_2-min.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
logo.save(OUT / "logo.png", optimize=True)
logo.save(OUT / "logo.webp", "WEBP", quality=92, method=6)
# Light variant for dark backgrounds: graphite/grey parts become light, red stays.
px = logo.load()
light = logo.copy()
lp = light.load()
for y in range(logo.height):
    for x in range(logo.width):
        r, g, b, a = px[x, y]
        if a and max(r, g, b) - min(r, g, b) < 40:  # neutral (grey/graphite) pixel
            v = 255 - int((r + g + b) / 3 * 0.55)
            lp[x, y] = (v, v, v, a)
light.save(OUT / "logo-light.webp", "WEBP", quality=92, method=6)
light.save(OUT / "logo-light.png", optimize=True)

fav = Image.open(SRC / "cropped-cropped-favicon_drive7_1-192x192.png").convert("RGBA")
fav.save(OUT / "favicon-192.png", optimize=True)
fav.resize((180, 180), Image.LANCZOS).save(OUT / "apple-touch-icon.png", optimize=True)
fav.resize((32, 32), Image.LANCZOS).save(OUT / "favicon-32.png", optimize=True)

# --- Vehicles (category cut-outs) -----------------------------------------
cutout(SRC / "drive7-skuter-2025-min.png", "cat-a1")
cutout(SRC / "Drive7-2.png", "cat-a")
cutout(SRC / "drive7-skuter-2025-min1-min.png", "cat-b1")
cutout(SRC / "Drive7-1.png", "cat-b")

# --- Key photos -------------------------------------------------------------
P = "photo_2022-03-27-"
photo(G / f"{P}21.28.54.jpeg", "hero", (720, 1080, 1280))
photo(G / f"{P}21.28.45.jpeg", "practice-wheel", (640, 1080))
photo(G / f"{P}21.28.50.jpeg", "car-red", (640, 1080))
photo(G / f"{P}21.24.17.jpeg", "instructor-blue", (640, 1080))
photo(G / f"{P}21.24.48.jpeg", "office", (480, 853))
photo(SRC / f"{P}21.22.31.jpeg", "teacher", (640, 1080))
photo(SRC / "drive7-instruktory-2025-min_2.jpg", "team", (720, 1280))
photo(SRC / "15.jpg", "news-2017", (600, 900))

# Video stills (1280x720)
photo(ST / "t23.jpg", "theory-class", (640, 1280))
photo(ST / "t25.jpg", "theory-students", (640, 1280))
photo(ST / "t11.jpg", "consult", (640, 1280))
photo(ST / "t52.jpg", "autodrome", (640, 1280))
photo(ST / "t35.jpg", "autodrome-team", (640, 1280))
photo(ST / "t41.jpg", "autodrome-quad", (640, 1280))
photo(ST / "t50.jpg", "practice-instructor", (640, 1280))
photo(ST / "t71.jpg", "licence", (640, 1280))
photo(ST / "t30.jpg", "autodrome-wide", (640, 1280))
photo(ST / "t9.jpg", "video-poster", (960, 1280), q=72)

# --- Instructors: remove the name caption baked into the bottom of the photo ---
INSTR = {
    "11.56.05": "vasyl", "11.56.07": "dmytro", "11.56.10": "lyubomyr",
    "11.56.16": "orest", "11.56.30": "roman",
}
for stamp, slug in INSTR.items():
    im = Image.open(SRC / f"photo_2025-07-23-{stamp}.jpeg")
    im = im.crop((0, 0, im.width, round(im.height * 0.70)))
    im = crop_ratio(im, 4 / 3.6, 0.25 if slug == "lyubomyr" else 0.5, 0.5)
    save_widths(im, f"instructor-{slug}", (480, 800))

# --- Gallery -------------------------------------------------------------------
stamps = [
    "21.28.54", "21.24.05", "21.28.50", "21.24.08", "21.28.06", "21.24.22",
    "21.24.28", "21.28.45", "21.24.32", "21.24.11", "21.28.33", "21.24.34",
    "21.24.35", "21.28.17", "21.24.42", "21.24.15", "21.28.38", "21.24.48",
    "21.28.42", "21.24.24", "21.28.56", "21.24.26", "21.29.02", "21.24.37",
    "21.29.10", "21.24.41", "21.29.17", "21.24.50", "21.24.52", "21.29.13",
    "21.24.54", "21.24.56", "21.28.00", "21.28.03", "21.28.21", "21.24.17",
]
meta = []
for i, s in enumerate(stamps, 1):
    im = ImageOps.exif_transpose(Image.open(G / f"{P}{s}.jpeg"))
    name = f"g-{i:02d}"
    save_widths(im, name, (480, 1280))
    meta.append((name, im.width, im.height))
for i, s in enumerate(["t23", "t52", "t41", "t35", "t50", "t71"], len(stamps) + 1):
    im = Image.open(ST / f"{s}.jpg")
    name = f"g-{i:02d}"
    save_widths(im, name, (480, 1280))
    meta.append((name, im.width, im.height))
(OUT / "gallery.txt").write_text("\n".join(f"{n} {w} {h}" for n, w, h in meta))

# --- Open Graph image ------------------------------------------------------------
og = crop_ratio(Image.open(G / f"{P}21.28.54.jpeg").convert("RGB"), 1200 / 630, 0.55, 0.45)
og = og.resize((1200, 630), Image.LANCZOS)
lg = logo.copy()
lg.thumbnail((330, 330))
pad = Image.new("RGBA", (lg.width + 40, lg.height + 30), (255, 255, 255, 240))
pad.alpha_composite(lg, (20, 15))
og = og.convert("RGBA")
og.alpha_composite(pad, (40, 40))
og.convert("RGB").save(OUT / "og-image.jpg", quality=84, optimize=True, progressive=True)
print("done")
