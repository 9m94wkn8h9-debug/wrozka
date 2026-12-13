# Kalendarz księżycowy

Faza Księżyca dziś i najlepsze dni na strzyżenie, siew i sadzenie, ważne sprawy oraz depilację i porządki.
Docelowy adres: https://platform.expert/ksiezyc/

- `index.html` – Księżyc dziś (wybór miasta dla wschodu i zachodu), najbliższe fazy, najlepsze dni na 6 tygodni, kalendarz dowolnego miesiąca z filtrem.
- `strzyzenie-wlosow.html`, `ogrod.html`, `wazne-sprawy.html`, `uroda-i-dom.html` – strony tematyczne (werdykt na dziś, najlepsze dni, zasady, pytania).
- `<rok>/<miesiąc>.html` – miesiąc dzień po dniu (12.2026–12.2030); `<rok>/index.html` – pełnie, nowie, kwadry i zaćmienia roku.
- `silnik.js` – obliczenia i teksty wspólne dla przeglądarki i generatora; `app.js` – odświeżanie na żywo; `astronomy.browser.min.js` – Astronomy Engine (MIT), kopiowany z katalogu głównego repo.

Strony liczą „dziś” i każdy miesiąc w przeglądarce, więc nie trzeba ich odświeżać. Gotowe strony miesięcy (dla Google) są do grudnia 2030; żeby dodać kolejne lata, zmień `DO` w `zbuduj.mjs`.
Po każdej zmianie: `node zbuduj.mjs` (Node 18+). Przy zmianie `silnik.js` lub `app.js` podbij `V` w `zbuduj.mjs` (serwer trzyma .js rok w pamięci podręcznej).
Wgrywanie: `wdrozenie/wyslij-ksiezyc.mjs`. Teksty autorskie; zalecenia opisują tradycję, nie są poradą.
