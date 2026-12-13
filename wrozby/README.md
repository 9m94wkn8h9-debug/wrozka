# Wróżby andrzejkowe i sylwestrowe (platform.expert/wrozby/)

Sześć interaktywnych wróżb plus słownik i dwa poradniki. Nic, co wpisuje użytkownik, nie idzie na serwer.

- `dane.js`: wszystkie teksty (40 kształtów z wosku jako figury + znaczenia, kubki, noworoczny los, 12 winogron, buty, życzenia). Działa w przeglądarce i w Node.
- `wspolne.js`: osoby przy stole (localStorage `wrozby.gracze.v1`), „Wróżby wieczoru” (`wrozby.wieczor.v1`), obrazek do zapisania, dźwięk syntezowany.
- Moduły: `wosk.js` (lanie wosku: woda, klucz, stygnięcie, obracanie przy świecy, trzy cienie), `buty.js`, `kubki.js`, `winogrona.js` (start sam o północy w sylwestra po 23:00), `zyczenie.js` (kartka płonie, tekst nie jest zapisywany), `los.js` (inspiracja omikuji), `start.js` (strona główna, odliczanie).
- Strony generuje `node zbuduj.mjs` z `src/szablon.html` i `src/*.css`. Przy zmianie plików .js podbij `V`.
- Wgrywanie: `wdrozenie/wyslij-wrozby.mjs` (na Macu w Documents/wrozka-deploy).
