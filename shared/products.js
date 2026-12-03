// Catalogo demo Rossi&Rossi — brand presi dai post Instagram del negozio.
// Foto: Unsplash (placeholder), prezzi indicativi.
const IMG = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

window.RR = {
  store: {
    name: "Rossi&Rossi",
    since: 1991,
    address: "Via Trento 60, Poggibonsi (SI)",
    instagram: "https://www.instagram.com/rossierossi_menswear/",
    booking: "https://calendar.app.google/1inArfD31Ee3mPG39", // link reale dalla bio Instagram
    maps: "https://maps.google.com/?q=Via+Trento+60+Poggibonsi",
  },
  hero: [
    IMG("1787044769242-cecf935f50e2", 1600),
    IMG("1764161974912-e3960e43739c", 1600),
    IMG("1617114919297-3c8ddb01f599", 1600),
    IMG("1787436025288-874f0696fcca", 1600),
  ],
  brands: [
    "Belstaff", "Seinse", "Impure", "Exton", "Markup", "Mulish",
    "Jeckerson", "Whitesand", "Roy Roger's", "Alessandro Gilles",
    "AMA Brand", "Super Culture", "Manuel Ritz",
  ],
  categories: ["Giubbotti", "Maglieria", "Camicie", "Pantaloni", "Calzature"],
  products: [
    { id: "belstaff-wax", brand: "Belstaff", name: "Giubbotto in cotone cerato", cat: "Giubbotti", price: 595, color: "Tabacco", img: IMG("1697319501786-8f5dc64326ad"), isNew: true },
    { id: "seinse-bomber", brand: "Seinse", name: "Bomber in suede con maniche in maglia", cat: "Giubbotti", price: 389, color: "Sabbia", img: IMG("1787044785481-e72ab76dc218"), isNew: true },
    { id: "impure-shetland", brand: "Impure", name: "Maglia full zip in lana Shetland", cat: "Maglieria", price: 159, color: "Blu notte", img: IMG("1762232979295-47b301ef9782") },
    { id: "impure-flanella", brand: "Impure", name: "Camicia in flanella a quadri", cat: "Camicie", price: 109, color: "Marrone", img: IMG("1601935033900-059813f9abfc") },
    { id: "seinse-velluto", brand: "Seinse", name: "Pantalone in velluto a coste", cat: "Pantaloni", price: 139, color: "Cuoio", img: IMG("1473966968600-fa801b869a1a") },
    { id: "exton-chelsea", brand: "Exton", name: "Stivaletto artigianale in pelle", cat: "Calzature", price: 249, color: "Testa di moro", img: IMG("1777987601423-f350ac29b3e9"), isNew: true },
    { id: "markup-puffer", brand: "Markup", name: "Puffer jacket trapuntato", cat: "Giubbotti", price: 229, color: "Nero", img: IMG("1551318181-655e9748c0a6") },
    { id: "mulish-peacoat", brand: "Mulish", name: "Peacoat in panno di lana", cat: "Giubbotti", price: 349, color: "Nero", img: IMG("1639270601211-9265bafae0f9") },
    { id: "gilles-blazer", brand: "Alessandro Gilles", name: "Blazer a quadri sfoderato", cat: "Giubbotti", price: 279, color: "Beige", img: IMG("1771249271337-1b603d1d353e") },
    { id: "whitesand-laccio", brand: "Whitesand", name: "Pantalone con laccio", cat: "Pantaloni", price: 149, color: "Panna", img: IMG("1789238052416-d6c439162025") },
    { id: "jeckerson-mondiale", brand: "Jeckerson", name: "Il Pantalone Mondiale", cat: "Pantaloni", price: 169, color: "Kaki", img: IMG("1791573391881-98b6b072e7ff"), isNew: true },
    { id: "royrogers-denim", brand: "Roy Roger's", name: "Jeans Denim Research", cat: "Pantaloni", price: 159, color: "Lavaggio medio", img: IMG("1637069585336-827b298fe84a") },
    { id: "ama-sneaker", brand: "AMA Brand", name: "Sneaker in pelle", cat: "Calzature", price: 179, color: "Bianco / cuoio", img: IMG("1603808033192-082d6919d3e1") },
    { id: "markup-dolcevita", brand: "Markup", name: "Dolcevita in lana merinos", cat: "Maglieria", price: 99, color: "Nero", img: IMG("1742315219142-5ada1b817717") },
    { id: "superculture-felpa", brand: "Super Culture", name: "Felpa girocollo", cat: "Maglieria", price: 119, color: "Nero", img: IMG("1611312449545-94176309c857") },
    { id: "ritz-cappotto", brand: "Manuel Ritz", name: "Cappotto in lana", cat: "Giubbotti", price: 429, color: "Cammello", img: IMG("1619603364937-8d7af41ef206") },
  ],
  // Look reale pubblicato dal negozio su Instagram (4 nov 2026)
  look: {
    title: "British attitude",
    text: "Un look dalle forti influenze scozzesi, dove la tradizione incontra il trend.",
    img: IMG("1787044769242-cecf935f50e2", 1400),
    items: ["seinse-bomber", "impure-shetland", "impure-flanella", "seinse-velluto", "exton-chelsea"],
  },
};

