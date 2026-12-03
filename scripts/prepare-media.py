"""
Prepare web-ready media from the original property assets in /assets-src.

- Strips the doubled extensions in the source filenames (".jpg.jpg", ".jpg.heic").
- Crops away captions that were burned into some source photos (social-media
  overlays such as "Breakfast by the Pool 9:30 AM"), so the photography can be
  used full-bleed. Crops are defined per file in CROPS below.
- Writes responsive WebP renditions plus one JPEG fallback per image.
- Re-muxes / trims the videos (audio removed: all video on the site is muted),
  and extracts poster frames.
- Writes src/content/media-manifest.json with intrinsic sizes for every image.

Usage:
    python scripts/prepare-media.py --ffmpeg <path-to-ffmpeg>
Requires Pillow and pillow-heif (pip install pillow pillow-heif).
"""
import argparse
import json
import os
import re
import subprocess
from PIL import Image, ImageOps

try:
    import pillow_heif

    pillow_heif.register_heif_opener()
except ImportError:  # the ".heic" files supplied are actually JPEG data
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets-src")
OUT = os.path.join(ROOT, "public", "media")
MANIFEST = os.path.join(ROOT, "src", "content", "media-manifest.json")

WIDTHS = [640, 1080, 1600]

# Fractional crop boxes (left, top, right, bottom) for photos that carry
# burned-in captions / watermarks. Everything else is used uncropped.
SOCIAL_FRAME = (0, 0.115, 1, 0.86)  # removes top watermark + bottom caption bar
CROPS = {
    "elanluxuria-dining-breakfast-01": SOCIAL_FRAME,
    "elanluxuria-dining-lunch-01": SOCIAL_FRAME,
    "elanluxuria-experience-evening-safari": SOCIAL_FRAME,
    "elanluxuria-experience-morning-safari": SOCIAL_FRAME,
    "elanluxuria-experience-private-pool": SOCIAL_FRAME,
    "elanluxuria-intro-02": (0, 0.115, 1, 0.78),
    "elanluxuria-property-01": (0, 0, 1, 0.74),
    "elanluxuria-room-05": (0, 0, 1, 0.845),
    # village photo is a framed print on a white mat: detected automatically
    "elanluxuria-experience-village": "auto-mat",
}

# Files intentionally not exported:
#  - intro-01 is a branded graphic (collage + "Welcome to Élan" text), not photography.
#  - experience-breakfast-pool / experience-curated-lunch are byte-identical
#    duplicates of the dining breakfast / lunch photos.
SKIP = {
    "elanluxuria-intro-01",
    "elanluxuria-experience-breakfast-pool",
    "elanluxuria-experience-curated-lunch",
}


def clean_name(filename):
    return re.sub(r"(\.(jpg|jpeg|png|heic|mp4))+$", "", filename, flags=re.I)


def detect_mat(im, thresh=235):
    """Return bbox of the photo inside a light mat/border."""
    g = im.convert("L")
    w, h = g.size
    px = g.load()

    def dark_ratio_row(y):
        return sum(1 for x in range(0, w, 4) if px[x, y] < thresh) / (w / 4)

    def dark_ratio_col(x):
        return sum(1 for y in range(0, h, 4) if px[x, y] < thresh) / (h / 4)

    top = next(y for y in range(h) if dark_ratio_row(y) > 0.5)
    bottom = next(y for y in range(h - 1, 0, -1) if dark_ratio_row(y) > 0.5)
    left = next(x for x in range(w) if dark_ratio_col(x) > 0.5)
    right = next(x for x in range(w - 1, 0, -1) if dark_ratio_col(x) > 0.5)
    inset = 6  # stay clear of any soft edge
    return (left + inset, top + inset, right - inset, bottom - inset)


