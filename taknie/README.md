# Wróżba tak czy nie (platform.expert/taknie/)

Wahadło online: jedno pole na pytanie, odpowiedź od razu (tak, raczej tak, może, raczej nie, nie) z wyjaśnieniem i radą.

- `silnik.js` ocenia pytanie (otwarte, wybór, temat, termin, sprawy trudne) i wyznacza odpowiedź: ta sama dla tego samego pytania tego samego dnia w tej samej przeglądarce. Nic nie jest wysyłane na serwer.
- `app.js` rysuje wahadło (canvas), podpowiedzi do pytania i historię (localStorage `taknie.historia.v1`).
- Po odpowiedzi zaprasza do pełnego rozkładu we Wróżce: `../wrozka/#trzy?q=…`, `#rada`, `#drogi`, `#milosc`, `#celtycki`, `#taknie` (pole pytania wypełnia się samo).
- Strony najczęstszych pytań: `src/pytania.mjs`. Szablon: `src/index.html`, style `src/styl.css` (wspólne) + `src/strona.css`.
- Budowanie: `node zbuduj.mjs` (przy zmianie `silnik.js` lub `app.js` podbij `V`, bo serwer trzyma .js w pamięci przez rok).
- Wgrywanie: `wdrozenie/wyslij-taknie.mjs` (na Macu w Documents/wrozka-deploy).
