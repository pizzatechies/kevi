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
     image       Path to the photo.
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
    name: "Golden Hoop Earrings",
    category: "earrings",
    price: 300,
    image: "assets/img/products/kv-e01.svg",
    description: "Bold, everyday hoops with a polished gold-tone finish. Dress them up or down — they go with everything.",
    badge: "Bestseller",
    inStock: true,
    added: "2026-11-20",
  },
  {
    id: "KV-E02",
    name: "Pearl Drop Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e02.svg",
    description: "Soft faux-pearl drops on a gold-tone stud. Classy for church, the office or a dinner date.",
    inStock: true,
    added: "2026-11-20",
  },
  {
    id: "KV-E03",
    name: "Golden Heart Dangle Earrings",
    category: "earrings",
    price: 280,
    image: "assets/img/products/kv-e03.svg",
    description: "Sweet heart charms on a light hook — cute, playful and perfect as a gift.",
    inStock: true,
    added: "2026-11-22",
  },
  {
    id: "KV-E04",
    name: "Silver Crystal Teardrop Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e04.svg",
    description: "Sparkly crystal-look teardrops in a silver-tone frame. Catches the light beautifully.",
    inStock: true,
    added: "2026-11-24",
  },
  {
    id: "KV-E05",
    name: "Pink Butterfly Stud Earrings",
    category: "earrings",
    price: 250,
    image: "assets/img/products/kv-e05.svg",
    description: "Pretty pink butterfly studs with gold-tone edges. Pairs with our Butterfly Necklace.",
    badge: "New",
    inStock: true,
    added: "2026-11-26",
  },

  /* ----------------------------- NECKLACES ---------------------------- */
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
    description: "A single faux-pearl drop on a delicate chain. Matches our Pearl Drop Earrings.",
    inStock: true,
    added: "2026-11-24",
  },
  {
    id: "KV-N04",
    name: "Butterfly Pendant Necklace",
    category: "necklaces",
    price: 250,
    image: "assets/img/products/kv-n04.svg",
    description: "A pink butterfly pendant on a gold-tone chain. Pairs with our Butterfly Studs.",
    badge: "New",
    inStock: true,
    added: "2026-11-26",
  },

  /* ----------------------------- BRACELETS ---------------------------- */
  {
    id: "KV-B01",
    name: "Gold Chain Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b01.svg",
    description: "A classic link chain bracelet with a lobster clasp. Wear one or stack a few.",
    badge: "Bestseller",
    inStock: true,
    added: "2026-11-20",
  },
  {
    id: "KV-B02",
    name: "Rainbow Beaded Charm Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b02.svg",
    description: "Colourful beads with a little gold-tone heart charm. Bright, fun and stretchy.",
    inStock: true,
    added: "2026-11-22",
  },
  {
    id: "KV-B03",
    name: "Twisted Silver Bangle",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b03.svg",
    description: "A sleek twisted bangle with a silver-tone shine. Looks great stacked with chains.",
    inStock: true,
    added: "2026-11-24",
  },
  {
    id: "KV-B04",
    name: "Pearl Bead Bracelet",
    category: "bracelets",
    price: 200,
    image: "assets/img/products/kv-b04.svg",
    description: "Soft faux pearls with a gold-tone clasp. Completes the pearl set.",
    inStock: true,
    added: "2026-11-24",
  },
];

/* --------------------------------------------------------------------------
   SETS ("Shop the look")
   Groups of products shown together. The set price is simply the total of
   the items. Add or remove sets freely — use product ids from above.
   -------------------------------------------------------------------------- */
window.KEVI_SETS = [
  { id: "pearl-set",     name: "Pearl Perfection Set", items: ["KV-E02", "KV-N03", "KV-B04"] },
  { id: "butterfly-set", name: "Butterfly Babe Set",   items: ["KV-E05", "KV-N04", "KV-B01"] },
  { id: "heart-set",     name: "Sweetheart Set",       items: ["KV-E03", "KV-N01", "KV-B02"] },
];