def process_images():
    manifest = {}
    src_dir = os.path.join(SRC, "images")
    out_dir = os.path.join(OUT, "img")
    os.makedirs(out_dir, exist_ok=True)
    for f in sorted(os.listdir(src_dir)):
        name = clean_name(f)
        if name in SKIP:
            continue
        im = ImageOps.exif_transpose(Image.open(os.path.join(src_dir, f))).convert("RGB")
        crop = CROPS.get(name)
        if crop == "auto-mat":
            im = im.crop(detect_mat(im))
        elif crop:
            w, h = im.size
            l, t, r, b = crop
            im = im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))
        w, h = im.size
        widths = [x for x in WIDTHS if x < w] + [min(w, WIDTHS[-1])]
        widths = sorted(set(widths))
        for tw in widths:
            th = round(h * tw / w)
            r = im if tw == w else im.resize((tw, th), Image.LANCZOS)
            r.save(os.path.join(out_dir, f"{name}-{tw}.webp"), "WEBP", quality=80, method=6)
        fb_w = min(w, 1080)
        fb = im if fb_w == w else im.resize((fb_w, round(h * fb_w / w)), Image.LANCZOS)
        fb.save(os.path.join(out_dir, f"{name}.jpg"), "JPEG", quality=80, optimize=True, progressive=True)
        # tiny blurred placeholder colour
        avg = im.resize((1, 1), Image.BOX).getpixel((0, 0))
        manifest[name] = {
            "w": w,
            "h": h,
            "widths": widths,
            "fallbackWidth": fb_w,
            "color": "#%02x%02x%02x" % avg,
        }
        print(f"img  {name:45s} {w}x{h} -> {widths}")
    return manifest


def process_logo():
    out_dir = os.path.join(OUT, "logo")
    os.makedirs(out_dir, exist_ok=True)
    src = os.path.join(SRC, "logo", "elanluxuria-logo.png.png")
    im = Image.open(src).convert("RGBA")
    im = im.crop(im.getbbox())
    im.save(os.path.join(out_dir, "elanluxuria-logo.png"), optimize=True)
    im.save(os.path.join(out_dir, "elanluxuria-logo.webp"), "WEBP", quality=90)
    # Separate the leopard mark (first band of opaque rows) from the wordmark.
    alpha = im.split()[3]
    w, h = im.size
    rows = [alpha.crop((0, y, w, y + 1)).getbbox() is not None for y in range(h)]
    y = 0
    while y < h and rows[y]:
        y += 1
    mark = im.crop((0, 0, w, y))
    mark = mark.crop(mark.getbbox())
    mark.save(os.path.join(out_dir, "elanluxuria-mark.png"), optimize=True)
    mark.save(os.path.join(out_dir, "elanluxuria-mark.webp"), "WEBP", quality=90)
    print(f"logo {im.size}, mark {mark.size}")
    return {"logo": {"w": w, "h": h}, "mark": {"w": mark.size[0], "h": mark.size[1]}}


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def process_videos(ffmpeg):
    out_dir = os.path.join(OUT, "video")
    os.makedirs(out_dir, exist_ok=True)
    src_dir = os.path.join(SRC, "videos")
    hero = os.path.join(src_dir, "elanluxuria-hero.mp4.mp4")
    vision = os.path.join(src_dir, "elanluxuria-vision.mp4.mp4")

    # Hero: native 360x640, stream copied (no re-encode, no upscale), audio removed.
    run([ffmpeg, "-y", "-i", hero, "-c:v", "copy", "-an", "-movflags", "+faststart",
         os.path.join(out_dir, "elanluxuria-hero.mp4")])
    run([ffmpeg, "-y", "-ss", "0.4", "-i", hero, "-frames:v", "1", "-q:v", "3",
         os.path.join(out_dir, "elanluxuria-hero-poster.jpg")])

    # Vision: the last ~4.8s is a white contact end-card; trim it so the
    # section loops on footage only. Native 720x1280, audio removed.
    run([ffmpeg, "-y", "-i", vision, "-t", "23.2", "-an", "-c:v", "libx264", "-crf", "23",
         "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
         os.path.join(out_dir, "elanluxuria-vision.mp4")])
    run([ffmpeg, "-y", "-ss", "1.0", "-i", vision, "-frames:v", "1", "-q:v", "3",
         os.path.join(out_dir, "elanluxuria-vision-poster.jpg")])
    print("video done")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--skip-video", action="store_true")
    a = ap.parse_args()
    data = {"images": process_images(), **process_logo()}
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2)
    if not a.skip_video:
        process_videos(a.ffmpeg)
