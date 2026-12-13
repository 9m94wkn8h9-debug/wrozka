// Zgodność w parze: obsługa strony. Wynik liczy się na żywo, stan jest w adresie (#a=…&b=…), więc link = wynik.
// Nic nie wychodzi na serwer: część po # nie jest wysyłana przez przeglądarkę.
(function () {
  var ZG = window.ZG, Z = ZG.Z, ZN = Z.znaki;
  var $ = function (s) { return document.getElementById(s); };
  var KLUCZ = 'zgodnosc.ja.v1';
  var pola = { a: { n: $('aN'), d: $('aD'), h: $('aH'), z: $('aZ') }, b: { n: $('bN'), d: $('bD'), h: $('bH'), z: $('bZ') } };
  var wynikEl = $('wynik'), ostatni = '', udost = false;
  var MIES = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

  // przyciski znaków
  ['a', 'b'].forEach(function (k) {
    pola[k].z.innerHTML = ZN.map(function (z) { return '<button type="button" data-z="' + z.i + '" title="' + z.n + '" aria-label="' + z.n + '" aria-pressed="false">' + z.g + '</button>'; }).join('');
    pola[k].z.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      pola[k].d.value = ZN[+b.dataset.z].n; zmiana(k, true);
    });
    pola[k].d.addEventListener('input', function () { zmiana(k); });
    pola[k].n.addEventListener('input', function () { zmiana(k); });
    pola[k].d.addEventListener('blur', function () { podp(k, true); });
  });
  pola.a.d.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); (pola.b.d.value ? pola.b.d : pola.b.d).focus(); } });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); licz(true); });
  pola.b.d.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); licz(true); pola.b.d.blur(); } });
  $('zamien').addEventListener('click', function () {
    var n = pola.a.n.value, d = pola.a.d.value;
    pola.a.n.value = pola.b.n.value; pola.a.d.value = pola.b.d.value; pola.b.n.value = n; pola.b.d.value = d;
    zmiana('a'); zmiana('b');
  });
  $('przyk').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-p]'); if (!b) return;
    var p = b.dataset.p.split(',');
    pola.a.d.value = ZN[ZG.znakZNazwy(p[0])].n; pola.b.d.value = ZN[ZG.znakZNazwy(p[1])].n;
    zmiana('a'); zmiana('b'); licz(true);
  });

  var t = null;
  function zmiana(k, teraz) {
    podp(k, false);
    if (k === 'a' && !udost) zapiszJa();
    clearTimeout(t); t = setTimeout(function () { licz(false); }, teraz ? 0 : 120);
  }
  function podp(k, blur) {
    var v = pola[k].d.value.trim(), r = ZG.rozpoznaj(v), h = pola[k].h, zi = -1;
    if (!r) { h.className = 'hint'; h.textContent = ''; }
    else if (r.bl) { if (blur || v.length >= 6) { h.className = 'hint zle'; h.textContent = r.bl; } else { h.className = 'hint'; h.textContent = ''; } }
    else {
      var o = ZG.osoba('', v, ''); zi = o.znak;
      h.className = 'hint ok';
      h.innerHTML = '<span class="g">' + ZN[o.znak].g + '</span>' + ZN[o.znak].n +
        (r.znak != null ? ' <span class="mut">· możesz też wpisać datę</span>' : ' · ' + r.d + ' ' + MIES[r.m - 1] + (r.y ? ' ' + r.y : ' <span class="mut">· dopisz rok, by policzyć więcej</span>'));
    }
    [].forEach.call(pola[k].z.children, function (b) { b.setAttribute('aria-pressed', +b.dataset.z === zi ? 'true' : 'false'); });
  }
  function osoba(k) { return ZG.osoba(pola[k].n.value, pola[k].d.value, k === 'a' ? 'Ty' : 'Druga osoba'); }

  function licz(przewin) {
    var a = osoba('a'), b = osoba('b');
    zapiszAdres();
    if (!a || !b) {
      ostatni = '';
      wynikEl.innerHTML = (a || b) ? zapowiedz(a || b, !a) : '';
      return;
    }
    var w = ZG.wynik(a, b);
    var klucz = JSON.stringify([a.nazwa, b.nazwa, a.znak, b.znak, a.d, a.m, a.y, b.d, b.m, b.y]);
    if (klucz !== ostatni) {
      ostatni = klucz;
      wynikEl.innerHTML = ZG.html(w, { akcje: akcje(w) }) + cta(w);
      wynikEl.dataset.ogol = w.ogol;
      window.__w = w;
    }
    if (przewin) wynikEl.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  function zapowiedz(o, toB) {
    var z = ZN[o.znak], r = ZG.ranking(o.znak);
    return '<section class="zapow"><h2>' + z.g + ' ' + z.n + ' w miłości</h2><p>' + ZG.esc(z.mi) + '</p>' +
      '<p class="mut small">Najlepiej pasujące znaki. Kliknij, żeby zobaczyć wynik pary, albo wpisz dane ' + (toB ? 'swoje' : 'drugiej osoby') + ' wyżej.</p>' +
      '<div class="mini-ranking">' + r.slice(0, 6).map(function (x) {
        return '<button type="button" data-zz="' + x.z.i + '"><span class="g">' + x.z.g + '</span>' + x.z.n + '<em>' + x.p.sc[0] + '%</em></button>';
      }).join('') + '</div></section>';
  }
  wynikEl.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-zz]');
    if (b) { var k = osoba('a') ? 'b' : 'a'; pola[k].d.value = ZN[+b.dataset.zz].n; zmiana(k, true); setTimeout(function () { licz(true); }, 10); return; }
    var x = e.target.closest('[data-akcja]'); if (!x) return;
    var a = x.dataset.akcja;
    if (a === 'wyslij') wyslij();
    else if (a === 'kopiuj') kopiuj(location.href, 'Link skopiowany. Wklej go w wiadomości.');
    else if (a === 'obraz') obrazek();
    else if (a === 'wrozka') doWrozki(e);
  });

  var IK = {
    wyslij: '<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-6z M11 14l9-10"/></svg>',
    kopiuj: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    obraz: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="M20 15l-5-5-9 9"/></svg>'
  };
  function akcje() {
    return '<div class="akcje"><button type="button" class="glowny" data-akcja="wyslij">' + IK.wyslij + 'Wyślij wynik</button>' +
      '<button type="button" data-akcja="kopiuj">' + IK.kopiuj + 'Kopiuj link</button>' +
      '<button type="button" data-akcja="obraz">' + IK.obraz + 'Zapisz obrazek</button></div>';
  }
  function cta(w) {
    var pelne = w.a.y && w.b.y;
    return '<section class="cta"><h3>Chcesz wiedzieć więcej o was?</h3>' +
      '<p>We Wróżce zrobisz pełną synastrię: wszystkie planety, Ascendent i dokładne aspekty z godziną i miejscem urodzenia. Możesz też zapytać tarota o wasz związek.</p>' +
      '<a class="btn" href="../wrozka/#zgodnosc" data-akcja="wrozka">' + (pelne ? 'Pełna synastria z waszymi datami' : 'Pełna synastria we Wróżce') + '</a>' +
      '<a class="btn2" href="../wrozka/#milosc">Rozkład tarota na miłość</a>' +
      '<a class="btn2" href="../horoskop/2027/' + ZN[w.a.znak].s + '.html">Horoskop 2027: ' + ZN[w.a.znak].n + '</a>' +
      (w.a.znak !== w.b.znak ? '<a class="btn2" href="../horoskop/2027/' + ZN[w.b.znak].s + '.html">Horoskop 2027: ' + ZN[w.b.znak].n + '</a>' : '') + '</section>';
  }
  function iso(o) { return o.y ? o.y + '-' + ('0' + o.m).slice(-2) + '-' + ('0' + o.d).slice(-2) : ''; }
  function doWrozki(e) {
    var w = window.__w; if (!w) return;
    var q = [];
    [['a', w.a], ['b', w.b]].forEach(function (x) {
      var o = x[1]; if (!o.y) return;
      q.push(x[0] + '=' + encodeURIComponent(iso(o)) + (o.imie ? ',' + encodeURIComponent(o.imie.n) : ''));
    });
    if (q.length) { e.preventDefault(); location.href = '../wrozka/#zgodnosc?' + q.join('&'); }
  }

  // ---------- adres = stan ----------
  function wpis(k) {
    var d = pola[k].d.value.trim(), n = pola[k].n.value.trim();
    if (!d) return '';
    var r = ZG.rozpoznaj(d);
    if (r && !r.bl) d = r.znak != null ? ZN[r.znak].s : (r.y ? r.y + '-' + ('0' + r.m).slice(-2) + '-' + ('0' + r.d).slice(-2) : r.d + '.' + r.m);
    return encodeURIComponent(n) + '~' + encodeURIComponent(d);
  }
  function zapiszAdres() {
    var a = wpis('a'), b = wpis('b'), h = (a ? 'a=' + a : '') + (a && b ? '&' : '') + (b ? 'b=' + b : '');
    try { history.replaceState(null, '', location.pathname + location.search + (h ? '#' + h : '')); } catch (e) { }
  }
  function czytajAdres() {
    var h = location.hash.slice(1); if (!h) return false;
    var ok = false;
    h.split('&').forEach(function (p) {
      var m = p.match(/^([ab])=(.*)$/); if (!m) return;
      var x = m[2].split('~'), n = x.length > 1 ? x[0] : '', d = x.length > 1 ? x[1] : x[0];
      try { n = decodeURIComponent(n); d = decodeURIComponent(d); } catch (e) { return; }
      var r = ZG.rozpoznaj(d);
      if (r && !r.bl && r.znak != null) d = ZN[r.znak].n;
      else if (r && !r.bl) d = r.d + '.' + ('0' + r.m).slice(-2) + (r.y ? '.' + r.y : '');
      pola[m[1]].n.value = n.slice(0, 30); pola[m[1]].d.value = d.slice(0, 24); ok = true;
    });
    return ok;
  }
  function zapiszJa() { try { localStorage.setItem(KLUCZ, JSON.stringify({ n: pola.a.n.value, d: pola.a.d.value })); } catch (e) { } }
  function czytajJa() { try { var j = JSON.parse(localStorage.getItem(KLUCZ) || 'null'); if (j) { pola.a.n.value = j.n || ''; pola.a.d.value = j.d || ''; } } catch (e) { } }

  // ---------- wysyłanie ----------
  function tekstWyniku() {
    var w = window.__w; if (!w) return '';
    return w.a.nazwa + ' (' + ZN[w.a.znak].n + ') i ' + w.b.nazwa + ' (' + ZN[w.b.znak].n + '): ' + w.ogol + '% zgodności. ' + w.p.kr;
  }
  function wyslij() {
    var url = location.href, txt = tekstWyniku();
    if (navigator.share) navigator.share({ title: 'Zgodność w parze', text: txt, url: url }).catch(function () { });
    else kopiuj(txt + ' ' + url, 'Skopiowano wynik z linkiem. Wklej go w wiadomości.');
  }
  function kopiuj(t, msg) {
    var ok = function () { toast(msg); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, function () { stary(t); ok(); });
    else { stary(t); ok(); }
  }
  function stary(t) { var x = document.createElement('textarea'); x.value = t; x.style.position = 'fixed'; x.style.opacity = '0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) { } x.remove(); }
  function toast(m) { var d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = m; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }

  // obrazek 1080×1350 do relacji
  function obrazek() {
    var w = window.__w; if (!w) return;
    var c = document.createElement('canvas'), W = 1080, H = 1350; c.width = W; c.height = H;
    var g = c.getContext('2d');
    var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3b1a45'); bg.addColorStop(1, '#170d22'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var rg = g.createRadialGradient(W / 2, 300, 10, W / 2, 300, 620); rg.addColorStop(0, 'rgba(255,159,180,.28)'); rg.addColorStop(1, 'rgba(255,159,180,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H);
    g.textAlign = 'center';
    var serif = '"Cormorant Garamond", Georgia, serif', sans = '"Alegreya Sans", system-ui, sans-serif', sym = '"Segoe UI Symbol","Noto Sans Symbols 2","Apple Symbols",sans-serif';
    g.fillStyle = '#ff9fb4'; g.font = '700 34px ' + sans; g.fillText('ZGODNOŚĆ W PARZE', W / 2, 110);
    // osoby
    [[w.a, W * 0.27], [w.b, W * 0.73]].forEach(function (x) {
      g.fillStyle = '#ffe7ae'; g.font = '110px ' + sym; g.fillText(ZN[x[0].znak].g, x[1], 270);
      g.fillStyle = '#ffffff'; g.font = '700 60px ' + serif; g.fillText(skroc(g, x[0].nazwa, 380), x[1], 360);
      g.fillStyle = '#cdb8da'; g.font = '34px ' + sans; g.fillText(ZN[x[0].znak].n, x[1], 410);
    });
    g.fillStyle = '#ff9fb4'; g.font = '80px ' + sym; g.fillText('♥', W / 2, 300);
    // pierścień
    var cx = W / 2, cy = 640, r = 170;
    g.lineWidth = 26; g.strokeStyle = '#3a2348'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
    var lg = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r); lg.addColorStop(0, '#ffb3c1'); lg.addColorStop(1, '#f4cf7a');
    g.strokeStyle = lg; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * w.ogol / 100); g.stroke();
    g.fillStyle = '#fff'; g.font = '700 130px ' + serif; g.fillText(w.ogol + '%', cx, cy + 40);
    g.fillStyle = '#ff9fb4'; g.font = '700 32px ' + sans; g.fillText(ZG.etykieta(w.ogol).toUpperCase(), cx, cy + r + 80);
    g.fillStyle = '#ffe7ae'; g.font = '700 50px ' + serif; zawin(g, w.p.kr, cx, cy + r + 150, 900, 58);
    // paski
    var y0 = 1090; g.textAlign = 'left';
    w.bars.forEach(function (b, i) {
      var y = y0 + i * 46; g.fillStyle = '#cdb8da'; g.font = '30px ' + sans; g.fillText(b[0], 150, y + 10);
      g.fillStyle = '#3a2348'; pr(g, 390, y - 8, 460, 18, 9); g.fill();
      var bl = g.createLinearGradient(390, 0, 850, 0); bl.addColorStop(0, '#ff9fb4'); bl.addColorStop(1, '#f4cf7a'); g.fillStyle = bl; pr(g, 390, y - 8, Math.max(18, 460 * b[1] / 100), 18, 9); g.fill();
      g.fillStyle = '#ffe7ae'; g.textAlign = 'right'; g.font = '700 30px ' + sans; g.fillText(b[1] + '%', 930, y + 10); g.textAlign = 'left';
    });
    g.textAlign = 'center'; g.fillStyle = '#cdb8da'; g.font = '30px ' + sans; g.fillText('Sprawdź swoją parę: platform.expert/zgodnosc', W / 2, H - 36);
    c.toBlob(function (bl) {
      var nazwa = 'zgodnosc-' + ZN[w.a.znak].s + '-' + ZN[w.b.znak].s + '.png';
      var plik = window.File ? new File([bl], nazwa, { type: 'image/png' }) : null;
      if (plik && navigator.canShare && navigator.canShare({ files: [plik] })) { navigator.share({ files: [plik], title: 'Zgodność w parze' }).catch(function () { pobierz(bl, nazwa); }); }
      else pobierz(bl, nazwa);
    }, 'image/png');
  }
  function pobierz(bl, nazwa) { var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = nazwa; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('Obrazek zapisany'); }
  function pr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function skroc(g, t, max) { if (g.measureText(t).width <= max) return t; while (t.length > 1 && g.measureText(t + '…').width > max) t = t.slice(0, -1); return t + '…'; }
  function zawin(g, t, x, y, max, lh) {
    var sl = t.split(' '), l = '', ln = [];
    sl.forEach(function (s) { var p = l ? l + ' ' + s : s; if (g.measureText(p).width > max && l) { ln.push(l); l = s; } else l = p; });
    ln.push(l); ln.slice(0, 3).forEach(function (s, i) { g.fillText(s, x, y + i * lh); });
  }

  // ---------- start ----------
  var wpisz = /(^|&)wpisz(&|$)/.test(location.hash.slice(1));
  if (czytajAdres()) {
    udost = !wpisz && !!(osoba('a') && osoba('b'));
    if (udost) { var bn = $('ban'); bn.textContent = 'Ktoś wysłał ci ten wynik. Zmień daty albo znaki, żeby sprawdzić inną parę.'; bn.classList.remove('hidden'); }
  } else czytajJa();
  podp('a'); podp('b'); licz(false);
  if (wpisz) { var f = !pola.a.d.value ? pola.a.d : !pola.b.d.value ? pola.b.d : pola.a.d; f.focus(); f.select(); }
  else if (udost) setTimeout(function () { licz(true); }, 300);
  else if (!pola.a.d.value) pola.a.d.focus({ preventScroll: true });
  else if (!pola.b.d.value) pola.b.d.focus({ preventScroll: true });
})();