// Dettagli scheda prodotto (testi demo)
(() => {
  const D = {
    "belstaff-wax": ["Il giubbotto in cotone cerato è un classico del guardaroba maschile: carattere deciso e stile senza tempo. Quattro tasche frontali, collo in velluto a coste e chiusura con zip e bottoni a pressione.", "100% cotone cerato. Fodera 100% cotone.", "Regular", "Regno Unito"],
    "seinse-bomber": ["Bomber in suede morbido con maniche, collo e fondo in maglia a costine. Un capo dal gusto british, pensato per le mezze stagioni e per i giorni freddi con una maglia sotto.", "Esterno 100% pelle scamosciata. Maglia 100% lana.", "Regular", "Italia"],
    "impure-shetland": ["Maglia full zip in calda lana Shetland, lavorazione compatta e collo alto. Si porta da sola o sopra una camicia in flanella.", "100% lana Shetland.", "Regular", "Italia"],
    "impure-flanella": ["Camicia in morbida flanella a quadri, colletto button down e taschino al petto. Il lato spazzolato la rende calda al tatto.", "100% cotone flanella.", "Regular", "Italia"],
    "seinse-velluto": ["Pantalone in velluto a coste con pence e gamba affusolata. Vita con passanti e bottone, tasche america.", "98% cotone, 2% elastan.", "Slim", "Italia"],
    "exton-chelsea": ["Stivaletto artigianale in pelle con elastici laterali e linguetta posteriore. Suola in gomma cucita, comoda per tutto il giorno.", "Tomaia 100% pelle di vitello. Suola in gomma.", "Calzata regolare", "Italia"],
    "markup-puffer": ["Puffer jacket trapuntato con imbottitura leggera e cappuccio a scomparsa. Caldo, compatto e facile da abbinare.", "100% nylon. Imbottitura sintetica.", "Regular", "Italia"],
    "mulish-peacoat": ["Peacoat doppiopetto in panno di lana con revers ampi e bottoni in corno. Linea pulita, lunghezza al fianco.", "70% lana, 30% poliammide.", "Regular", "Italia"],
    "gilles-blazer": ["Blazer sfoderato a quadri, spalla morbida e due bottoni. Si porta con il denim o con un pantalone in flanella.", "60% lana, 40% cotone.", "Slim", "Italia"],
    "whitesand-laccio": ["L'iconico pantalone con il laccio in vita: comfort dell'utility-wear con materiali e linea più eleganti. La piccola pietra sulle tasche lo rende riconoscibile.", "97% cotone, 3% elastan.", "Regular", "Italia"],
    "jeckerson-mondiale": ["Il Pantalone Mondiale® con le toppe sulle ginocchia, segno distintivo del marchio. Tessuto in gabardina di cotone stretch.", "97% cotone, 3% elastan.", "Slim", "Italia"],
    "royrogers-denim": ["Jeans della linea Denim Research a cinque tasche, lavaggio medio e cimosa al fondo. Gamba dritta leggermente affusolata.", "100% cotone denim.", "Regular", "Italia"],
    "ama-sneaker": ["Sneaker in pelle liscia con inserti in camoscio e suola in gomma. Un modello pulito per tutti i giorni.", "Tomaia in pelle e camoscio. Suola in gomma.", "Calzata regolare", "Italia"],
    "markup-dolcevita": ["Dolcevita in lana merinos extrafine a costina sottile. Leggero, caldo, perfetto sotto un blazer o un cappotto.", "100% lana merinos.", "Slim", "Italia"],
    "superculture-felpa": ["Felpa girocollo in cotone garzato con polsini e fondo a costine. Vestibilità comoda.", "100% cotone.", "Oversize", "Italia"],
    "ritz-cappotto": ["Cappotto monopetto in lana, linea dritta e lunghezza al ginocchio. Un capo sartoriale che dura molte stagioni.", "80% lana, 20% poliammide.", "Regular", "Italia"],
  };
  const SIZES = { Pantaloni: ["44", "46", "48", "50", "52", "54", "56"], Calzature: ["40", "41", "42", "43", "44", "45"] };
  RR.products.forEach((p, i) => {
    const d = D[p.id] || [];
    p.desc = d[0]; p.comp = d[1]; p.fit = d[2]; p.made = d[3];
    p.sizes = SIZES[p.cat] || ["S", "M", "L", "XL", "XXL"];
    p.soldOut = [p.sizes[(i * 3) % p.sizes.length]]; // una taglia esaurita, per realismo
  });
  // Dettagli zoomati della stessa foto (imgix focal point)
  RR.crop = (p, fx, fy, z, w = 900) => p.img.replace(/w=\d+/, `w=${w}`).replace("fit=crop", `fit=crop&crop=focalpoint&fp-x=${fx}&fp-y=${fy}&fp-z=${z}`);
  RR.byId = (id) => RR.products.find((p) => p.id === id);
})();

// Carrello demo condiviso (localStorage, con fallback in memoria)
window.Cart = (() => {
  const KEY = "rr-cart";
  let mem = [];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return mem; } };
  const write = (c) => { mem = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} document.dispatchEvent(new CustomEvent("cart:change")); };
  return {
    items: () => read(),
    add(id, size = "M") { const c = read(); const f = c.find((i) => i.id === id && i.size === size); f ? f.qty++ : c.push({ id, size, qty: 1 }); write(c); },
    setQty(idx, q) { const c = read(); if (q <= 0) c.splice(idx, 1); else c[idx].qty = q; write(c); },
    remove(idx) { const c = read(); c.splice(idx, 1); write(c); },
    setSize(idx, size) { const c = read(); const dup = c.findIndex((x, j) => j !== idx && x.id === c[idx].id && x.size === size); if (dup > -1) { c[dup].qty += c[idx].qty; c.splice(idx, 1); } else c[idx].size = size; write(c); },
    clear() { write([]); },
    count: () => read().reduce((s, i) => s + i.qty, 0),
    total: () => read().reduce((s, i) => s + i.qty * (RR.products.find((p) => p.id === i.id)?.price || 0), 0),
  };
})();
window.eur = (n) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
