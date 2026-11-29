# Ke Vi Collection

Affordable jewellery shop for Kenya — earrings (KSh 250–300), necklaces (KSh 250) and bracelets (KSh 200).
Customers browse the site, add pieces to their bag, and the order opens in **WhatsApp 0728 170 694** with the items, codes and total already typed out.

- **Shop:** `index.html` → https://kevicollection.dpdns.org/
- **Ad kit:** `ads/index.html` → https://kevicollection.dpdns.org/ads/ — 75 image ads, 14 videos, a listing photo per product, 150+ captions and a 4-week posting plan

---

## 1. Hosting — GitHub Pages on kevicollection.dpdns.org

The site is hosted free on GitHub Pages and served on the custom domain **kevicollection.dpdns.org**
(the `CNAME` file in this folder tells GitHub which domain to use).

**GitHub:** Settings → Pages
- Source: **Deploy from a branch** → the branch with this code, folder **/ (root)**.
- Custom domain: **kevicollection.dpdns.org** → Save. Once the DNS check passes, tick **Enforce HTTPS**.

**DNS** (DigitalPlat dashboard → your domain `kevicollection.dpdns.org` → DNS records). Add these records for the domain itself (host/name `@`):

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | pizzatechies.github.io |

The AAAA (IPv6) and `www` records are optional but recommended. DNS changes can take from a few minutes up to 24 hours.
GitHub then issues a free HTTPS certificate automatically. The old address https://pizzatechies.github.io/kevi/ redirects to the new domain.

Every change you commit to the publishing branch goes live automatically within a few minutes.

## 2. Shop settings — `assets/js/config.js`

One file holds the WhatsApp number, social links and the note shown in the bag.

- `whatsapp` — international format without `+` (0728170694 → `254728170694`).
- `socials` — replace each `url` with your real **TikTok, Instagram, Jiji and Facebook Marketplace** links once the accounts exist.

You can edit it right on GitHub: open the file → pencil icon ✏️ → change → **Commit changes**.

## 3. Add a new product — `assets/js/products.js`

1. Upload the photo to `assets/img/products/` (GitHub: **Add file → Upload files**). Square photos, about 1080×1080, look best.
2. Open `assets/js/products.js`, copy one product block, paste it at the end of the list and change it:

```js
{
  id: "KV-E06",                        // new unique code
  name: "Gold Star Stud Earrings",
  category: "earrings",                // earrings / necklaces / bracelets (or a new category)
  price: 250,
  image: "assets/img/products/kv-e06.jpg",
  description: "Tiny gold-tone stars for everyday sparkle.",
  badge: "New",                        // optional
  inStock: true,                       // false shows "Sold out"
  added: "2026-12-01",
},
```

3. Commit. The shop, filters, price ranges, sets, WhatsApp messages and the Jiji/Marketplace texts in the ad kit all update automatically.

**New category** (anklets, rings, hair clips…): add a line to `KEVI_CATEGORIES` in the same file, e.g. `{ id: "anklets", name: "Anklets", swahili: "Vikuku", blurb: "Beach-ready ankle chains" }`, then use `category: "anklets"` on products.

**Sets** ("Shop the look"): edit `KEVI_SETS` at the bottom of the file — list three product ids; the set price is the total of the items.

Every product uses a real photo of your stock.

**Photo tips:** one product per photo, out of the plastic bag, in daylight, on a plain background. Square photos look best. A product can also show extra views: add `gallery: ["assets/img/products/full/your-photo.jpg"]`.

## 4. Share links that open a product or category

- Product: `https://kevicollection.dpdns.org/#product=KV-B01`
- Category: `https://kevicollection.dpdns.org/#shop=bracelets`

Customers can also tap **Share this piece** on any product.

## 5. Ads

Open the **Ad Kit** (`ads/index.html`) to preview, download and copy everything:

| Folder | What | Use on |
|---|---|---|
| `ads/images/square/` | 25 ads, 1080×1080 | Instagram/Facebook feed, WhatsApp Status, groups |
| `ads/images/story/` | 25 ads, 1080×1920 | TikTok photo posts, Stories, Reels covers, WhatsApp Status |
| `ads/images/landscape/` | 25 ads, 1200×628 | Facebook feed & link ads |
| `ads/images/listings/` | 1 photo per product | Jiji.co.ke, Facebook Marketplace |
| `ads/videos/` | 14 vertical videos (MP4) | TikTok, Reels, Shorts, WhatsApp Status |
| `ads/AD-COPY.md` | All captions, paid-ad texts, listing texts, posting plan | Copy & paste |

Videos come with original Ke Vi background music (composed in code, owned by you — no copyright claims). You can still swap in a trending sound inside TikTok/Instagram.

### Regenerating the ads (optional, for developers)

After changing products or prices you can re-create the ads. Needs Node.js 18+, Playwright with Chromium, and ffmpeg.

```bash
python3 tools/make-brand-assets.py    # logo files, profile picture and icons from tools/brand/logo-original.png
python3 tools/make-product-photos.py  # crop originals in tools/photos/ into product images
node tools/render-ads.cjs          # image ads + listing photos  -> ads/images/
python3 tools/make-music.py        # original background music     -> tools/music/ (needs numpy + scipy)
node tools/render-videos.cjs       # video ads + music            -> ads/videos/
node tools/build-ad-copy.cjs       # ads/AD-COPY.md
```

Ad designs live in `tools/ads/concepts.js` (text and products per ad), `tools/ads/ad.html` (layout) and `tools/ads/video.html` (videos).

## Project structure

```
CNAME                   custom domain for GitHub Pages
index.html              the shop
404.html                "page not found"
assets/js/config.js     WhatsApp number, social links   <- edit
assets/js/products.js   products, categories, sets       <- edit
assets/js/app.js        shop logic (bag, filters, WhatsApp messages)
assets/css/style.css    design
assets/img/brand/       logo (dark & white), profile picture
assets/img/             icons, product images
ads/                    ad kit page, images, videos, copy
tools/                  scripts that generate the ads
tools/photos/           original product photos
```
