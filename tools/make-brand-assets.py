"""Builds every logo file the site and ads use from the original white logo.

    python3 tools/make-brand-assets.py

Source: tools/brand/logo-original.png (white logo on a transparent background).
Writes to assets/img/brand/ and assets/img/ (icons).
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "brand" / "logo-original.png"
BRAND = ROOT / "assets" / "img" / "brand"
IMG = ROOT / "assets" / "img"
PLUM = (47, 26, 41)        # brand dark plum  #2F1A29
INK = (42, 26, 36)         # text ink         #2A1A24

BRAND.mkdir(parents=True, exist_ok=True)
logo = Image.open(SRC).convert("RGBA")
alpha = logo.getchannel("A")

# square crop around the badge, with a little breathing room
l, t, r, b = alpha.point(lambda v: 255 if v > 8 else 0).getbbox()
side = max(r - l, b - t) + 40
cx, cy = (l + r) // 2, (t + b) // 2
box = (cx - side // 2, cy - side // 2, cx + side // 2, cy + side // 2)
a = alpha.crop(box)


def tinted(color, size):
    im = Image.new("RGBA", a.size, color + (0,))
    im.putalpha(a)
    return im.resize((size, size), Image.LANCZOS)


def save(im, path):
    im.save(path, optimize=True)
    print(f"wrote {path.relative_to(ROOT)}  {im.size[0]}x{im.size[1]}  {path.stat().st_size // 1024} KB")


save(tinted((255, 255, 255), 640), BRAND / "logo-white.png")
save(tinted(PLUM, 640), BRAND / "logo-dark.png")


def on_plum(size, scale=0.86, rounded=False):
    bg = Image.new("RGBA", (size, size), PLUM + (255,))
    inner = tinted((255, 255, 255), int(size * scale))
    off = (size - inner.size[0]) // 2
    bg.alpha_composite(inner, (off, off))
    if rounded:
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=size // 5, fill=255)
        bg.putalpha(mask)
    return bg


# Profile picture for TikTok / Instagram / Facebook / WhatsApp / Jiji (they crop to a circle)
save(on_plum(1080, 0.82).convert("RGB"), BRAND / "profile-picture.png")
# App / home-screen icons
save(on_plum(180, 0.9).convert("RGB"), IMG / "apple-touch-icon.png")
save(on_plum(192, 0.9).convert("RGB"), IMG / "icon-192.png")
save(on_plum(512, 0.9).convert("RGB"), IMG / "icon-512.png")

# Small browser-tab icon: the badge's diamond alone stays readable at 16-32 px
dl, dt, dr, db = 815, 400, 1185, 770          # diamond area in the original 2000x2000 logo
d = alpha.crop((dl, dt, dr, db))
d = d.point(lambda v: v)
for size, name in [(64, "favicon.png"), (32, "favicon-32.png")]:
    bg = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(bg).rounded_rectangle((0, 0, size - 1, size - 1), radius=size // 4, fill=PLUM + (255,))
    gem = Image.new("RGBA", d.size, (241, 213, 142, 0))
    gem.putalpha(d)
    gem = gem.resize((int(size * 0.72), int(size * 0.72)), Image.LANCZOS)
    off = (size - gem.size[0]) // 2
    bg.alpha_composite(gem, (off, off + size // 32))
    save(bg, IMG / name)

# Smaller web sizes for the site header / footer
save(tinted(PLUM, 192), BRAND / "logo-dark-192.png")
save(tinted((255, 255, 255), 320), BRAND / "logo-white-320.png")
