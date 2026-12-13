# Imiennik: znaczenie imion, imieniny i liczba imienia

Jedno pole: wpisujesz imię, zdrobnienie („Kasia”), obcą formę („John”), z literówką albo bez polskich liter, albo datę („6 grudnia”, „24.12”, „jutro”). Od razu widać: znaczenie i pochodzenie, imieniny z odliczaniem do najbliższych, charakter, miłość, praca, zdrobnienia i wołacz, odpowiedniki w innych językach, liczbę imienia (numerologia pitagorejska), popularność i trzy gotowe życzenia do skopiowania. Imiona spoza bazy dostają liczbę imienia i podpowiedzi.

- `src/*.js` – dane 245 imion, opisy autorskie. Format w `src/00-naglowek.js`. Daty imienin sprawdzone z tradycyjnym kalendarzem imienin (fakty, nie przepisywana baza).
- `silnik.js` – rozpoznawanie wpisu, numerologia, najbliższe imieniny, HTML odpowiedzi (wspólny dla przeglądarki i budowania).
- `app.js` – strona główna: podpowiedzi, imieniny dziś i jutro, „Imieniny bliskich” w localStorage `imiona.bliscy.v1` z eksportem do kalendarza (.ics, przypomnienie dzień wcześniej).
- `node zbuduj.mjs` – składa `dane.js`, `index.html`, strony `anna.html` itd. (z FAQ dla Google) i `sitemap.xml`. Przy zmianie .js podbij `V` w zbuduj.mjs.

Adres: https://platform.expert/imiona/ (wgrywanie: `wdrozenie/wyslij-imiona.mjs`, bez `src/`, `zbuduj.mjs`, `README.md`).
