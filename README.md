# Rossi&Rossi — demo e-commerce

Demo statica di presentazione per **Rossi&Rossi**, abbigliamento uomo in Via Trento 60, Poggibonsi.

Online: https://andreagalanti91.github.io/rossierossi/

- `index.html`, `catalogo.html`, `prodotto.html`, `carrello.html` — il sito (versione Atelier)
- `assets/` — stile e script comuni
- `media/` — hero, video e post dal profilo Instagram, loghi ufficiali dei marchi
- `shared/products.js` — catalogo demo (marchi reali dai post Instagram del negozio, prodotti e prezzi indicativi)
- `consegna/` — mockup e messaggi per il cliente (solo in locale, esclusa dal repository)
- `bozze/` — le due direzioni alternative scartate

Nessuna build: è HTML/CSS/JS statico. Per vederla in locale:

```bash
python3 -m http.server 4173
```

poi apri http://localhost:4173/

Foto prodotto: Unsplash (segnaposto). Hero, video e post: profilo Instagram @rossierossi_menswear.
Il checkout è dimostrativo: non invia ordini e non raccoglie pagamenti.
