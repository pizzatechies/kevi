// Generates the placeholder product illustrations in assets/img/products/.
// Run:  node tools/gen-product-art.mjs
// Replace any of these SVGs with real product photos at any time — just point
// the product's `image` field in assets/js/products.js at the new file.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "img", "products");
mkdirSync(OUT, { recursive: true });

const BG = {
  earrings: ["#FFF9F5", "#F4D9D1"],
  necklaces: ["#FFFBF4", "#EEDCC3"],
  bracelets: ["#FBFBF7", "#D9E4D6"],
};

const defs = (bg) => `
<defs>
  <radialGradient id="bg" cx=".5" cy=".42" r=".78">
    <stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/>
  </radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FFF0B5"/><stop offset=".28" stop-color="#E5B955"/>
    <stop offset=".52" stop-color="#A97726"/><stop offset=".78" stop-color="#F3D27A"/>
    <stop offset="1" stop-color="#94641B"/>
  </linearGradient>
  <linearGradient id="goldU" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="600">
    <stop offset="0" stop-color="#F7DD8E"/><stop offset=".35" stop-color="#C9973F"/>
    <stop offset=".6" stop-color="#F2D27C"/><stop offset="1" stop-color="#A57324"/>
  </linearGradient>
  <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".3" stop-color="#D3D7DC"/>
    <stop offset=".55" stop-color="#868D96"/><stop offset=".8" stop-color="#F1F3F5"/>
    <stop offset="1" stop-color="#9097A0"/>
  </linearGradient>
  <linearGradient id="silverU" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="600">
    <stop offset="0" stop-color="#F4F6F8"/><stop offset=".4" stop-color="#9DA3AB"/>
    <stop offset=".65" stop-color="#E9ECEF"/><stop offset="1" stop-color="#8A9199"/>
  </linearGradient>
  <radialGradient id="pearl" cx=".36" cy=".3" r=".8">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#F7F1E7"/>
    <stop offset=".82" stop-color="#DCCDB8"/><stop offset="1" stop-color="#BFAE95"/>
  </radialGradient>
  <linearGradient id="crystal" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#DCEBF8"/>
    <stop offset=".65" stop-color="#A7C3DF"/><stop offset="1" stop-color="#EEF6FF"/>
  </linearGradient>
  <linearGradient id="enamel" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FAD0DA"/><stop offset=".6" stop-color="#EE95AB"/>
    <stop offset="1" stop-color="#D86F8B"/>
  </linearGradient>
  <radialGradient id="shine" cx=".32" cy=".28" r=".6">
    <stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".15"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#5A3B2A" flood-opacity=".28"/>
  </filter>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="14"/>
  </filter>
</defs>`;

const sparkle = (x, y, s, o = 0.7) => {
  const c = s * 0.16;
  return `<path transform="translate(${x} ${y})" fill="#E2B654" opacity="${o}" d="M0,${-s} C${c},${-c} ${c},${-c} ${s},0 C${c},${c} ${c},${c} 0,${s} C${-c},${c} ${-c},${c} ${-s},0 C${-c},${-c} ${-c},${-c} 0,${-s}Z"/>`;
};
const sparkles = () => sparkle(92, 104, 16) + sparkle(512, 92, 11, 0.55) + sparkle(530, 488, 14, 0.6) + sparkle(70, 470, 9, 0.5);
const floor = (cy = 500, rx = 200) => `<ellipse cx="300" cy="${cy}" rx="${rx}" ry="26" fill="#6B4A36" opacity=".16" filter="url(#soft)"/>`;

const HEART = "M50,90 C20,68 0,50 0,28 C0,12 12,0 27,0 C38,0 46,6 50,15 C54,6 62,0 73,0 C88,0 100,12 100,28 C100,50 80,68 50,90 Z";
const heart = (cx, cy, s, fill = "url(#gold)") =>
  `<g transform="translate(${cx - 50 * s} ${cy - 45 * s}) scale(${s})">
    <path d="${HEART}" fill="${fill}"/>
    <path d="${HEART}" fill="none" stroke="#8A5C17" stroke-opacity=".35" stroke-width="${2 / s}"/>
    <ellipse cx="28" cy="26" rx="13" ry="9" fill="#fff" opacity=".45" transform="rotate(-30 28 26)"/>
  </g>`;

