# Horoskop 2027

Horoskop roczny dla 12 znaków zodiaku, horoskop chiński na rok Ognistej Kozy i kalendarz astrologiczny 2027.
Docelowy adres: https://platform.expert/horoskop/

- `index.html` – strona główna z kalkulatorem (data urodzenia → znak, zwierzę chińskie, rok osobisty).
- `2027/<znak>.html` – horoskop roczny dla znaku: miłość, praca, pieniądze, zdrowie, planety roku, 12 miesięcy.
- `2027/chinski/<zwierzę>.html` – horoskop chiński, najlepsze miesiące, lata urodzenia z datami chińskiego Nowego Roku.
- `2027/kalendarz.html` – wszystkie zjawiska roku (czas polski) i oś ruchu wstecznego planet.
- `sitemap.xml`, `ikona.svg`.

Źródła: `src/znaki.mjs` i `src/chinskie.mjs` (teksty roczne pisane ręcznie), `src/domy.mjs` (krótkie opisy planet w dziedzinach życia, z których składane są miesiące), `src/niebo.mjs` (obliczenia: Astronomy Engine z `../astronomy.browser.min.js`), `src/oceny.mjs` (oceny miesięcy), `src/styl.css`.
Po każdej zmianie: `node zbuduj.mjs`. Wymaga Node 18+.

Wszystkie teksty są autorskie, napisane od podstaw. Daty zjawisk są policzone, nie przepisane z innych stron.
Do wgrania na serwer: wszystko oprócz `src/`, `zbuduj.mjs`, `README.md` i folderu `dzienny/` (ten ma własny skrypt i README).
