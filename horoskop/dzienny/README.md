# Horoskop dzienny

Horoskop na każdy dzień dla 12 znaków. Adres: https://platform.expert/horoskop/dzienny/ (i `/horoskop/dzienny/<znak>/`).

Jak działa „odświeżanie samo”: `node zbuduj.mjs` liczy z góry niebo na każdy dzień (Astronomy Engine) i składa teksty
dla wszystkich znaków na lata OD–DO (teraz 1.12.2026–31.12.2030) do `dane/RRRR-MM.json`. Na serwerze `wspolne.php`
wybiera dzisiejszą datę (czas polski) i składa stronę, więc Google widzi pełny tekst dnia, a nikt nie musi nic wgrywać codziennie.
Przed końcem 2030 przesuń DO, zbuduj i wgraj `dane/` ponownie.

- `src/teksty.mjs` – wszystkie teksty (autorskie). `src/niebo-dni.mjs` – obliczenia. `src/dzienny.css` – wygląd (doklejany do `../src/styl.css`).
- `zbuduj.mjs` – tworzy `dane/`, `slownik.json`, `styl.css`, `index.php` i `<znak>/index.php`.
- `wspolne.php` – strony (PHP 7.0+, bez bazy danych, tylko odczyt plików). `app.js` – zapamiętany znak (localStorage `horoskop.znak`).
- Parametr `?d=jutro|wczoraj|RRRR-MM-DD` pokazuje inny dzień (strony z parametrem mają noindex).
- Podgląd lokalnie: `php -S 127.0.0.1:8099 -t ..` z katalogu głównego repo, potem http://127.0.0.1:8099/horoskop/dzienny/
- Przy zmianie `app.js` podbij HD_V w `wspolne.php` (serwer trzyma .js w pamięci podręcznej rok).

Wgrywanie: `wdrozenie/wyslij-horoskop-dzienny.mjs` (na Macu Adama, Documents/wrozka-deploy).
