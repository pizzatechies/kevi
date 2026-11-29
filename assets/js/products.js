/* ==========================================================================
   KE VI COLLECTION — PRODUCTS
   --------------------------------------------------------------------------
   HOW TO ADD A NEW PRODUCT
   1. Upload the photo to  assets/img/products/  (JPG, PNG, WEBP or SVG).
      Square photos (e.g. 1080 x 1080) look best.
   2. Copy one of the product blocks below, paste it at the end of the list
      and change the details. Give it a new unique `id` (e.g. "KV-E06").
   3. Save / commit. The shop, filters, price ranges and WhatsApp order
      messages update automatically.

   Fields
     id          Unique product code customers will quote on WhatsApp.
     name        Product name.
     category    Must match an `id` in KEVI_CATEGORIES below.
     price       Price in shillings (numbers only, no commas).
     image       Path to the main (square) photo.
     gallery     Optional extra photos, e.g. ["assets/img/products/full/x.jpg"].
     description One or two sentences.
     badge       Optional label on the photo, e.g. "Bestseller", "New".
     inStock     true / false. Sold-out items stay visible with a
                 "Sold out" label and a "Ask for restock" button.
     added       Date added (YYYY-MM-DD) — used for "Newest" sorting.

   HOW TO ADD A NEW CATEGORY (e.g. anklets, rings, hair accessories)
   Add a line to KEVI_CATEGORIES, then use its `id` on your products.
   ========================================================================== */

window.KEVI_CATEGORIES = [
  { id: "earrings",  name: "Earrings",  swahili: "Hereni",  blurb: "Hoops, studs, pearls & drops" },
  { id: "necklaces", name: "Necklaces", swahili: "Mikufu",  blurb: "Dainty pendants & layered chains" },
  { id: "bracelets", name: "Bracelets", swahili: "Bangili", blurb: "Chains, beads, pearls & bangles" },
  // { id: "anklets", name: "Anklets", swahili: "Vikuku", blurb: "Beach-ready ankle chains" },
  // { id: "rings",   name: "Rings",   swahili: "Pete",   blurb: "Stackable everyday rings" },
];

