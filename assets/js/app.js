/* Ke Vi Collection — shop logic. Product data lives in products.js, shop settings in config.js. */
(function () {
  "use strict";

  const C = window.KEVI_CONFIG || {};
  const CATS = window.KEVI_CATEGORIES || [];
  const PRODUCTS = (window.KEVI_PRODUCTS || []).map((p, i) => ({ inStock: true, ...p, _order: i }));
  const SETS = window.KEVI_SETS || [];
  const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
  const catById = new Map(CATS.map((c) => [c.id, c]));

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const money = (n) => `${C.currency || "KSh"} ${Number(n).toLocaleString("en-KE")}`;
  const icon = (id, cls = "ico") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const pageUrl = () => location.origin + location.pathname;
  const productUrl = (p) => `${pageUrl()}#product=${encodeURIComponent(p.id)}`;
  const waLink = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  const catName = (id) => (catById.get(id) || { name: id }).name;

  /* ---------- storage (never required for the page to work) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };

  /* ---------- WhatsApp messages ---------- */
  const greet = `Hi ${C.brand || "Ke Vi Collection"}! 👋 I'd like to order:`;
  function msgSingle(p, qty = 1) {
    if (!p.inStock) {
      return `Hi ${C.brand}! 👋 Is the ${p.name} (${p.id}) back in stock?\n${productUrl(p)}`;
    }
    return `${greet}\n\n• ${p.name} (${p.id}) × ${qty} — ${money(p.price * qty)}\n\nIs it available?\n${productUrl(p)}`;
  }
  function msgLines(lines, extra = {}) {
    const rows = lines.map((l, i) => {
      const p = byId.get(l.id);
      return `${i + 1}. ${p.name} (${p.id}) × ${l.qty} — ${money(p.price * l.qty)}`;
    });
    const total = lines.reduce((s, l) => s + byId.get(l.id).price * l.qty, 0);
    let msg = `${greet}\n\n${rows.join("\n")}\n\n*Total: ${money(total)}* + delivery`;
    const details = [];
    if (extra.set) details.push(`Set: ${extra.set}`);
    if (extra.name) details.push(`Name: ${extra.name}`);
    if (extra.location) details.push(`Delivery area: ${extra.location}`);
    if (details.length) msg += `\n\n${details.join("\n")}`;
    msg += `\n\nPlease confirm availability and the delivery fee. Asante!`;
    return msg;
  }
  function wireWa(root = document) {
    $$("[data-wa]", root).forEach((a) => {
      a.href = waLink(a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  /* ---------- bag ---------- */
  let bag = store.get("kevi-bag", []).filter((l) => byId.has(l.id) && l.qty > 0);
  const saveBag = () => { store.set("kevi-bag", bag); renderBag(); };
  function addToBag(id, qty = 1, silent = false) {
    const p = byId.get(id);
    if (!p || !p.inStock) return;
    const line = bag.find((l) => l.id === id);
    if (line) line.qty = Math.min(line.qty + qty, 99);
    else bag.push({ id, qty });
    saveBag();
    const btn = $(".bag-btn");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    if (!silent) toast(`${p.name} added to your bag`, true);
  }
  function setQty(id, qty) {
    const line = bag.find((l) => l.id === id);
    if (!line) return;
    line.qty = Math.max(0, Math.min(qty, 99));
    bag = bag.filter((l) => l.qty > 0);
    saveBag();
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(text, withBagLink) {
    const t = $("#toast");
    t.innerHTML = `${icon("check")}<span>${esc(text)}</span>${withBagLink ? '<button type="button" data-open-bag>View bag</button>' : ""}`;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---------- price tiles ---------- */
  function catStats(id) {
    const list = PRODUCTS.filter((p) => p.category === id);
    if (!list.length) return null;
    const prices = list.map((p) => p.price);
    const min = Math.min(...prices), max = Math.max(...prices);
    return { count: list.length, min, max, image: list[0].image, label: min === max ? money(min) : `${money(min)}–${max.toLocaleString("en-KE")}` };
  }
  function renderPriceTiles() {
    $("#price-tiles").innerHTML = CATS.map((c) => {
      const s = catStats(c.id);
      if (!s) return "";
      return `<button class="price-tile" type="button" data-filter-link="${esc(c.id)}">
        <img src="${esc(s.image)}" alt="" loading="lazy" width="64" height="64">
        <div><span>${esc([c.swahili, `${s.count} style${s.count === 1 ? "" : "s"}`].filter(Boolean).join(" · "))}</span><b>${esc(c.name)} <em>${esc(s.label)}</em></b></div>
      </button>`;
    }).join("");
  }

  /* ---------- shop grid ---------- */
  const state = { cat: "all", q: "", sort: "featured" };
  function renderChips() {
    const cats = CATS.filter((c) => catStats(c.id));
    const chip = (id, label, n) =>
      `<button class="chip" type="button" role="tab" data-cat="${esc(id)}" aria-selected="${state.cat === id}">${esc(label)}<small>${n}</small></button>`;
    $("#filter-chips").innerHTML = chip("all", "All", PRODUCTS.length) + cats.map((c) => chip(c.id, c.name, catStats(c.id).count)).join("");
  }
  function cardHtml(p) {
    const badge = !p.inStock
      ? `<span class="badge badge-out">Sold out</span>`
      : p.badge ? `<span class="badge ${/new/i.test(p.badge) ? "badge-new" : ""}">${esc(p.badge)}</span>` : "";
    const waBtn = p.inStock
      ? `<a class="btn btn-wa" href="${waLink(msgSingle(p))}" target="_blank" rel="noopener">${icon("whatsapp")} Buy now</a>`
      : `<a class="btn btn-soft" href="${waLink(msgSingle(p))}" target="_blank" rel="noopener">Ask for restock</a>`;
    return `<article class="card${p.inStock ? "" : " sold-out"}" data-id="${esc(p.id)}">
      <button class="card-media" type="button" data-view="${esc(p.id)}" aria-label="View ${esc(p.name)}">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="600" height="600">${badge}
      </button>
      <div class="card-body">
        <p class="card-cat">${esc(catName(p.category))}</p>
        <h3 class="card-title"><button type="button" data-view="${esc(p.id)}">${esc(p.name)}</button></h3>
        <p class="card-price">${money(p.price)}<span class="card-code">${esc(p.id)}</span></p>
        <div class="card-actions">
          <button class="btn btn-outline" type="button" data-add="${esc(p.id)}" ${p.inStock ? "" : "disabled"}>${icon("bag")} Add</button>
          ${waBtn}
        </div>
      </div>
    </article>`;
  }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => state.cat === "all" || p.category === state.cat);
    if (q) {
      list = list.filter((p) => {
        const c = catById.get(p.category) || {};
        return [p.name, p.id, p.description, p.badge, c.name, c.swahili].join(" ").toLowerCase().includes(q);
      });
    }
    const sorters = {
      featured: (a, b) => a.inStock === b.inStock ? a._order - b._order : a.inStock ? -1 : 1,
      newest: (a, b) => String(b.added || "").localeCompare(String(a.added || "")) || a._order - b._order,
      low: (a, b) => a.price - b.price || a._order - b._order,
      high: (a, b) => b.price - a.price || a._order - b._order,
    };
    return list.sort(sorters[state.sort] || sorters.featured);
  }
  function renderGrid() {
    const list = filtered();
    $("#product-grid").innerHTML = list.map(cardHtml).join("");
    $("#empty").hidden = list.length > 0;
    const what = state.cat === "all" ? "pieces" : catName(state.cat).toLowerCase();
    $("#result-count").textContent = list.length ? `Showing ${list.length} ${list.length === 1 ? "piece" : what}` : "";
    $$("#filter-chips .chip").forEach((c) => c.setAttribute("aria-selected", String(c.dataset.cat === state.cat)));
  }
  function setFilter(cat, scroll) {
    state.cat = cat === "all" || catById.has(cat) ? cat : "all";
    renderGrid();
    if (scroll) $("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- sets ---------- */
  function renderSets() {
    const valid = SETS.map((s) => ({ ...s, products: s.items.map((id) => byId.get(id)).filter(Boolean) }))
      .filter((s) => s.products.length === s.items.length && s.products.length);
    const sec = $("#sets");
    if (!valid.length) { sec.hidden = true; return; }
    $("#sets-grid").innerHTML = valid.map((s) => {
      const total = s.products.reduce((n, p) => n + p.price, 0);
      const available = s.products.every((p) => p.inStock);
      const lines = s.products.map((p) => ({ id: p.id, qty: 1 }));
      return `<article class="set-card">
        <div class="set-images" style="--n:${s.products.length}">${s.products.map((p) => `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" width="200" height="200">`).join("")}</div>
        <h3>${esc(s.name)}</h3>
        <ul class="set-items">${s.products.map((p) => `<li><span>${esc(p.name)}</span><span>${money(p.price)}</span></li>`).join("")}</ul>
        <div class="set-total"><span>${s.products.length > 2 ? "Full look" : "Together"}</span><b>${money(total)}</b></div>
        <div class="set-actions">
          <button class="btn btn-outline" type="button" data-add-set="${esc(s.id)}" ${available ? "" : "disabled"}>${icon("bag")} Add set</button>
          <a class="btn btn-wa" href="${waLink(msgLines(lines, { set: s.name }))}" target="_blank" rel="noopener">${icon("whatsapp")} Order set</a>
        </div>
      </article>`;
    }).join("");
    sec._sets = valid;
  }

  /* ---------- socials ---------- */
  const socialIcon = { tiktok: "tiktok", instagram: "instagram", jiji: "jiji", facebook: "facebook" };
  function renderSocials() {
    const list = C.socials || [];
    $("#social-grid").innerHTML = list.map((s) => `
      <a class="social-card" href="${esc(s.url)}" target="_blank" rel="noopener">
        <span class="social-icon si-${esc(s.id)}">${icon(socialIcon[s.id] || "chat")}</span>
        <span class="social-text"><b>${esc(s.label)}</b><span class="handle">${esc(s.handle)}</span><span>${esc(s.blurb || "")}</span></span>
      </a>`).join("");
    $("#footer-socials").innerHTML = list.map((s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${icon(socialIcon[s.id] || "chat")}</a>`).join("");
    $("#footer-cats").innerHTML = CATS.filter((c) => catStats(c.id)).map((c) =>
      `<li><a href="#shop" data-filter-link="${esc(c.id)}">${esc(c.name)} — from ${money(catStats(c.id).min)}</a></li>`).join("");
  }

  /* ---------- dialogs ---------- */
  function openDialog(d) {
    if (!d.open) d.showModal();
    document.body.classList.add("no-scroll");
  }
  function closeDialog(d) {
    if (d.open) d.close();
  }
  $$("dialog").forEach((d) => {
    d.addEventListener("close", () => {
      if (!$$("dialog").some((x) => x.open)) document.body.classList.remove("no-scroll");
      if (d.id === "product-dialog" && /^#product=/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    });
    d.addEventListener("click", (e) => { if (e.target === d) closeDialog(d); });
  });

  function openProduct(id) {
    const p = byId.get(id);
    if (!p) return;
    let qty = 1;
    const d = $("#product-dialog");
    const body = $("#product-dialog-body");
    const c = catById.get(p.category) || {};
    const views = [p.image, ...(p.gallery || [])];
    body.innerHTML = `
      <button class="icon-btn modal-close" type="button" data-close aria-label="Close">${icon("close")}</button>
      <div class="pd-media">
        <img class="pd-main" src="${esc(p.image)}" alt="${esc(p.name)}" width="600" height="600">
        ${views.length > 1 ? `<div class="pd-thumbs">${views.map((v, i) => `<button type="button" data-view-img="${esc(v)}" aria-label="Photo ${i + 1} of ${views.length}" aria-pressed="${i === 0}"><img src="${esc(v)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <div class="pd-body">
        <p class="eyebrow">${esc(c.name || p.category)}${c.swahili ? ` · ${esc(c.swahili)}` : ""}</p>
        <h2 id="pd-title">${esc(p.name)}</h2>
        <p class="pd-price">${money(p.price)}</p>
        <p class="pd-desc">${esc(p.description || "")}</p>
        <p class="pd-meta">Product code: <b>${esc(p.id)}</b>${p.inStock ? "" : " · <b style=\"color:var(--danger)\">Sold out</b>"}</p>
        <div class="pd-actions">
          ${p.inStock ? `<div class="pd-row">
            <div class="qty" aria-label="Quantity">
              <button type="button" data-q="-1" aria-label="Decrease quantity">${icon("minus")}</button>
              <output aria-live="polite">1</output>
              <button type="button" data-q="1" aria-label="Increase quantity">${icon("plus")}</button>
            </div>
            <button class="btn btn-dark" type="button" data-pd-add>${icon("bag")} Add to bag</button>
          </div>` : ""}
          <a class="btn btn-wa btn-lg" data-pd-wa href="${waLink(msgSingle(p))}" target="_blank" rel="noopener">${icon("whatsapp")} ${p.inStock ? "Buy now on WhatsApp" : "Ask for restock on WhatsApp"}</a>
        </div>
        <button class="pd-share" type="button" data-pd-share>${icon("share")} Share this piece</button>
      </div>`;
    const out = $("output", body);
    const wa = $("[data-pd-wa]", body);
    body.onclick = async (e) => {
      const q = e.target.closest("[data-q]");
      if (q) {
        qty = Math.max(1, Math.min(99, qty + Number(q.dataset.q)));
        out.textContent = qty;
        wa.href = waLink(msgSingle(p, qty));
      }
      const thumb = e.target.closest("[data-view-img]");
      if (thumb) {
        $(".pd-main", body).src = thumb.dataset.viewImg;
        $$("[data-view-img]", body).forEach((b) => b.setAttribute("aria-pressed", String(b === thumb)));
      }
      if (e.target.closest("[data-pd-add]")) { addToBag(p.id, qty); closeDialog(d); }
      if (e.target.closest("[data-close]")) closeDialog(d);
      if (e.target.closest("[data-pd-share]")) {
        const url = productUrl(p);
        const data = { title: `${p.name} — ${money(p.price)}`, text: `Check out ${p.name} for ${money(p.price)} at ${C.brand}`, url };
        try {
          if (navigator.share) await navigator.share(data);
          else { await navigator.clipboard.writeText(url); toast("Link copied — paste it anywhere"); }
        } catch (err) { /* cancelled */ }
      }
    };
    history.replaceState(null, "", `#product=${encodeURIComponent(p.id)}`);
    openDialog(d);
  }

  /* ---------- bag drawer ---------- */
  function renderBag() {
    const count = bag.reduce((n, l) => n + l.qty, 0);
    $$("[data-bag-count]").forEach((el) => { el.textContent = count; el.hidden = count === 0; });
    $(".bag-btn").setAttribute("aria-label", count ? `Open shopping bag, ${count} item${count === 1 ? "" : "s"}` : "Open shopping bag");
    const list = $("#bag-list");
    list.innerHTML = bag.map((l) => {
      const p = byId.get(l.id);
      return `<li class="bag-item" data-id="${esc(p.id)}">
        <img src="${esc(p.image)}" alt="" width="72" height="72">
        <div>
          <h3>${esc(p.name)}</h3>
          <p class="meta">${esc(p.id)} · ${money(p.price)} each</p>
          <div class="qty">
            <button type="button" data-bag-q="-1" aria-label="Decrease quantity of ${esc(p.name)}">${icon("minus")}</button>
            <span aria-live="polite">${l.qty}</span>
            <button type="button" data-bag-q="1" aria-label="Increase quantity of ${esc(p.name)}">${icon("plus")}</button>
          </div>
        </div>
        <div style="display:grid;justify-items:end;gap:6px">
          <button class="icon-btn remove" type="button" data-bag-remove aria-label="Remove ${esc(p.name)}">${icon("trash")}</button>
          <span class="line-price">${money(p.price * l.qty)}</span>
        </div>
      </li>`;
    }).join("");
    const total = bag.reduce((s, l) => s + byId.get(l.id).price * l.qty, 0);
    $("#bag-total").textContent = money(total);
    $("#bag-empty").hidden = bag.length > 0;
    $("#checkout").hidden = bag.length === 0;
    $("#bag-note").textContent = C.orderNote || "";
  }
  function openBag() { renderBag(); openDialog($("#bag-dialog")); }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const view = t.closest("[data-view]");
    if (view) { openProduct(view.dataset.view); return; }
    const add = t.closest("[data-add]");
    if (add) { addToBag(add.dataset.add); return; }
    const addSet = t.closest("[data-add-set]");
    if (addSet) {
      const s = ($("#sets")._sets || []).find((x) => x.id === addSet.dataset.addSet);
      if (s) { s.products.forEach((p) => addToBag(p.id, 1, true)); toast(`${s.name} added to your bag`, true); }
      return;
    }
    if (t.closest("[data-open-bag]")) { $("#toast").classList.remove("show"); openBag(); return; }
    const chip = t.closest(".chip[data-cat]");
    if (chip) { setFilter(chip.dataset.cat); return; }
    const fl = t.closest("[data-filter-link]");
    if (fl) {
      e.preventDefault();
      $("#search").value = ""; state.q = "";
      setFilter(fl.dataset.filterLink, true);
      closeMenu();
      return;
    }
    const bagItem = t.closest(".bag-item");
    if (bagItem) {
      const id = bagItem.dataset.id;
      const line = bag.find((l) => l.id === id);
      const q = t.closest("[data-bag-q]");
      if (q && line) setQty(id, line.qty + Number(q.dataset.bagQ));
      if (t.closest("[data-bag-remove]")) setQty(id, 0);
      return;
    }
    if (t.closest("#bag-dialog [data-close]")) {
      closeDialog($("#bag-dialog"));
      if (t.closest("[data-go-shop]")) $("#shop").scrollIntoView({ behavior: "smooth" });
    }
  });

  $("#clear-bag").addEventListener("click", () => { bag = []; saveBag(); });
  const form = $("#checkout");
  const saved = store.get("kevi-customer", {});
  if (saved.name) form.elements.name.value = saved.name;
  if (saved.location) form.elements.location.value = saved.location;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!bag.length) return;
    const extra = { name: form.elements.name.value.trim(), location: form.elements.location.value.trim() };
    store.set("kevi-customer", extra);
    window.open(waLink(msgLines(bag, extra)), "_blank", "noopener");
  });

  $("#search").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });

  const menuBtn = $(".menu-btn"), nav = $("#main-nav");
  function closeMenu() { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#main-nav a").forEach((a) => a.addEventListener("click", closeMenu));

  /* ---------- deep links: #product=KV-E01  or  #shop=earrings ---------- */
  function handleHash() {
    const h = decodeURIComponent(location.hash || "");
    let m;
    if ((m = h.match(/^#product=(.+)$/))) openProduct(m[1]);
    else if ((m = h.match(/^#shop=(.+)$/))) setFilter(m[1], true);
  }
  window.addEventListener("hashchange", handleHash);

  /* ---------- structured data for Google ---------- */
  function injectJsonLd() {
    const base = pageUrl();
    const abs = (src) => new URL(src, base).href;
    const data = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Store",
          name: C.brand,
          description: C.tagline,
          url: base,
          logo: abs("assets/img/brand/logo-dark.png"),
          image: abs("assets/img/brand/profile-picture.png"),
          telephone: `+${C.whatsapp}`,
          priceRange: `${money(Math.min(...PRODUCTS.map((p) => p.price)))}–${money(Math.max(...PRODUCTS.map((p) => p.price)))}`,
          currenciesAccepted: "KES",
          paymentAccepted: "M-Pesa",
          areaServed: { "@type": "Country", name: "Kenya" },
          sameAs: (C.socials || []).map((s) => s.url),
        },
        ...PRODUCTS.map((p) => ({
          "@type": "Product",
          name: p.name,
          sku: p.id,
          image: abs(p.image),
          description: p.description,
          category: catName(p.category),
          brand: { "@type": "Brand", name: C.brand },
          offers: {
            "@type": "Offer",
            price: p.price,
            priceCurrency: "KES",
            availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: productUrl(p),
          },
        })),
      ],
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  /* ---------- init ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  renderPriceTiles();
  renderChips();
  renderGrid();
  renderSets();
  renderSocials();
  renderBag();
  wireWa();
  injectJsonLd();
  handleHash();
})();
