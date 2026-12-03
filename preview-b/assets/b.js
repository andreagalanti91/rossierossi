/* Rossi&Rossi — Atelier · header, footer, menu, ricerca, carrello */
(function () {
  const { products, brands, categories, store } = RR;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const FREE = 150;
  const ic = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.3-3.8 4.2-5.5 7.5-5.5s6.2 1.7 7.5 5.5"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M3.5 7h17M3.5 12h17M3.5 17h17"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    plus: '<svg viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2 8h12"/></svg>',
    left: '<svg viewBox="0 0 24 24"><path d="m14.5 6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6"/></svg>',
  };
  const page = document.body.dataset.page;
  const url = { home: "index.html", cat: (q = "") => "catalogo.html" + q, prod: (id) => "prodotto.html?id=" + id, cart: "carrello.html" };
  const small = (src, w) => src.replace(/w=\d+/, "w=" + w);

  /* ---------- Chrome ---------- */
  const navLinks = [
    ["Nuovi arrivi", url.cat("?nuovi=1"), "nuovi"],
    ["Abbigliamento", url.cat(), "cat"],
    ["Calzature", url.cat("?cat=Calzature"), "calz"],
    ["Il look", "index.html#look", "look"],
    ["Il negozio", "index.html#negozio", "negozio"],
  ];
  $("#chrome-top").outerHTML = `
  <a href="#main" class="sr">Vai al contenuto</a>
  <ul class="notice" aria-label="Avvisi">
    <li class="on">Ritiro gratuito in negozio a Poggibonsi</li>
    <li>Spedizione gratuita sopra ${eur(FREE)}</li>
    <li>Reso facile entro 30 giorni</li>
  </ul>
  <header class="bar"><div class="bar-in">
    <button class="icon-btn burger" data-open="menu" aria-label="Apri menu">${ic.menu}</button>
    <nav class="nav" aria-label="Principale">${navLinks.slice(0, 4).map(([l, h, k]) => `<a href="${h}" ${k === page ? 'aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
    <a class="logo" href="${url.home}" aria-label="Rossi&Rossi, homepage"><img src="media/logos/rossi-nero.png" alt="Rossi&amp;Rossi" width="2227" height="634" /></a>
    <div class="act">
      <a class="icon-btn hide-m" href="#" aria-label="Account">${ic.user}</a>
      <button class="icon-btn" data-open="cart" aria-label="Apri carrello">${ic.bag}<span class="count" data-count>0</span></button>
    </div>
  </div></header>

  <div class="sheet" id="menu" aria-hidden="true">
    <div class="scrim" data-close></div>
    <aside class="menu-panel" role="dialog" aria-label="Menu">
      <div class="menu-head"><a class="logo" href="${url.home}"><img src="media/logos/rossi-nero.png" alt="Rossi&amp;Rossi, homepage" width="2227" height="634" /></a><button class="icon-btn" data-close aria-label="Chiudi menu">${ic.close}</button></div>
      <nav>${navLinks.map(([l, h]) => `<a href="${h}">${l}<span aria-hidden="true">›</span></a>`).join("")}</nav>
      <h3>Categorie</h3>
      <div class="menu-brands">${categories.map((c) => `<a href="${url.cat("?cat=" + encodeURIComponent(c))}">${c}</a>`).join("")}</div>
      <h3>Marchi</h3>
      <div class="menu-brands">${brands.map((b) => `<a href="${url.cat("?brand=" + encodeURIComponent(b))}">${b}</a>`).join("")}</div>
      <div class="menu-foot"><strong>${store.address}</strong><a class="link" href="${store.booking}" target="_blank" rel="noopener" style="justify-self:start">Prenota consulenza gratuita</a></div>
    </aside>
  </div>


  <div class="sheet" id="cart" aria-hidden="true">
    <div class="scrim" data-close></div>
    <aside class="drawer-panel" role="dialog" aria-label="Carrello">
      <div class="drawer-head"><h2>Carrello<span data-count-label></span></h2><button class="icon-btn" data-close aria-label="Chiudi carrello">${ic.close}</button></div>
      <div class="ship" data-ship></div>
      <div class="lines" id="drawer-lines"></div>
      <div class="drawer-foot" id="drawer-foot">
        <div class="row total"><span>Subtotale</span><span data-total></span></div>
        <p class="row small"><span>Spedizione e sconti calcolati al passaggio successivo</span></p>
        <a class="btn block" href="${url.cart}">Vai al carrello</a>
        <button class="btn ghost block" data-close>Continua lo shopping</button>
      </div>
    </aside>
  </div>
  <div class="toast" role="status" id="toast"></div>`;

  const foot = $("#chrome-foot");
  if (foot) foot.outerHTML = `
  <footer class="foot"><div class="wrap">
    <div class="foot-news">
      <div><h2>Novità e inviti in negozio</h2><p>Una mail quando arrivano i nuovi capi. Niente spam.</p></div>
      <div><form class="news-form" id="news"><label class="sr" for="news-mail">La tua email</label><input id="news-mail" type="email" placeholder="La tua email" required /><button type="submit">Iscriviti</button></form><p class="news-ok" id="news-ok" role="status"></p></div>
    </div>
    <div class="foot-cols">
      <div><a class="logo" href="${url.home}"><img src="media/logos/rossi-nero.png" alt="Rossi&amp;Rossi, homepage" width="2227" height="634" /></a><address>Abbigliamento uomo dal ${store.since}<br />${store.address}</address><p style="margin-top:12px"><a class="link" href="${store.maps}" target="_blank" rel="noopener">Indicazioni stradali</a></p></div>
      <div><h3>Shop</h3><ul><li><a href="${url.cat("?nuovi=1")}">Nuovi arrivi</a></li>${categories.map((c) => `<li><a href="${url.cat("?cat=" + c)}">${c}</a></li>`).join("")}</ul></div>
      <div><h3>Servizi</h3><ul><li><a href="${store.booking}" target="_blank" rel="noopener">Prenota consulenza gratuita</a></li><li><a href="#">Cerimonia e sposo</a></li><li><a href="#">Orli su misura</a></li><li><a href="#">Spedizioni e resi</a></li></ul></div>
      <div><h3>Seguici</h3><ul><li><a href="${store.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.facebook.com/rossierossiabbigliamento/" target="_blank" rel="noopener">Facebook</a></li></ul></div>
    </div>
    <div class="foot-legal"><span>© ${new Date().getFullYear()} Rossi&amp;Rossi · Demo di presentazione, prodotti e prezzi indicativi</span><span class="pay"><span>Visa</span><span>Mastercard</span><span>PayPal</span><span>Satispay</span></span></div>
  </div></footer>`;

  /* ---------- Avvisi a rotazione ---------- */
  const notes = $$(".notice li");
  let ni = 0;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { notes[ni].classList.remove("on"); ni = (ni + 1) % notes.length; notes[ni].classList.add("on"); }, 4000);

  /* ---------- Sheet (menu, ricerca, carrello) ---------- */
  let lastFocus;
  function open(id) {
    lastFocus = document.activeElement;
    $$(".sheet.open").forEach((s) => close(s, true));
    const s = $("#" + id);
    s.classList.add("open"); s.setAttribute("aria-hidden", "false"); document.body.classList.add("lock");
    setTimeout(() => $("[data-close]:not(.scrim)", s)?.focus(), 60);
  }
  function close(s, silent) {
    s = s || $(".sheet.open"); if (!s) return;
    s.classList.remove("open"); s.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock");
    if (!silent) lastFocus?.focus?.();
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); open(o.dataset.open); return; }
    if (e.target.closest("[data-close]")) close(e.target.closest(".sheet"));
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); $$(".card.picking").forEach((c) => c.classList.remove("picking")); } });

  /* ---------- CTA consulenza gratuita (sticky) ---------- */
  document.body.insertAdjacentHTML("beforeend", `<a class="consult" href="${store.booking}" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>
    <span>Prenota consulenza gratuita<small>In negozio, Via Trento 60</small></span></a>`);

  /* ---------- Video: autoplay muto, pausa accessibile, niente autoplay con riduzione movimento ---------- */
  const ICP = { play: '<svg viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z"/></svg>', pause: '<svg viewBox="0 0 14 14"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z"/></svg>' };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const autoVids = [];
  $$("video[data-auto]").forEach((v) => {
    const btn = v.parentElement.querySelector("[data-vid]");
    const sync = () => { if (!btn) return; btn.innerHTML = v.paused ? ICP.play : ICP.pause; btn.setAttribute("aria-label", v.paused ? "Riproduci il video" : "Metti in pausa il video"); };
    v.addEventListener("play", sync); v.addEventListener("pause", sync); sync();
    btn?.addEventListener("click", () => { v.dataset.user = v.paused ? "" : "paused"; v.paused ? v.play() : v.pause(); });
    if (reduce) return;
    autoVids.push(v);
  });
  // parte solo quando è visibile, per non consumare dati su mobile
  function checkVids() {
    autoVids.forEach((v) => {
      const r = v.getBoundingClientRect(), vis = r.bottom > innerHeight * 0.15 && r.top < innerHeight * 0.85;
      if (vis && v.paused && v.dataset.user !== "paused") v.play().catch(() => {});
      else if (!vis && !v.paused) v.pause();
    });
  }
  let vTick;
  addEventListener("scroll", () => { cancelAnimationFrame(vTick); vTick = requestAnimationFrame(checkVids); }, { passive: true });
  addEventListener("resize", checkVids); addEventListener("load", checkVids); checkVids();

  /* ---------- Carrello ---------- */
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2400); }
  function shipMsg(total) {
    if (!total) return `Spedizione gratuita sopra ${eur(FREE)} · ritiro in negozio sempre gratuito`;
    const left = FREE - total;
    return `${left > 0 ? `Ti mancano <strong>${eur(left)}</strong> per la spedizione gratuita` : "<strong>Hai diritto alla spedizione gratuita</strong>"}<div class="track"><i style="width:${Math.min(100, (total / FREE) * 100)}%"></i></div>`;
  }
  function lineHTML(it, i, opts = {}) {
    const p = RR.byId(it.id); if (!p) return "";
    const sizeCtl = opts.sizeSelect
      ? `<label class="li-m">Taglia <select data-size="${i}" aria-label="Taglia">${p.sizes.map((s) => `<option ${s === it.size ? "selected" : ""} ${p.soldOut.includes(s) && s !== it.size ? "disabled" : ""}>${s}</option>`).join("")}</select></label>`
      : `<div class="li-m">Taglia ${it.size} · ${p.color}</div>`;
    return `<div class="line ${opts.flash === i ? "added" : ""}">
      <a href="${url.prod(p.id)}"><img src="${small(p.img, 240)}" alt="${p.name}" /></a>
      <div><span class="li-b">${p.brand}</span><a class="li-n" href="${url.prod(p.id)}">${p.name}</a>${sizeCtl}${opts.sizeSelect ? `<div class="li-m">Colore ${p.color}</div>` : ""}
        <div class="qty"><button type="button" data-qty="${i}" data-d="-1" aria-label="Diminuisci quantità">−</button><span aria-live="polite">${it.qty}</span><button type="button" data-qty="${i}" data-d="1" aria-label="Aumenta quantità">+</button></div></div>
      <div class="li-r"><strong>${eur(p.price * it.qty)}</strong><button type="button" class="rm" data-rm="${i}">Rimuovi</button></div>
    </div>`;
  }
  let flash = -1;
  function render() {
    const items = Cart.items(), n = Cart.count(), tot = Cart.total();
    $$("[data-count]").forEach((el) => { if (el.textContent !== String(n)) { el.textContent = n; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } });
    $$("[data-count-label]").forEach((el) => (el.textContent = n ? `(${n})` : ""));
    $$("[data-total]").forEach((el) => (el.textContent = eur(tot)));
    $$("[data-ship]").forEach((el) => (el.innerHTML = shipMsg(tot)));
    $("#drawer-lines").innerHTML = items.length ? items.map((it, i) => lineHTML(it, i, { flash })).join("")
      : `<div class="empty"><h3 class="serif" style="font-size:24px;font-weight:400">Il carrello è vuoto</h3><p>Scopri i nuovi arrivi della stagione.</p><a class="btn" href="${url.cat("?nuovi=1")}">Vedi i nuovi arrivi</a></div>`;
    $("#drawer-foot").hidden = !items.length;
    flash = -1;
    document.dispatchEvent(new CustomEvent("cart:render"));
  }
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]"); if (q) { const i = +q.dataset.qty; Cart.setQty(i, Cart.items()[i].qty + +q.dataset.d); return; }
    const r = e.target.closest("[data-rm]"); if (r) { const it = Cart.items()[+r.dataset.rm]; Cart.remove(+r.dataset.rm); toast(`${RR.byId(it.id).name} rimosso dal carrello`); }
  });
  document.addEventListener("change", (e) => { const s = e.target.closest("[data-size]"); if (s) Cart.setSize(+s.dataset.size, s.value); });
  document.addEventListener("cart:change", render);

  function add(id, size, { silent } = {}) {
    Cart.add(id, size);
    flash = Cart.items().findIndex((x) => x.id === id && x.size === size);
    render();
    if (!silent) open("cart");
  }

  /* ---------- Card prodotto con scelta taglia ---------- */
  function card(p, { eager } = {}) {
    const alt = RR.crop(p, 0.5, 0.35, 1.8, 700);
    return `<article class="card" data-id="${p.id}">
      <div class="ph">
        <a href="${url.prod(p.id)}" tabindex="-1"><img src="${small(p.img, 700)}" alt="${p.name}, ${p.brand}" loading="${eager ? "eager" : "lazy"}" /><img class="alt" src="${alt}" alt="" loading="lazy" /></a>
        ${p.isNew ? '<span class="badge">Nuovo</span>' : ""}
        <div class="quick" aria-hidden="true"><p>Scegli la taglia</p><div class="sizes">${p.sizes.map((s) => `<button type="button" class="sz" data-quick="${s}" ${p.soldOut.includes(s) ? 'disabled aria-label="' + s + ' esaurita"' : ""} tabindex="-1">${s}</button>`).join("")}</div></div>
        <button type="button" class="plus" data-pick aria-expanded="false" aria-label="Aggiungi ${p.name} al carrello: scegli la taglia">${ic.plus}</button>
      </div>
      <div class="meta"><span class="b">${p.brand}</span><a class="n" href="${url.prod(p.id)}">${p.name}</a><span class="p">${eur(p.price)}</span></div>
    </article>`;
  }
  function setPicking(c, on) {
    c.classList.toggle("picking", on);
    $("[data-pick]", c).setAttribute("aria-expanded", on);
    $(".quick", c).setAttribute("aria-hidden", !on);
    $$(".quick .sz", c).forEach((b) => (b.tabIndex = on ? 0 : -1));
    if (on) $(".quick .sz:not([disabled])", c)?.focus();
  }
  document.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-pick]");
    if (pick) { const c = pick.closest(".card"); const on = !c.classList.contains("picking"); $$(".card.picking").forEach((x) => setPicking(x, false)); setPicking(c, on); return; }
    const qs = e.target.closest("[data-quick]");
    if (qs) { const c = qs.closest(".card"); setPicking(c, false); add(c.dataset.id, qs.dataset.quick); return; }
    if (!e.target.closest(".card")) $$(".card.picking").forEach((x) => setPicking(x, false));
  });

  function rail(el) {
    const wrap = el.closest("section") || document;
    $$("[data-rail]", wrap).forEach((b) => b.addEventListener("click", () => el.scrollBy({ left: (b.dataset.rail === "next" ? 1 : -1) * el.clientWidth * 0.75, behavior: "smooth" })));
  }

  /* ---------- Newsletter demo ---------- */
  $("#news")?.addEventListener("submit", (e) => { e.preventDefault(); $("#news-ok").textContent = "Iscrizione registrata (demo). Ti scriveremo all'arrivo dei nuovi capi."; e.target.reset(); });

  /* ---------- Loghi ufficiali dei marchi (media/logos) ---------- */
  const LOGOS = {
    "Belstaff": ["belstaff.svg"], "Seinse": ["seinse.svg"], "Impure": ["impure.png", "tall"], "Exton": ["exton.png"],
    "Markup": ["markup.svg", "tall"], "Mulish": ["mulish.png", "tall"], "Jeckerson": ["jeckerson.png"], "Whitesand": ["whitesand.png"],
    "Roy Roger's": ["royrogers.png", "tall keep"], "Alessandro Gilles": ["gilles.svg"], "AMA Brand": ["ama.png", "tall keep"], "Manuel Ritz": ["manuelritz.svg"],
  };
  const logo = (b) => LOGOS[b] ? `<img src="media/logos/${LOGOS[b][0]}" alt="${b}" class="${LOGOS[b][1] || ""}" loading="lazy" />` : `<span class="word">${b}</span>`;

  window.B = { card, add, open, close, toast, render, rail, lineHTML, url, ic, small, FREE, logo };
  render();
})();
