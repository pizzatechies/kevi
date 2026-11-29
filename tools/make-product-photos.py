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
    # Earrings — NYH crystal huggie card A (SH4198A)
    "kv-e01": ("earrings-card-a.jpg", (295, 450, 565, 720)),
    "kv-e02": ("earrings-card-a.jpg", (523, 433, 773, 683)),
    "kv-e03": ("earrings-card-a.jpg", (285, 675, 535, 925)),
    "kv-e04": ("earrings-card-a.jpg", (528, 678, 768, 918)),
    "kv-e05": ("earrings-card-a.jpg", (258, 935, 498, 1175)),
    # Earrings — NYH huggie card B (SH4812C)
    "kv-e06": ("earrings-card-b.jpg", (278, 405, 538, 665)),
    "kv-e07": ("earrings-card-b.jpg", (528, 435, 758, 665)),
    "kv-e08": ("earrings-card-b.jpg", (260, 720, 490, 950)),
    "kv-e09": ("earrings-card-b.jpg", (533, 725, 763, 955)),
    "kv-e10": ("earrings-card-b.jpg", (245, 985, 495, 1235)),
    "kv-e11": ("earrings-card-b.jpg", (525, 985, 755, 1215)),
    # Necklaces — four-leaf clover, stainless steel
    "kv-n05": ("necklace-pink-clover.jpg", (230, 560, 930, 1260)),
    # Bracelets — four-leaf clover, stainless steel
    "kv-b01": ("bracelet-black-gold.jpg", (255, 455, 775, 975)),
    "kv-b02": ("bracelet-red.jpg", (380, 400, 900, 920)),
    "kv-b03": ("bracelet-navy.jpg", (300, 520, 820, 1040)),
    "kv-b04": ("bracelet-white-pearl.jpg", (315, 560, 835, 1080)),
    "kv-b05": ("bracelet-silver-sunburst.jpg", (255, 470, 775, 990)),
}

# extra "full view" images: output name -> (source photo, optional crop box)
FULL_VIEWS = {
    "earrings-card-a": ("earrings-card-a.jpg", (110, 180, 1010, 1300)),
    "earrings-card-b": ("earrings-card-b.jpg", (100, 220, 1000, 1340)),
    "necklace-pink-clover": ("necklace-pink-clover.jpg", None),
    "bracelet-black-gold": ("bracelet-black-gold.jpg", None),
    "bracelet-red": ("bracelet-red.jpg", None),
    "bracelet-navy": ("bracelet-navy.jpg", None),
    "bracelet-white-pearl": ("bracelet-white-pearl.jpg", None),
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
