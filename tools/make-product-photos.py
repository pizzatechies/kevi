"""Crops the original product photos in tools/photos/ into web images for the shop.

    python3 tools/make-product-photos.py

For every product it writes
  assets/img/products/<id>.jpg         square close-up (1080x1080) used on product cards and ads
and for each source photo
  assets/img/products/full/<name>.jpg  the whole photo (max 1200px tall) shown as an extra view

To add a product photo: drop the original in tools/photos/, add a line to PRODUCTS below with the
square crop box (left, top, right, bottom) in the original photo's pixels, and run the script.
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "photos"
OUT = ROOT / "assets" / "img" / "products"
FULL = OUT / "full"

# id: (source photo, square crop box)
PRODUCTS = {
    # Earrings — NYH crystal huggie card
    "kv-e03": ("earrings-card.jpg", (250, 740, 550, 1040)),
    "kv-e04": ("earrings-card.jpg", (520, 710, 820, 1010)),
    "kv-e05": ("earrings-card.jpg", (210, 1000, 510, 1300)),
    # Bracelets — four-leaf clover, stainless steel
    "kv-b01": ("bracelet-black-gold.jpg", (255, 455, 775, 975)),
    "kv-b02": ("bracelet-red.jpg", (380, 400, 900, 920)),
    "kv-b04": ("bracelets-group.jpg", (280, 660, 740, 1120)),
    "kv-b05": ("bracelet-silver-sunburst.jpg", (255, 470, 775, 990)),
}

# extra "full view" images: output name -> (source photo, optional crop box)
FULL_VIEWS = {
    "earrings-card": ("earrings-card.jpg", (150, 380, 1010, 1380)),
    "bracelet-black-gold": ("bracelet-black-gold.jpg", None),
    "bracelet-red": ("bracelet-red.jpg", None),
    "bracelet-silver-sunburst": ("bracelet-silver-sunburst.jpg", None),
    "bracelets-group": ("bracelets-group.jpg", None),
}


def load(name):
    return ImageOps.exif_transpose(Image.open(SRC / name)).convert("RGB")


def save(im, path, quality=82):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "JPEG", quality=quality, optimize=True, progressive=True)
    print(f"wrote {path.relative_to(ROOT)}  {im.size[0]}x{im.size[1]}  {path.stat().st_size // 1024} KB")


for pid, (src, box) in PRODUCTS.items():
    im = load(src).crop(box)
    size = 1080 if im.width >= 500 else 900
    im = im.resize((size, size), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=60, threshold=2))
    save(im, OUT / f"{pid}.jpg")

for name, (src, box) in FULL_VIEWS.items():
    im = load(src)
    if box:
        im = im.crop(box)
    im.thumbnail((1200, 1200), Image.LANCZOS)
    save(im, FULL / f"{name}.jpg", quality=80)