window.KEVI_PRODUCTS = [
  /* ----------------------------- EARRINGS ----------------------------- */
  {
    id: "KV-E01",
    name: "Crystal Solitaire Drop Huggie Earrings",
    category: "earrings",
    price: 300,
    image: "assets/img/products/kv-e01.jpg",
    gallery: ["assets/img/products/full/earrings-card-a.jpg"],
    description: "A big round sparkling crystal hanging from a pavé gold-tone huggie. Statement shine for weddings, parties and date nights.",
    badge: "New",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E05",
    name: "Princess-Cut Crystal Huggie Earrings",
    category: "earrings",
    price: 300,
    image: "assets/img/products/kv-e05.jpg",
    gallery: ["assets/img/products/full/earrings-card-a.jpg"],
    description: "Wide gold-tone huggie hoops lined with square princess-cut crystals. Big sparkle, easy to wear.",
    badge: "Bestseller",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E06",
    name: "Gold Pavé Chunky Huggie Earrings",
    category: "earrings",
    price: 300,
    image: "assets/img/products/kv-e06.jpg",
    gallery: ["assets/img/products/full/earrings-card-b.jpg"],
    description: "Bold, chunky gold-tone huggies with a line of tiny sparkling stones. Looks expensive from every angle.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E08",
    name: "Crystal Diamond-Drop Huggie Earrings",
    category: "earrings",
    price: 300,
    image: "assets/img/products/kv-e08.jpg",
    gallery: ["assets/img/products/full/earrings-card-b.jpg"],
    description: "Little diamond-shaped crystal links that drop from a gold-tone huggie. Playful and eye-catching.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E04",
    name: "Red Heart Crystal Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e04.jpg",
    gallery: ["assets/img/products/full/earrings-card-a.jpg"],
    description: "Red heart-shaped crystals on sparkly gold-tone huggie hoops. Sweet, bold and perfect as a gift.",
    badge: "Bestseller",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E02",
    name: "Black & White Baguette Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e02.jpg",
    gallery: ["assets/img/products/full/earrings-card-a.jpg"],
    description: "Alternating black and clear baguette crystals on gold-tone huggies. Classy, modern and goes with everything.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E03",
    name: "Red & Purple Crystal Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e03.jpg",
    gallery: ["assets/img/products/full/earrings-card-a.jpg"],
    description: "Gold-tone huggies set with a red crystal and a purple crystal, finished with tiny clear stones.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E07",
    name: "Black Crystal Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e07.jpg",
    gallery: ["assets/img/products/full/earrings-card-b.jpg"],
    description: "Slim gold-tone huggies channel-set with black crystals. Subtle, sleek and everyday-ready.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E09",
    name: "Slim Crystal Pavé Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e09.jpg",
    gallery: ["assets/img/products/full/earrings-card-b.jpg"],
    description: "Delicate gold-tone huggies lined with clear stones. The perfect everyday sparkle.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E10",
    name: "Crystal Bar Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e10.jpg",
    gallery: ["assets/img/products/full/earrings-card-b.jpg"],
    description: "Long gold-tone bars lined with clear crystals that hug the ear. Sleek and modern.",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-E11",
    name: "Gold Teardrop Huggie Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e11.jpg",
    gallery: ["assets/img/products/full/earrings-card-b.jpg"],
    description: "Smooth, polished gold-tone teardrop huggies. Minimal, chunky and always in style.",
    inStock: true,
    added: "2026-11-29",
  },

  /* ----------------------------- NECKLACES ---------------------------- */
  {
    id: "KV-N05",
    name: "Pink Clover Necklace",
    category: "necklaces",
    price: 250,
    image: "assets/img/products/kv-n05.jpg",
    gallery: ["assets/img/products/full/necklace-pink-clover.jpg"],
    description: "Five pink four-leaf clovers with beaded gold-tone edges on a fine stainless steel chain.",
    badge: "New",
    inStock: true,
    added: "2026-11-29",
  },
  /* Illustrations — replace each with a real photo when available.       */
  {
    id: "KV-N01",
    name: "Dainty Heart Pendant Necklace",
    category: "necklaces",
    price: 250,
    image: "assets/img/products/kv-n01.svg",
    description: "A fine gold-tone chain with a little heart pendant. Simple, cute and easy to wear every day.",
    badge: "Bestseller",
    inStock: true,
    added: "2026-11-20",
  },
  {
    id: "KV-N02",
    name: "Layered Gold Chain Necklace",
    category: "necklaces",
    price: 250,
    image: "assets/img/products/kv-n02.svg",
    description: "Three layered chains in one — the stacked look without the tangle.",
    inStock: true,
    added: "2026-11-22",
  },
  {
    id: "KV-N03",
    name: "Pearl Drop Necklace",
    category: "necklaces",
    price: 250,
    image: "assets/img/products/kv-n03.svg",
    description: "A single faux-pearl drop on a delicate chain.",
    inStock: true,
    added: "2026-11-24",
  },
  {
    id: "KV-N04",
    name: "Butterfly Pendant Necklace",
    category: "necklaces",
    price: 250,
    image: "assets/img/products/kv-n04.svg",
    description: "A pink butterfly pendant on a gold-tone chain.",
    inStock: true,
    added: "2026-11-26",
  },

  /* ----------------------------- BRACELETS ---------------------------- */
  {
    id: "KV-B01",
    name: "Black & Gold Clover Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b01.jpg",
    gallery: ["assets/img/products/full/bracelet-black-gold.jpg", "assets/img/products/full/bracelets-group.jpg"],
    description: "Five four-leaf clover charms with a black-and-gold striped finish on a gold-tone stainless steel chain, with an adjustable extender.",
    badge: "Bestseller",
    inStock: true,
    added: "2026-11-28",
  },
  {
    id: "KV-B02",
    name: "Red Clover Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b02.jpg",
    gallery: ["assets/img/products/full/bracelet-red.jpg"],
    description: "Bold red four-leaf clovers with beaded gold-tone edges on a stainless steel chain.",
    inStock: true,
    added: "2026-11-28",
  },
  {
    id: "KV-B03",
    name: "Navy Blue Clover Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b03.jpg",
    gallery: ["assets/img/products/full/bracelet-navy.jpg"],
    description: "Deep navy four-leaf clovers with beaded gold-tone edges on a stainless steel chain, with extender.",
    badge: "New",
    inStock: true,
    added: "2026-11-29",
  },
  {
    id: "KV-B04",
    name: "White Pearl Clover Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b04.jpg",
    gallery: ["assets/img/products/full/bracelet-white-pearl.jpg", "assets/img/products/full/bracelets-group.jpg"],
    description: "Silver-tone four-leaf clovers with a soft white pearl-look finish, on a stainless steel chain with extender.",
    inStock: true,
    added: "2026-11-28",
  },
  {
    id: "KV-B05",
    name: "Silver Sunburst Clover Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b05.jpg",
    gallery: ["assets/img/products/full/bracelet-silver-sunburst.jpg", "assets/img/products/full/bracelets-group.jpg"],
    description: "Textured silver-tone clovers with a sunburst pattern and a centre bead, on a stainless steel chain with extender.",
    inStock: true,
    added: "2026-11-28",
  },
];

/* --------------------------------------------------------------------------
   SETS ("Shop the look")
   Groups of 2 or more products shown together. The set price is simply the total of
   the items. Add or remove sets freely — use product ids from above.
   -------------------------------------------------------------------------- */
window.KEVI_SETS = [
  { id: "red-set",        name: "Red Romance Set",          items: ["KV-E04", "KV-N05", "KV-B02"] },
  { id: "black-gold-duo", name: "Black & Gold Duo",         items: ["KV-E02", "KV-B01"] },
  { id: "navy-gold-duo",  name: "Navy & Gold Duo",          items: ["KV-E06", "KV-B03"] },
  { id: "clover-duo",     name: "Gold & Silver Clover Duo", items: ["KV-B01", "KV-B05"] },
];
