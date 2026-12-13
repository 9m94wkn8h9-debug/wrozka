// Noworoczny los, zainspirowany japońskimi omikuji: potrząśnij pudełkiem, wypadnie patyczek z numerem i kartka z wróżbą na rok.
(function () {
  'use strict';
  var W = window.WR, S = window.WS, $ = S.$, esc = S.esc;
  var pudlo = $('pudlo'), panel = $('panel'), wynik = $('wynik');
  var faza = 'start';

  S.pasek($('gracze'));

  function przygotuj() {
    faza = 'start'; pudlo.className = 'pudlo'; $('patyk').textContent = '';
    var g = S.Gracze.aktualny();
    panel.innerHTML = (g ? '<p class="w-tekst">Losuje: <b>' + esc(g) + '</b></p>' : '') +
      '<p class="w-tekst">Pomyśl o nadchodzącym roku i potrząśnij pudełkiem. Na telefonie możesz nim naprawdę potrząsnąć.</p><button type="button" class="btn duzy" id="trzes">Potrząśnij pudełkiem</button>';
    $('trzes').onclick = trzes;
  }
  function trzes() {
    if (faza !== 'start') return; faza = 'trzes';
    var DM = window.DeviceMotionEvent;
    if (DM && typeof DM.requestPermission === 'function') DM.requestPermission().catch(function () {});
    pudlo.classList.add('trzesie'); S.szum(1.1, .06, 1800);
    panel.innerHTML = '<p class="w-tekst">Patyczki grzechoczą…</p>';
    setTimeout(function () {
      var nr = 1 + S.los(48);
      pudlo.classList.remove('trzesie'); pudlo.classList.add('wypadl'); $('patyk').textContent = nr;
      S.dzwon(.14, 880);
      setTimeout(function () { pokaz(nr); }, S.ruchMniej ? 100 : 900);
    }, S.ruchMniej ? 200 : 1300);
  }
  // potrząśnięcie telefonem
  var ost = 0;
  window.addEventListener('devicemotion', function (e) {
    var a = e.accelerationIncludingGravity || e.acceleration; if (!a || faza !== 'start') return;
    var m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
    if (m > 34 && Date.now() - ost > 1500) { ost = Date.now(); trzes(); }
  });

  function pokaz(nr) {
    faza = 'wynik';
    var st = S.wazone(W.LOS_WAGI), stopien = W.LOS_STOPNIE[st];
    var sprawy = W.LOS_SPRAWY.map(function (s) {
      var p = stopien.s === 2 ? [2, 2, 2, 1][S.los(4)] : stopien.s === 1 ? [2, 1, 1, 0][S.los(4)] : [1, 0, 0, 1][S.los(4)];
      return [s[0], S.wybierz(s[1][p]), p];
    });
    var rada = S.wybierz(W.LOS_RADY), kol = S.wybierz(W.LOS_KOLORY), liczba = 1 + S.los(49);
    var g = S.Gracze.aktualny(), zly = stopien.s === 0;
    S.dopisz('los', stopien.n, stopien.k);
    wynik.innerHTML = '<article class="karta los-kartka" id="kartkaLos">' + (g ? '<p class="kto">' + esc(g) + '</p>' : '') +
      '<p class="typ">Los nr ' + nr + ' na rok ' + S.rokWrozby() + '</p><h2 class="stopien s' + stopien.s + '">' + esc(stopien.n) + '</h2><p class="kr">' + esc(stopien.k) + '</p>' +
      '<dl class="sprawy">' + sprawy.map(function (s) { return '<div class="p' + s[2] + '"><dt>' + s[0] + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="rada"><b>Rada:</b> ' + esc(rada) + '</div><p class="mut small">Szczęśliwy kolor: <b>' + kol + '</b> · szczęśliwa liczba: <b>' + liczba + '</b></p>' +
      '<div class="akcje">' + (zly ? '<button type="button" class="btn" id="zawiaz">Zawiąż kartkę na gałązce</button>' : '<button type="button" class="btn" id="zabierz">Zabierz los ze sobą</button>') +
      '<button type="button" class="btn2" id="znowu">' + (S.Gracze.lista().length > 1 ? 'Następna osoba' : 'Nowy los dla kogoś innego') + '</button></div>' +
      (zly ? '<p class="mut small">W Japonii słabszy los zawiązuje się przy świątyni, żeby nie szedł z tobą do domu. Zrób to samo.</p>' : '') + S.dalej('los') + '</article>';
    panel.innerHTML = '';
    $('znowu').onclick = function () { if (S.Gracze.lista().length > 1) S.Gracze.nastepny(); wynik.innerHTML = ''; przygotuj(); pudlo.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'center' }); };
    if (zly) $('zawiaz').onclick = function () {
      var k = $('kartkaLos'); k.classList.add('zawiazana');
      setTimeout(function () {
        k.outerHTML = '<article class="karta"><div class="galaz" aria-hidden="true"><svg viewBox="0 0 300 120"><path d="M0 40C80 30 160 50 300 26" stroke="#7a5a3a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M150 42l-8 50h16z" fill="#fbf3df"/><path d="M140 42h20" stroke="#fbf3df" stroke-width="10" stroke-linecap="round"/><path d="M60 36l-6 40h12zM230 32l-6 44h12z" fill="#fbf3df88"/></svg></div><h2>Los został na gałązce</h2><p class="zn">Słabsza wróżba zostaje tutaj i nie pójdzie z tobą w nowy rok. Zabierz tylko radę: ' + esc(rada.charAt(0).toLowerCase() + rada.slice(1)) + '</p><div class="akcje"><button type="button" class="btn" id="znowu2">' + (S.Gracze.lista().length > 1 ? 'Następna osoba' : 'Zamknij') + '</button></div>' + S.dalej('los') + '</article>';
        $('znowu2').onclick = function () { if (S.Gracze.lista().length > 1) S.Gracze.nastepny(); wynik.innerHTML = ''; przygotuj(); };
      }, S.ruchMniej ? 50 : 900);
    };
    else $('zabierz').onclick = function () {
      S.udostepnij(S.obrazek('los-' + nr, stopien.n, [stopien.k].concat(sprawy.filter(function (s) { return s[2] === 2; }).slice(0, 2).map(function (s) { return s[0] + ': ' + s[1]; })), function (x, Wd) {
        x.fillStyle = '#fbf3df'; x.fillRect(Wd / 2 - 170, 120, 340, 760); x.fillStyle = '#b3242f'; x.fillRect(Wd / 2 - 170, 120, 340, 70);
        x.fillStyle = '#fbf3df'; x.textAlign = 'center'; x.font = '700 40px "Cormorant Garamond", serif'; x.fillText('Los nr ' + nr, Wd / 2, 170);
        x.fillStyle = '#2a2140'; x.font = '700 64px "Cormorant Garamond", serif';
        S.zawin(x, stopien.n, 300).forEach(function (l, i) { x.fillText(l, Wd / 2, 330 + i * 76); });
        x.font = '32px "Alegreya Sans", sans-serif'; x.fillStyle = '#5a4a3a'; x.fillText('na rok ' + S.rokWrozby(), Wd / 2, 560);
      }), 'Mój noworoczny los: ' + stopien.n);
    };
    setTimeout(function () { wynik.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'start' }); }, 60);
  }
  S.Gracze.zmiana(function () { if (faza === 'start') przygotuj(); });
  przygotuj();
})();
