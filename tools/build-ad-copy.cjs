/* Exports ads/ad-copy.js (+ a listing text per product from assets/js/products.js) to ads/AD-COPY.md.
   Usage: node tools/build-ad-copy.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const load = (file) => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), ctx); return ctx.window; };
const { KEVI_AD_COPY: COPY } = load("ads/ad-copy.js");
const { KEVI_PRODUCTS: PRODUCTS, KEVI_CATEGORIES: CATS } = load("assets/js/products.js");
const { KEVI_CONFIG: C } = load("assets/js/config.js");
const cat = new Map(CATS.map((c) => [c.id, c]));
const block = (t) => "```\n" + t + "\n```";
const finish = (p) => /silver/i.test(p.name + " " + p.description) ? "silver-tone" : /bead|rainbow/i.test(p.name) ? "colourful beads with gold-tone charm" : "gold-tone";

let md = `# Ke Vi Collection — Ad Copy\n\nAll captions, ad texts and listing texts in one place. The same content (with copy buttons, images and videos) is on the Ad Kit page: \`ads/index.html\`.\n\nWhatsApp: **${C.whatsappDisplay}** · Website: **${COPY.site}**\n\n## Contents\n\n- [Taglines](#taglines)\n- [Hashtags](#hashtags)\n${COPY.sections.map((s) => `- [${s.title}](#${s.id})`).join("\n")}\n- [Product listings (Jiji & Marketplace)](#product-listings)\n- [4-week posting plan](#posting-plan)\n\n`;
md += `## Taglines\n\n${COPY.taglines.map((t) => `- ${t}`).join("\n")}\n\n## Hashtags\n\n${COPY.hashtags.map((h) => `**${h.title}**\n\n${block(h.text)}`).join("\n\n")}\n\n`;
for (const s of COPY.sections) {
  md += `<a id="${s.id}"></a>\n## ${s.title}\n\n${s.tip ? `> ${s.tip}\n\n` : ""}${s.items.map((i) => `**${i.title}**\n\n${block(i.text)}`).join("\n\n")}\n\n`;
}
md += `<a id="product-listings"></a>\n## Product listings (Jiji & Marketplace)\n\nPhotos: \`ads/images/listings/\`.\n\n`;
for (const p of PRODUCTS) {
  md += `### ${p.id} — ${p.name} (KSh ${p.price})\n\n**Title**\n\n${block(`${p.name} – KSh ${p.price} | Ke Vi Collection`)}\n\n**Description**\n\n${block(`${p.name} — brand new, from Ke Vi Collection.\n\n${p.description}\n\n• Price: KSh ${p.price}\n• Category: ${(cat.get(p.category) || {}).name || p.category}\n• Finish: ${finish(p)}\n• Product code: ${p.id}\n\nDelivery across Kenya (fee depends on your location). Payment via M-Pesa.\nMore earrings, necklaces and bracelets from KSh 200 — message me or WhatsApp ${C.whatsappDisplay}.`)}\n\n`;
}
md += `<a id="posting-plan"></a>\n## 4-week posting plan\n\n| Day | What to post |\n|---|---|\n${COPY.calendar.map((d) => `| ${d.date} | ${d.plan.replace(/\|/g, "/")} |`).join("\n")}\n`;
fs.writeFileSync(path.join(ROOT, "ads", "AD-COPY.md"), md);
console.log("Wrote ads/AD-COPY.md");
