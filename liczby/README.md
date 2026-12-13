# Godziny lustrzane i liczby anielskie

Jedno pole: wpisujesz godzinę (11:11, 12.21, 1111) albo dowolną liczbę (444, 4747) i od razu widzisz znaczenie: przesłanie, miłość, praca, pieniądze, duchowo, co zrobić teraz, czego unikać, numerologia, karta tarota, pora dnia, lustrzana para. Liczby spoza bazy są odczytywane cyfra po cyfrze.

- `src/*.js` – treści (cyfry 0–9, 38 godzin, 30 liczb), wszystkie autorskie. Format: `E(klucz, krótko, przesłanie, miłość, praca, pieniądze, duchowo, 'zrób1|zrób2|zrób3', unikaj, pytanie)`.
- `silnik.js` – rozpoznawanie wpisu, odczyt i HTML odpowiedzi (wspólny dla przeglądarki i budowania).
- `app.js` – strona główna (podpowiedzi, „teraz jest”, zapisane liczby w localStorage `liczby.moje.v1`).
- `node zbuduj.mjs` – składa `dane.js`, `index.html`, strony `11-11.html`, `444.html` itd. i `sitemap.xml`. Przy zmianie .js podbij `V` w zbuduj.mjs.

Adres: https://platform.expert/liczby/ (wgrywanie: `wdrozenie/wyslij-liczby.mjs`, bez `src/`, `zbuduj.mjs`, `README.md`).