const TEAR = "M50,0 C50,0 100,62 100,96 C100,124 78,146 50,146 C22,146 0,124 0,96 C0,62 50,0 50,0 Z";

const hook = (x, y, metal = "gold") =>
  `<path d="M${x},${y + 60} L${x},${y + 30} C${x},${y - 12} ${x + 46},${y - 12} ${x + 46},${y + 22} C${x + 46},${y + 40} ${x + 38},${y + 52} ${x + 34},${y + 60}" fill="none" stroke="url(#${metal})" stroke-width="7" stroke-linecap="round"/>
   <circle cx="${x}" cy="${y + 66}" r="8" fill="none" stroke="url(#${metal})" stroke-width="5"/>`;

const butterfly = (cx, cy, s, rot = 0) =>
  `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <ellipse cx="-44" cy="-26" rx="48" ry="36" transform="rotate(-28 -44 -26)" fill="url(#enamel)" stroke="url(#gold)" stroke-width="7"/>
    <ellipse cx="44" cy="-26" rx="48" ry="36" transform="rotate(28 44 -26)" fill="url(#enamel)" stroke="url(#gold)" stroke-width="7"/>
    <ellipse cx="-32" cy="30" rx="32" ry="25" transform="rotate(28 -32 30)" fill="url(#enamel)" stroke="url(#gold)" stroke-width="7"/>
    <ellipse cx="32" cy="30" rx="32" ry="25" transform="rotate(-28 32 30)" fill="url(#enamel)" stroke="url(#gold)" stroke-width="7"/>
    <ellipse cx="-50" cy="-34" rx="16" ry="10" transform="rotate(-28 -50 -34)" fill="#fff" opacity=".5"/>
    <ellipse cx="38" cy="-34" rx="16" ry="10" transform="rotate(28 38 -34)" fill="#fff" opacity=".35"/>
    <ellipse cx="0" cy="0" rx="10" ry="46" fill="url(#gold)"/>
    <path d="M-4,-44 C-10,-62 -18,-70 -26,-74 M4,-44 C10,-62 18,-70 26,-74" fill="none" stroke="#B88A33" stroke-width="4" stroke-linecap="round"/>
  </g>`;

// A flat-lay necklace chain (U shape) using two dashed strokes for a link effect.
const chain = (d, metal = "goldU", w = 6, dash = "11 6") =>
  `<path d="${d}" fill="none" stroke="#7A5418" stroke-opacity=".35" stroke-width="${w + 3}" stroke-linecap="round" stroke-dasharray="${dash}"/>
   <path d="${d}" fill="none" stroke="url(#${metal})" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>`;

const U = (top, depth, spread = 190) =>
  `M${300 - spread},${top} C${300 - spread + 20},${depth - 60} ${300 - 80},${depth} 300,${depth} C${300 + 80},${depth} ${300 + spread - 20},${depth - 60} ${300 + spread},${top}`;

// Points around an ellipse (for beaded bracelets)
const ring = (n, rx, ry, cx = 300, cy = 300, rot = -8) => {
  const pts = [];
  const r = (rot * Math.PI) / 180;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = rx * Math.cos(a), y = ry * Math.sin(a);
    pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r), Math.sin(a)]);
  }
  // draw back beads (top, sin<0) first so front beads overlap
  return pts.sort((p, q) => p[2] - q[2]);
};

