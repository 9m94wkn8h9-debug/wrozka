# Sennik

Sennik online: opis snu własnymi słowami → rozpoznane symbole → odczyt zależny od nastroju snu, plus słownik 199 haseł w 15 działach, noc tygodnia i faza Księżyca, liczby ze snu i prywatny dziennik (localStorage).

- `index.html`, `app.js`, `dane.js`, `ikona.svg` – strona główna sennika.
- `sen/*.html` – osobna strona dla każdego hasła (dla wyszukiwarek), `sitemap.xml`.
- `src/dane/*.js` – treść haseł (źródło). Po każdej zmianie uruchom `node zbuduj.mjs`, który składa `dane.js` i generuje `sen/` oraz `sitemap.xml`. Przy zmianie `app.js` lub `dane.js` podbij `?v=` w `index.html` (serwer trzyma pliki .js w pamięci podręcznej).

Format hasła: `S(nazwa, dział, rdzenie słów do rozpoznawania, tradycja, psychologia, gdy sen przyjemny, gdy niepokojący, pytanie, 'wariant|znaczenie;...')`.

Wszystkie opisy są autorskie, napisane od podstaw na motywach tradycji ludowej (wspólne dziedzictwo) i ogólnych idei psychologii snu. Nie kopiujemy treści z innych senników.

Docelowy adres: https://platform.expert/sennik/ (wgrać cały folder `sennik/` bez `src/` i `zbuduj.mjs`).
