// Spalone życzenie: kartka z życzeniem spala się na ekranie. Tekst nie jest nigdzie zapisywany ani wysyłany.
(function () {
  'use strict';
  var W = window.WR, S = window.WS, $ = S.$, esc = S.esc;
  var pole = $('zycz'), spal = $('spal'), cv = $('kartka'), cx = cv.getContext('2d'), panel = $('panel'), wynik = $('wynik');
  var KW = 560, KH = 360; // rozmiar kartki w pikselach obrazu
  var pal = false;

  function kartka(tekst) { // papier z napisem
    var c = document.createElement('canvas'); c.width = KW; c.height = KH; var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, KW, KH); g.addColorStop(0, '#fbf3df'); g.addColorStop(1, '#efe0bd'); x.fillStyle = g; x.fillRect(0, 0, KW, KH);
    x.strokeStyle = '#c9b38a55'; x.lineWidth = 1; for (var y = 96; y < KH - 20; y += 38) { x.beginPath(); x.moveTo(30, y); x.lineTo(KW - 30, y); x.stroke(); }
    x.fillStyle = '#7a5a2c'; x.font = '600 22px "Cormorant Garamond", Georgia, serif'; x.fillText('Życzenie na ' + S.rokWrozby(), 30, 48);
    x.fillStyle = '#2a2140'; x.font = 'italic 600 30px "Cormorant Garamond", Georgia, serif';
    var l = S.zawin(x, tekst || '…', KW - 60).slice(0, 6); l.forEach(function (t, i) { x.fillText(t, 30, 88 + i * 38); });
    return x.getImageData(0, 0, KW, KH);
  }
  function mapaOgnia() { // czas zapłonu każdego piksela: odległość od miejsca zapalenia + szum
    var m = new Float32Array(KW * KH), sx = KW * (.3 + Math.random() * .4), sy = KH + 10, s = [];
    for (var i = 0; i < 6; i++) s.push([Math.random() * .03 + .01, Math.random() * .03 + .01, Math.random() * 7, 24 + Math.random() * 30]);
    var mx = 0;
    for (var y = 0; y < KH; y++) for (var x = 0; x < KW; x++) {
      var d = Math.hypot(x - sx, (y - sy) * 1.25), n = 0;
      for (var k = 0; k < s.length; k++) n += Math.sin(x * s[k][0] + y * s[k][1] + s[k][2]) * s[k][3] / s.length;
      var v = d + n * 1.6; m[y * KW + x] = v; if (v > mx) mx = v;
    }
    for (i = 0; i < m.length; i++) m[i] /= mx;
    return m;
  }
  function rysujPusta(tekst) { cv.width = KW; cv.height = KH; cx.putImageData(kartka(tekst), 0, 0); }

  pole.addEventListener('input', function () { if (!pal) rysujPusta(pole.value.trim()); spal.disabled = !pole.value.trim(); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); if (pole.value.trim() && !pal) pal = true, spalTo(pole.value.trim()); });

  function spalTo(tekst) {
    var temat = W.ZYCZ_TEMATY.filter(function (t) { var l = tekst.toLowerCase(); return t.s.some(function (s) { return l.indexOf(s) >= 0; }); })[0];
    pole.value = ''; pole.disabled = true; spal.disabled = true; // tekst znika z pola od razu
    var baza = kartka(tekst), mapa = mapaOgnia(), out = cx.createImageData(KW, KH), iskry = [], t0 = 0, CZAS = S.ruchMniej ? 1200 : 4200;
    tekst = null;
    S.szum(3.8, .06, 700); S.audio();
    function klatka(ms) {
      if (!t0) t0 = ms; var t = (ms - t0) / CZAS * 1.18, d = baza.data, o = out.data;
      for (var i = 0, n = KW * KH; i < n; i++) {
        var b = t - mapa[i], j = i * 4;
        if (b < 0) { o[j] = d[j]; o[j + 1] = d[j + 1]; o[j + 2] = d[j + 2]; o[j + 3] = 255; continue; }
        if (b > .16) { o[j + 3] = 0; continue; }
        if (b < .025) { var k = b / .025; o[j] = 255; o[j + 1] = 150 + 90 * (1 - k); o[j + 2] = 60 * (1 - k); o[j + 3] = 255; } // żarzący się brzeg
        else { var a = 1 - (b - .025) / .135; o[j] = 40 * a; o[j + 1] = 30 * a; o[j + 2] = 26 * a; o[j + 3] = 255 * a; } // zwęglony papier
        if (b < .02 && Math.random() < .0009) iskry.push({ x: i % KW, y: i / KW | 0, vx: (Math.random() - .5) * 40, vy: -40 - Math.random() * 90, t: 0, p: Math.random() < .35 });
      }
      cx.putImageData(out, 0, 0);
      iskry.forEach(function (s) { s.t += .016; s.x += s.vx * .016; s.y += s.vy * .016; s.vy -= 10 * .016; });
      iskry = iskry.filter(function (s) { return s.t < 1.6 && s.y > -10; });
      iskry.forEach(function (s) { var a = 1 - s.t / 1.6; cx.fillStyle = s.p ? 'rgba(160,150,150,' + a * .7 + ')' : 'rgba(255,' + (170 + 60 * a | 0) + ',80,' + a + ')'; cx.fillRect(s.x, s.y, s.p ? 3 : 2, s.p ? 3 : 2); });
      if (t < 1.18 || iskry.length) requestAnimationFrame(klatka); else koniec(temat);
    }
    requestAnimationFrame(klatka);
    panel.innerHTML = '<p class="w-tekst">Kartka płonie. Pomyśl o życzeniu jeszcze raz, w czasie teraźniejszym, jakby już się spełniało.</p>';
  }
  function koniec(temat) {
    pal = false; pole.disabled = false;
    cx.clearRect(0, 0, KW, KH);
    S.dopisz('zyczenie', 'Życzenie spalone', temat ? 'temat: ' + temat.id : '');
    panel.innerHTML = '';
    wynik.innerHTML = '<article class="karta zycz-wynik"><p class="typ">Życzenie poszło z dymem</p><h2>Teraz jego kolej, żeby cię znaleźć</h2>' +
      '<p class="zn">Twoje życzenie nie zostało nigdzie zapisane ani wysłane. Zostało tylko u ciebie, tak jak powinno.</p>' +
      '<div class="rada"><b>Pierwszy krok:</b> ' + esc(temat ? temat.krok : W.ZYCZ_OGOLNY) + '</div>' +
      '<div class="akcje"><button type="button" class="btn" id="znowu">Spal kolejne życzenie</button><button type="button" class="btn2" id="wyslij">Zaproś znajomych</button></div>' + S.dalej('') + '</article>';
    $('znowu').onclick = function () { wynik.innerHTML = ''; rysujPusta(''); pole.focus(); };
    $('wyslij').onclick = function () { S.wyslijLink('Moje noworoczne życzenie poszło z dymem. Spal swoje, zanim wybije północ:'); };
    setTimeout(function () { wynik.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'start' }); }, 60);
  }
  spal.disabled = true;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!pal) rysujPusta(pole.value.trim()); });
  rysujPusta('');
})();
