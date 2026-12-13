# Zgodność w parze (platform.expert/zgodnosc)

Dwie daty urodzenia albo dwa znaki zodiaku → wynik od razu: procent zgodności, uczucia, namiętność, rozmowa, zaufanie,
opis pary, rada. Z pełnymi datami liczymy (Astronomy Engine) Słońce, Księżyc, Merkurego, Wenus i Marsa w dniu urodzenia,
numerologię (droga życia) i zodiak chiński (rok od Li Chun). Imiona: liczba imienia i znaczenie z Imiennika.

- Stan wyniku jest w adresie po `#` (`#a=Imię~RRRR-MM-DD&b=Imię~znak`), więc link = wynik, a dane nie trafiają na serwer.
  Twoje dane zapamiętuje tylko przeglądarka (localStorage `zgodnosc.ja.v1`).
- Strony stałe: 78 par (`lew-waga.html`), 12 znaków (`lew.html`), tabela zgodności na stronie głównej, `sitemap.xml`.
- Przycisk „Pełna synastria” otwiera Wróżkę pod `#zgodnosc?a=RRRR-MM-DD,Imię&b=…` (formularz wypełnia się sam).

## Edycja
Teksty w `src/*.js` (znaki, planety, numerologia, 78 par), wygląd w `src/styl.css` i `src/strona.css`, strona w `src/index.html`.
Potem `node zbuduj.mjs`. Przy zmianie `app.js`, `silnik.js` albo danych podbij `V` w `zbuduj.mjs` (serwer trzyma .js w pamięci podręcznej rok).

Wszystkie teksty autorskie.
