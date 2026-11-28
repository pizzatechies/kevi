# Ke Vi Collection

Affordable jewellery shop for Kenya — earrings (KSh 250–300), necklaces (KSh 250) and bracelets (KSh 200).
Customers browse the site, add pieces to their bag, and the order opens in **WhatsApp 0728 170 694** with the items, codes and total already typed out.

- **Shop:** `index.html` → https://pizzatechies.github.io/kevi/ (once GitHub Pages is on — see below)
- **Ad kit:** `ads/index.html` → https://pizzatechies.github.io/kevi/ads/ — 60 image ads, 5 videos, 13 listing photos, 150+ captions and a 4-week posting plan

---

## 1. Put the site online (GitHub Pages, free)

1. On GitHub open **pizzatechies/kevi → Settings → Pages**.
2. Under **Build and deployment** choose **Source: Deploy from a branch**.
3. Pick the branch that has this code (e.g. `main`, or `claude/blissful-mayer-rzar03`) and the folder **/ (root)**. Click **Save**.
4. After a minute or two the site is live at **https://pizzatechies.github.io/kevi/**.

Every change you commit to that branch goes live automatically within a few minutes.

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

The product pictures that come with the site are illustrations. Replace them with real photos of your pieces as you take them — real photos sell much better.

## 4. Share links that open a product or category

- Product: `https://pizzatechies.github.io/kevi/#product=KV-E01`
- Category: `https://pizzatechies.github.io/kevi/#shop=bracelets`

Customers can also tap **Share this piece** on any product.

## 5. Ads

Open the **Ad Kit** (`ads/index.html`) to preview, download and copy everything:

| Folder | What | Use on |
|---|---|---|
| `ads/images/square/` | 20 ads, 1080×1080 | Instagram/Facebook feed, WhatsApp Status, groups |
| `ads/images/story/` | 20 ads, 1080×1920 | TikTok photo posts, Stories, Reels covers, WhatsApp Status |
| `ads/images/landscape/` | 20 ads, 1200×628 | Facebook feed & link ads |
| `ads/images/listings/` | 13 product photos | Jiji.co.ke, Facebook Marketplace |
| `ads/videos/` | 5 vertical videos (MP4) | TikTok, Reels, Shorts, WhatsApp Status |
| `ads/AD-COPY.md` | All captions, paid-ad texts, listing texts, posting plan | Copy & paste |

Videos are silent so you can add a trending sound inside TikTok/Instagram.

### Regenerating the ads (optional, for developers)

After changing products or prices you can re-create the ads. Needs Node.js 18+, Playwright with Chromium, and ffmpeg.

```bash
node tools/gen-product-art.mjs     # placeholder product illustrations
node tools/render-ads.cjs          # image ads + listing photos  -> ads/images/
node tools/render-videos.cjs       # video ads                    -> ads/videos/
node tools/build-ad-copy.cjs       # ads/AD-COPY.md
```

Ad designs live in `tools/ads/concepts.js` (text and products per ad), `tools/ads/ad.html` (layout) and `tools/ads/video.html` (videos).

## Project structure

```
index.html              the shop
404.html                "page not found"
assets/js/config.js     WhatsApp number, social links   <- edit
assets/js/products.js   products, categories, sets       <- edit
assets/js/app.js        shop logic (bag, filters, WhatsApp messages)
assets/css/style.css    design
assets/img/             logo, icons, product images
ads/                    ad kit page, images, videos, copy
tools/                  scripts that generate the ads
```
