// 12 winogron o północy: z każdym uderzeniem zegara jedno winogrono, każde to jeden miesiąc nowego roku.
(function () {
  'use strict';
  var W = window.WR, S = window.WS, $ = S.$, esc = S.esc;
  var tarcza = $('tarcza'), srodek = $('srodek'), panel = $('panel'), wynik = $('wynik');
  var ODSTEP = 2300; // ms między uderzeniami (w Hiszpanii około 3 s)
  var stan = null, zegar = null, odlicz = null;

  S.pasek($('gracze'));
  S.przelacznikDzwieku($('dzwiek'));

  function rysuj() {
    var h = '';
    for (var i = 0; i < 12; i++) {
      var a = (i + 1) / 12 * Math.PI * 2 - Math.PI / 2, x = 50 + Math.cos(a) * 39, y = 50 + Math.sin(a) * 39;
      h += '<button type="button" class="grono" data-i="' + i + '" style="left:' + x + '%;top:' + y + '%" aria-label="' + W.MIESIACE[i] + '"><span>' + (i + 1) + '</span></button>';
    }
    tarcza.innerHTML = h;
  }
  function przygotuj() {
    clearTimeout(zegar); clearInterval(odlicz);
    stan = { k: -1, jedz: [], faza: 'start', t: 0 };
    rysuj();
    srodek.innerHTML = '<b>Start</b><span>dzwon wybija północ</span>'; srodek.disabled = false;
    var g = S.Gracze.aktualny(), d = new Date(), h = '';
    if (g) h += '<p class="w-tekst">Je winogrona: <b>' + esc(g) + '</b></p>';
    h += '<p class="w-tekst">Przy każdym uderzeniu dzwonu zjedz jedno winogrono: dotknij świecącej kiści albo naciśnij spację. Zdążysz przed następnym uderzeniem, to miesiąc będzie słodki.</p>';
    if (d.getMonth() === 11 && d.getDate() === 31 && d.getHours() >= 23) h += '<button type="button" class="btn2" id="opolnocy">Uruchom samo o północy</button>';
    panel.innerHTML = h;
    var op = $('opolnocy'); if (op) op.onclick = czekajNaPolnoc;
  }
  function czekajNaPolnoc() {
    var p = new Date(); p.setHours(24, 0, 0, 0);
    srodek.disabled = true; S.audio();
    odlicz = setInterval(function () {
      var r = Math.max(0, p - Date.now()), s = Math.ceil(r / 1000);
      srodek.innerHTML = '<b>' + Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) + '</b><span>do północy</span>';
      if (r <= 0) { clearInterval(odlicz); start(true); }
    }, 250);
    panel.innerHTML = '<p class="w-tekst">Zostaw telefon na stole z włączonym ekranem. O północy dzwon zacznie bić sam. Przygotuj 12 winogron!</p>';
  }
  function start(odRazu) {
    if (stan.faza !== 'start') return;
    S.audio(); stan.faza = 'gra'; srodek.disabled = false;
    var n = odRazu ? 0 : 3;
    panel.innerHTML = '<p class="w-tekst">Przygotuj się…</p>';
    (function licz() {
      if (n > 0) { srodek.innerHTML = '<b>' + n + '</b><span>przygotuj się</span>'; n--; zegar = setTimeout(licz, 800); return; }
      uderz();
    })();
  }
  function uderz() {
    if (stan.k >= 0 && stan.jedz[stan.k] == null) { stan.jedz[stan.k] = false; oznacz(stan.k, 'kwasne'); }
    stan.k++;
    if (stan.k >= 12) { zegar = setTimeout(koniec, 900); return; }
    stan.t = Date.now(); S.dzwon(.34, 330);
    var el = tarcza.children[stan.k]; el.classList.add('teraz');
    srodek.innerHTML = '<b>' + (stan.k + 1) + '</b><span>' + W.MIESIACE[stan.k].toLowerCase() + ': jedz!</span>';
    panel.innerHTML = '<p class="w-tekst">Uderzenie ' + (stan.k + 1) + ' z 12</p>';
    zegar = setTimeout(uderz, ODSTEP);
  }
  function oznacz(i, k) { var el = tarcza.children[i]; el.classList.remove('teraz'); el.classList.add(k); }
  function zjedz() {
    if (!stan || stan.faza !== 'gra' || stan.k < 0 || stan.k >= 12 || stan.jedz[stan.k] != null) return;
    stan.jedz[stan.k] = true; oznacz(stan.k, 'zjedzone');
    if (navigator.vibrate) navigator.vibrate(18);
  }
  srodek.addEventListener('click', function () { if (stan.faza === 'start') start(); else zjedz(); });
  tarcza.addEventListener('click', function () { zjedz(); });
  document.addEventListener('keydown', function (e) { if (e.key === ' ' && stan && stan.faza === 'gra' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); zjedz(); } });

  function koniec() {
    stan.faza = 'koniec';
    var sl = S.tasuj(W.SLODKIE), kw = S.tasuj(W.KWASNE), ile = stan.jedz.filter(Boolean).length, rok = S.rokWrozby();
    var mies = stan.jedz.map(function (j, i) { var o = j ? sl[i] : kw[i]; return { m: W.MIESIACE[i], s: j, w: o[0], t: o[1] }; });
    var ocena = ile === 12 ? 'Wszystkie dwanaście zjedzone na czas! Według hiszpańskiego zwyczaju to zapowiedź bardzo szczęśliwego roku.' :
      ile >= 9 ? 'Prawie wszystkie na czas. Rok w większości słodki, z kilkoma miesiącami, które poproszą o cierpliwość.' :
      ile >= 5 ? 'Rok pół na pół: słodkie miesiące przeplatają się z takimi, które czegoś cię nauczą.' :
      'Winogrona uciekały, ale to nic złego: kwaśne miesiące to wskazówki, gdzie uważać. Resztę roku osłodzisz sam.';
    var g = S.Gracze.aktualny();
    S.dopisz('winogrona', ile + ' z 12 na czas', mies.filter(function (m) { return m.s; }).slice(0, 3).map(function (m) { return m.w.toLowerCase(); }).join(', '));
    srodek.innerHTML = '<b>' + ile + '/12</b><span>na czas</span>';
    wynik.innerHTML = '<article class="karta win-wynik">' + (g ? '<p class="kto">' + esc(g) + '</p>' : '') + '<p class="typ">Twój rok ' + rok + ' w dwunastu winogronach</p><h2>' + ile + ' z 12 słodkich</h2><p class="zn">' + esc(ocena) + '</p>' +
      '<ol class="miesiace">' + mies.map(function (m) { return '<li class="' + (m.s ? 'sl' : 'kw') + '"><span class="mn">' + m.m + '</span><b>' + esc(m.w) + '</b><span>' + esc(m.t) + '</span></li>'; }).join('') + '</ol>' +
      '<div class="akcje"><button type="button" class="btn" id="znowu">' + (S.Gracze.lista().length > 1 ? 'Następna osoba' : 'Jeszcze raz') + '</button><button type="button" class="btn2" id="obraz">Zapisz obrazek</button></div>' + S.dalej('winogrona') + '</article>';
    panel.innerHTML = '';
    $('znowu').onclick = function () { if (S.Gracze.lista().length > 1) S.Gracze.nastepny(); wynik.innerHTML = ''; przygotuj(); };
    $('obraz').onclick = function () {
      S.udostepnij(S.obrazek('winogrona-' + rok, (g ? g + ': ' : '') + 'Mój ' + rok, [ile + ' z 12 winogron na czas'], function (x, Wd) {
        x.textAlign = 'left';
        mies.forEach(function (m, i) {
          var c = i % 2, r = i / 2 | 0, X = 110 + c * 450, Y = 130 + r * 140;
          x.fillStyle = m.s ? '#86e3d3' : '#ffb3a7'; x.beginPath(); x.arc(X, Y, 26, 0, 7); x.fill();
          x.fillStyle = '#aeb2dc'; x.font = '28px "Alegreya Sans", sans-serif'; x.fillText(m.m, X + 46, Y - 8);
          x.fillStyle = '#ffe7ae'; x.font = '700 42px "Cormorant Garamond", serif'; x.fillText(m.w, X + 46, Y + 32);
        });
      }), 'Mój rok w 12 winogronach');
    };
    setTimeout(function () { wynik.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'start' }); }, 120);
  }
  S.Gracze.zmiana(function () { if (stan && stan.faza === 'start') przygotuj(); });
  przygotuj();
})();