const art = {
  // ---------------- EARRINGS ----------------
  "kv-e01": ["earrings", `
    ${floor(505, 210)}
    <g filter="url(#shadow)">
      <circle cx="240" cy="290" r="122" fill="none" stroke="url(#gold)" stroke-width="26"/>
      <circle cx="368" cy="318" r="122" fill="none" stroke="url(#gold)" stroke-width="26"/>
      <path d="M160,220 A122,122 0 0 1 232,170" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="6" stroke-linecap="round"/>
      <path d="M288,248 A122,122 0 0 1 360,198" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="6" stroke-linecap="round"/>
      <rect x="232" y="150" width="16" height="30" rx="8" fill="url(#gold)"/>
      <rect x="360" y="178" width="16" height="30" rx="8" fill="url(#gold)"/>
    </g>`],
  "kv-e02": ["earrings", `
    ${floor(500, 190)}
    ${[[225, 0], [375, 18]].map(([x, dy]) => `
    <g filter="url(#shadow)" transform="translate(0 ${dy})">
      <circle cx="${x}" cy="170" r="24" fill="url(#gold)"/><circle cx="${x - 7}" cy="163" r="8" fill="#fff" opacity=".55"/>
      <rect x="${x - 5}" y="192" width="10" height="78" rx="5" fill="url(#gold)"/>
      <circle cx="${x}" cy="340" r="68" fill="url(#pearl)"/>
      <path d="M${x - 24},276 Q${x},262 ${x + 24},276 L${x + 16},290 Q${x},282 ${x - 16},290 Z" fill="url(#gold)"/>
      <ellipse cx="${x - 22}" cy="312" rx="18" ry="12" fill="#fff" opacity=".7" transform="rotate(-35 ${x - 22} 312)"/>
    </g>`).join("")}`],
  "kv-e03": ["earrings", `
    ${floor(505, 190)}
    ${[[215, 0], [365, 20]].map(([x, dy]) => `
    <g filter="url(#shadow)" transform="translate(0 ${dy})">
      ${hook(x, 120)}
      <rect x="${x - 3}" y="194" width="6" height="70" rx="3" fill="url(#gold)"/>
      ${heart(x, 330, 1.25)}
    </g>`).join("")}`],
  "kv-e04": ["earrings", `
    ${floor(510, 180)}
    ${[[225, 0], [370, 22]].map(([x, dy]) => `
    <g filter="url(#shadow)" transform="translate(0 ${dy})">
      ${hook(x, 110, "silver")}
      <g transform="translate(${x - 60} 200) scale(1.2)">
        <path d="${TEAR}" fill="url(#silver)"/>
        <path d="M50,22 C50,22 84,70 84,96 C84,116 69,130 50,130 C31,130 16,116 16,96 C16,70 50,22 50,22Z" fill="url(#crystal)"/>
        <path d="M50,22 L50,130 M16,96 L84,96 M24,72 L76,120 M76,72 L24,120" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
        <ellipse cx="36" cy="80" rx="8" ry="14" fill="#fff" opacity=".7" transform="rotate(25 36 80)"/>
      </g>
    </g>`).join("")}`],
  "kv-e05": ["earrings", `
    ${floor(490, 200)}
    <g filter="url(#shadow)">
      ${butterfly(205, 270, 1.15, -14)}
      ${butterfly(395, 330, 1.15, 12)}
    </g>`],

  // ---------------- NECKLACES ----------------
  "kv-n01": ["necklaces", `
    ${floor(540, 140)}
    <g filter="url(#shadow)">
      ${chain(U(40, 400))}
      <circle cx="300" cy="412" r="11" fill="none" stroke="url(#gold)" stroke-width="5"/>
      ${heart(300, 478, 1.0)}
    </g>`],
  "kv-n02": ["necklaces", `
    ${floor(545, 180)}
    <g filter="url(#shadow)">
      ${chain(U(30, 300, 150), "goldU", 5, "7 5")}
      <circle cx="300" cy="322" r="22" fill="url(#gold)"/>
      ${sparkle(300, 322, 12, 0.9).replace('fill="#E2B654"', 'fill="#8A5C17"')}
      ${chain(U(30, 400, 200), "goldU", 5, "12 6")}
      <rect x="276" y="400" width="48" height="12" rx="6" fill="url(#gold)"/>
      ${chain(U(30, 495, 232), "goldU", 10, "17 7")}
    </g>`],
  "kv-n03": ["necklaces", `
    ${floor(545, 140)}
    <g filter="url(#shadow)">
      ${chain(U(40, 400), "goldU", 5, "8 5")}
      <rect x="296" y="400" width="8" height="34" rx="4" fill="url(#gold)"/>
      <circle cx="300" cy="478" r="48" fill="url(#pearl)"/>
      <path d="M282,432 Q300,422 318,432 L312,442 Q300,436 288,442 Z" fill="url(#gold)"/>
      <ellipse cx="284" cy="462" rx="13" ry="9" fill="#fff" opacity=".75" transform="rotate(-35 284 462)"/>
    </g>`],
  "kv-n04": ["necklaces", `
    ${floor(545, 140)}
    <g filter="url(#shadow)">
      ${chain(U(40, 380))}
      <circle cx="300" cy="392" r="10" fill="none" stroke="url(#gold)" stroke-width="5"/>
      ${butterfly(300, 462, 0.82, 0)}
    </g>`],

  // ---------------- BRACELETS ----------------
  "kv-b01": ["bracelets", `
    ${floor(480, 220)}
    <g filter="url(#shadow)" transform="rotate(-8 300 300)">
      ${(() => {
        const n = 38, rx = 196, ry = 132, out = [];
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + Math.PI / 2 + 0.09;
          const x = 300 + rx * Math.cos(a), y = 300 + ry * Math.sin(a);
          const ang = (Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180) / Math.PI;
          const flat = i % 2 === 1;
          out.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="19" ry="${flat ? 5 : 11}" transform="rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="none" stroke="${flat ? "#B5852F" : "url(#gold)"}" stroke-width="${flat ? 6 : 7}"/>`);
        }
        return out.join("");
      })()}
      <ellipse cx="300" cy="432" rx="30" ry="18" fill="url(#gold)"/>
      <ellipse cx="292" cy="426" rx="10" ry="5" fill="#fff" opacity=".6"/>
      <circle cx="342" cy="460" r="16" fill="url(#gold)"/>
    </g>`],
  "kv-b02": ["bracelets", `
    ${floor(480, 220)}
    <g filter="url(#shadow)">
      ${(() => {
        const colors = ["#D7263D", "#F7F3EA", "#1B65A6", "#F2B705", "#1E8A5A", "#F7F3EA"];
        return ring(30, 182, 120).map(([x, y, z], i) => {
          const r = 18 + z * 2.2;
          const c = colors[i % colors.length];
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#shine)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="1.5"/>`;
        }).join("");
      })()}
      <circle cx="300" cy="432" r="8" fill="none" stroke="url(#gold)" stroke-width="4"/>
      ${heart(300, 470, 0.55)}
    </g>`],
  "kv-b03": ["bracelets", `
    ${floor(480, 220)}
    <g filter="url(#shadow)" transform="rotate(-8 300 300)">
      <ellipse cx="300" cy="300" rx="200" ry="128" fill="none" stroke="url(#silverU)" stroke-width="36"/>
      <ellipse cx="300" cy="300" rx="200" ry="128" fill="none" stroke="#5E656D" stroke-opacity=".35" stroke-width="36" stroke-dasharray="5 11"/>
      <ellipse cx="300" cy="300" rx="200" ry="128" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-dasharray="5 11" stroke-dashoffset="-6"/>
      <path d="M128,236 A200,128 0 0 1 300,172" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="7" stroke-linecap="round"/>
    </g>`],
  "kv-b04": ["bracelets", `
    ${floor(480, 220)}
    <g filter="url(#shadow)">
      <ellipse cx="300" cy="300" rx="182" ry="120" transform="rotate(-8 300 300)" fill="none" stroke="#C9B79C" stroke-width="3"/>
      ${ring(24, 182, 120).map(([x, y, z]) => {
        const r = 21 + z * 2.5;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#pearl)"/>`;
      }).join("")}
      <rect x="282" y="408" width="36" height="22" rx="8" fill="url(#gold)"/>
    </g>`],
};

for (const [name, [cat, body]] of Object.entries(art)) {
  if (cat !== "necklaces") continue; // earrings & bracelets now use real photos (tools/make-product-photos.py)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">${defs(BG[cat])}
<rect width="600" height="600" fill="url(#bg)"/>${sparkles()}${body}
</svg>\n`;
  writeFileSync(join(OUT, `${name}.svg`), svg.replace(/\n\s+\n/g, "\n"));
}
console.log(`Wrote ${Object.keys(art).length} product illustrations to ${OUT}`);
