// Drawer carrello condiviso: ogni preview fornisce il markup con questi attributi
// [data-cart-open] [data-cart-close] [data-cart-count] #cart-drawer #cart-lines #cart-total [data-add="id"]
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const drawer = () => $("#cart-drawer");
  const open = () => { drawer().classList.add("is-open"); drawer().setAttribute("aria-hidden", "false"); $("[data-cart-close]", drawer())?.focus(); };
  const close = () => { drawer().classList.remove("is-open"); drawer().setAttribute("aria-hidden", "true"); };

  function render() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = Cart.count()));
    const lines = $("#cart-lines");
    if (!lines) return;
    const items = Cart.items();
    lines.innerHTML = items.length
      ? items.map((it, i) => {
          const p = RR.products.find((x) => x.id === it.id);
          return `<li class="cl">
            <img src="${p.img.replace("w=900", "w=200")}" alt="" />
            <div class="cl-info"><span class="cl-brand">${p.brand}</span><span class="cl-name">${p.name}</span><span class="cl-meta">Taglia ${it.size} · ${p.color}</span>
              <div class="cl-qty"><button type="button" data-q="${i}" data-d="-1" aria-label="Togli uno">−</button><span>${it.qty}</span><button type="button" data-q="${i}" data-d="1" aria-label="Aggiungi uno">+</button></div>
            </div><span class="cl-price">${eur(p.price * it.qty)}</span></li>`;
        }).join("")
      : `<li class="cl-empty">Il carrello è vuoto. Scegli un capo e aggiungilo da qui.</li>`;
    $("#cart-total").textContent = eur(Cart.total());
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-cart-open],[data-cart-close],[data-q]");
    if (!t) { if (e.target.id === "cart-drawer") close(); return; }
    if (t.dataset.add) { e.preventDefault(); Cart.add(t.dataset.add, t.dataset.size || "M"); open(); }
    else if (t.hasAttribute("data-cart-open")) { e.preventDefault(); open(); }
    else if (t.hasAttribute("data-cart-close")) close();
    else if (t.dataset.q) { const it = Cart.items()[+t.dataset.q]; Cart.setQty(+t.dataset.q, it.qty + +t.dataset.d); }
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
  document.addEventListener("cart:change", render);
  document.addEventListener("DOMContentLoaded", render);
})();
