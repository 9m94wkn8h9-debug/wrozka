// Wróżba z butami: każdy ustawia but, ostatni przestawia się na początek, aż któryś przekroczy próg.
(function () {
  'use strict';
  var W = window.WR, S = window.WS, $ = S.$, esc = S.esc;
  var scena = $('korytarz'), panel = $('panel'), wynik = $('wynik');
  var cel = W.BUTY_CEL[new Date().getMonth() === 10 ? 0 : 3];
  var BW = 74; // szerokość „miejsca” na but w jednostkach SVG
  var stan = null, anim = null;

  S.pasek($('gracze'), { wymagaj: 2, wszyscy: true, tytul: 'Kto stawia but?' });

  function butSVG(kol) {
    return '<path d="M4 34C2 26 6 22 12 22L30 22L34 8L46 8L48 22C60 22 70 25 74 31L74 36L4 36Z" fill="' + kol + '" stroke="#0008" stroke-width="1.5"/><path d="M4 36L74 36L74 40L4 40Z" fill="#2a1a10"/><path d="M36 12L46 12M36 16L46 16" stroke="#0006" stroke-width="2"/>';
  }
  function rysujCel() {
    $('cele').innerHTML = W.BUTY_CEL.map(function (c) { return '<button type="button" role="radio" aria-checked="' + (c === cel) + '" data-c="' + c.id + '">' + esc(c.n) + '</button>'; }).join('');
  }
  $('cele').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; cel = W.BUTY_CEL.filter(function (c) { return c.id === b.dataset.c; })[0]; rysujCel(); };

  function przygotuj() {
    var l = S.Gracze.lista();
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    if (l.length < 2) { scena.innerHTML = '<div class="pusto">Dopiszcie imiona powyżej. Każda osoba to jeden but.</div>'; panel.innerHTML = ''; return; }
    var kol = l.map(function (_, i) { return S.Gracze.kolor(i); });
    var kolej = S.tasuj(l.map(function (_, i) { return i; })); // kolejność od ściany do drzwi
    var n = l.length, drzwi = n + 3 + S.los(6); // numer miejsca, w którym jest próg
    stan = { l: l, kol: kol, poz: {}, n: n, drzwi: drzwi, ruchy: 0, meta: [], tyl: 0 };
    kolej.forEach(function (g, i) { stan.poz[g] = i; });
    rysuj(0);
    panel.innerHTML = '<button type="button" class="btn duzy" id="ruszaj">Przestawiajcie buty</button>';
    $('ruszaj').onclick = graj;
  }

  function rysuj(kamera, lot) {
    var st = stan, szer = BW * 5.4, h = 190;
    var s = '<svg viewBox="' + (kamera - 20) + ' 0 ' + szer + ' ' + h + '" role="img" aria-label="Korytarz z butami i drzwiami">';
    for (var x = -2; x < st.drzwi + st.n + 4; x++) s += '<rect x="' + x * BW + '" y="120" width="' + BW + '" height="70" fill="' + (x % 2 ? '#4a2f1c' : '#553722') + '"/>';
    s += '<rect x="-400" y="0" width="' + (st.drzwi + st.n + 10) * BW + '" height="120" fill="#2b1d2e"/>';
    var dx = st.drzwi * BW;
    s += '<rect x="' + dx + '" y="10" width="' + BW * 1.5 + '" height="112" fill="#1a1020" stroke="#f4cf7a" stroke-width="4"/><rect x="' + (dx - 4) + '" y="118" width="8" height="72" fill="#f4cf7a"/>' +
      '<text x="' + (dx + BW * .75) + '" y="36" fill="#f4cf7a" font-size="20" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700">próg</text>';
    s += '<rect x="-80" y="0" width="60" height="190" fill="#1a1020"/>';
    st.l.forEach(function (n, g) {
      var p = st.poz[g], bx = p * BW + 6, by = 112, wys = 0;
      if (lot && lot.g === g) { bx = lot.x; wys = lot.y; }
      var za = st.meta.indexOf(g) >= 0;
      s += '<g transform="translate(' + bx + ',' + (by - 36 - wys) + ')"' + (za ? ' opacity=".55"' : '') + '>' + butSVG(st.kol[g]) + '</g>' +
        '<text x="' + (bx + 38) + '" y="' + (by - 46 - wys) + '" fill="' + st.kol[g] + '" font-size="15" text-anchor="middle" font-weight="700">' + esc(n.slice(0, 10)) + '</text>';
    });
    scena.innerHTML = s + '</svg>';
  }

  function graj() {
    panel.innerHTML = '<p class="w-tekst">Ostatni but idzie na początek…</p>';
    var kam = 0;
    function krok() {
      var st = stan, g = -1, min = 1e9, max = -1e9;
      for (var k in st.poz) { if (st.meta.indexOf(+k) >= 0) continue; if (st.poz[k] < min) { min = st.poz[k]; g = +k; } }
      for (k in st.poz) max = Math.max(max, st.poz[k]);
      var z = st.poz[g] * BW + 6, d = (max + 1) * BW + 6, t0 = 0, czas = S.ruchMniej ? 120 : Math.max(260, 520 - st.ruchy * 14);
      function lec(ms) {
        if (!t0) t0 = ms; var u = Math.min(1, (ms - t0) / czas), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        var cel_ = Math.max(0, (max + 2) * BW - BW * 4); kam += (cel_ - kam) * .12;
        rysuj(kam, { g: g, x: z + (d - z) * e, y: Math.sin(u * Math.PI) * 46 });
        if (u < 1) { anim = requestAnimationFrame(lec); return; }
        st.poz[g] = max + 1; st.ruchy++; S.szum(.06, .05, 900);
        if (st.poz[g] >= st.drzwi) { st.meta.push(g); return koniec(g); }
        anim = requestAnimationFrame(function (m) { t0 = 0; krok(); });
      }
      anim = requestAnimationFrame(lec);
    }
    krok();
  }

  function koniec(g) {
    var st = stan, n = st.l[g];
    rysuj(Math.max(0, (st.drzwi + 1.5) * BW - BW * 4));
    S.dopisz('buty', n, cel.n + '?', 'Wszyscy');
    S.dzwon(.2, 523);
    var reszta = []; // pozostała kolejność: kto byłby następny
    var poz = Object.keys(st.poz).map(Number).filter(function (k) { return k !== g; }).sort(function (a, b) { return st.poz[a] - st.poz[b]; });
    reszta = poz; // każdy kolejny ruch przenosi najdalszy z tyłu, więc kolejność przekroczenia = od tyłu
    wynik.innerHTML = '<article class="karta buty-wynik"><p class="typ">Pierwszy przez próg</p><h2 style="color:' + st.kol[g] + '">' + esc(n) + '</h2>' +
      '<p class="kr">Według wróżby ta osoba ' + esc(cel.kf) + '.</p>' +
      '<p>Za nią w kolejce: ' + reszta.map(function (k, i) { return (i + 2) + '. ' + esc(st.l[k]); }).join(', ') + '.</p>' +
      '<div class="akcje"><button type="button" class="btn" id="znowu">Jeszcze raz</button><button type="button" class="btn2" id="wyslij">Wyślij znajomym</button></div>' + S.dalej('') + '</article>';
    panel.innerHTML = '';
    $('znowu').onclick = function () { wynik.innerHTML = ''; przygotuj(); };
    $('wyslij').onclick = function () { S.wyslijLink('Wróżba z butami: ' + n + ' ' + cel.kf + '!'); };
    setTimeout(function () { wynik.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'start' }); }, 80);
  }

  rysujCel();
  S.Gracze.zmiana(function () { wynik.innerHTML = ''; przygotuj(); });
  przygotuj();
})();
