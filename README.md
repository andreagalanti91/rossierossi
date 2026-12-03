# Rossi&Rossi — demo e-commerce

Demo statica di presentazione per **Rossi&Rossi**, abbigliamento uomo in Via Trento 60, Poggibonsi.

- `preview-b/` — **versione scelta (Atelier)**: home, catalogo, scheda prodotto, carrello
- `preview-a/`, `preview-c/` — direzioni alternative scartate
- `shared/products.js` — catalogo demo (marchi reali dai post Instagram del negozio, prodotti e prezzi indicativi)
- `consegna/` — mockup e messaggi per il cliente

Nessuna build: è HTML/CSS/JS statico. Per vederla in locale:

```bash
python3 -m http.server 4173
```

poi apri http://localhost:4173/preview-b/

Foto prodotto: Unsplash (segnaposto). Hero e video: profilo Instagram @rossierossi_menswear.
Il checkout è dimostrativo: non invia ordini e non raccoglie pagamenti.
