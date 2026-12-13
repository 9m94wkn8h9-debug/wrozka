// Wspólne dla wszystkich wróżb: osoby przy stole, wróżby wieczoru, zapis obrazka, drobiazgi.
// Wszystko zostaje w przeglądarce (localStorage), nic nie jest wysyłane na serwer.
(function () {
  'use strict';
  var GKL = 'wrozby.gracze.v1', LKL = 'wrozby.wieczor.v1';
  var KOLORY = ['#f4cf7a', '#ff9f8a', '#86e3d3', '#c9a7ff', '#9fd0ff', '#ffd1e8', '#b7e59a', '#ffb867', '#e2e2ff', '#f7a8c4'];
  var $ = function (id) { return document.getElementById(id); };
  var esc = window.WR.esc;
  var ruchMniej = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function czytaj(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function zapisz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function los(n) { // bezpieczna losowość 0..n-1
    if (window.crypto && crypto.getRandomValues) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
    return Math.floor(Math.random() * n);
  }
  function wybierz(l) { return l[los(l.length)]; }
  function wazone(w) { var s = 0, i; for (i = 0; i < w.length; i++) s += w[i]; var r = los(s); for (i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return i; } return 0; }
  function tasuj(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = los(i + 1), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2400); }
  function dzien() { var d = new Date(); d.setHours(d.getHours() - 8); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); } // wieczór trwa do 8 rano
  function rokWrozby() { var d = new Date(); return d.getMonth() >= 9 ? d.getFullYear() + 1 : d.getFullYear(); }

  // ---------- osoby przy stole ----------
  var G = czytaj(GKL, { lista: [], akt: 0 });
  if (!Array.isArray(G.lista)) G = { lista: [], akt: 0 };
  var sluchacze = [];
  function zapG() { zapisz(GKL, G); sluchacze.forEach(function (f) { f(); }); }
  var Gracze = {
    lista: function () { return G.lista.slice(); },
    aktualny: function () { return G.lista.length ? G.lista[G.akt % G.lista.length] : ''; },
    kolor: function (i) { return KOLORY[i % KOLORY.length]; },
    ustaw: function (i) { G.akt = i; zapG(); },
    nastepny: function () { if (G.lista.length) { G.akt = (G.akt + 1) % G.lista.length; zapG(); } return Gracze.aktualny(); },
    dodaj: function (n) { n = String(n).trim().slice(0, 24); if (!n || G.lista.indexOf(n) >= 0 || G.lista.length >= 10) return false; G.lista.push(n); if (G.lista.length === 1) G.akt = 0; zapG(); return true; },
    usun: function (i) { G.lista.splice(i, 1); if (G.akt >= G.lista.length) G.akt = 0; zapG(); },
    zmiana: function (f) { sluchacze.push(f); }
  };

  // pasek „Kto teraz wróży?”; opcje.wymagaj = minimalna liczba osób (buty)
  function pasek(el, opcje) {
    opcje = opcje || {};
    function rysuj() {
      var l = G.lista, h = '<div class="g-lab">' + (opcje.tytul || (l.length ? 'Teraz wróży:' : 'Wróżycie w kilka osób? Dopiszcie imiona, a wróżby będą się zmieniać po kolei.')) + '</div><div class="g-lista">';
      l.forEach(function (n, i) {
        h += '<span class="g' + (!opcje.wszyscy && i === G.akt % l.length ? ' on' : '') + '" style="--k:' + KOLORY[i % KOLORY.length] + '"><button type="button" data-i="' + i + '">' + esc(n) + '</button><button type="button" class="x" data-x="' + i + '" aria-label="Usuń ' + esc(n) + '">×</button></span>';
      });
      if (l.length < 10) h += '<form class="g-dod"><input maxlength="24" placeholder="' + (l.length ? 'Jeszcze ktoś?' : 'Imię') + '" aria-label="Dopisz imię"><button type="submit">Dodaj</button></form>';
      h += '</div>';
      if (opcje.wymagaj && l.length < opcje.wymagaj) h += '<p class="g-uw">Ta wróżba potrzebuje co najmniej ' + opcje.wymagaj + ' osób. Imiona zostają tylko w tym telefonie.</p>';
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x != null) Gracze.usun(+b.dataset.x);
      else if (b.dataset.i != null && !opcje.wszyscy) Gracze.ustaw(+b.dataset.i);
    });
    el.addEventListener('submit', function (e) {
      e.preventDefault(); var i = el.querySelector('input'); if (Gracze.dodaj(i.value)) { rysuj(); var n = el.querySelector('input'); if (n) n.focus(); } else if (i.value.trim()) toast('To imię już jest na liście');
    });
    Gracze.zmiana(rysuj); rysuj();
  }

  // ---------- wróżby wieczoru ----------
  function dopisz(w, tytul, opis, kto) {
    var l = czytaj(LKL, []); if (!Array.isArray(l)) l = [];
    l.unshift({ d: dzien(), g: kto != null ? kto : Gracze.aktualny(), w: w, t: tytul, o: opis || '' });
    zapisz(LKL, l.slice(0, 80));
  }
  function wieczor() { var d = dzien(); return czytaj(LKL, []).filter(function (x) { return x && x.d === d; }); }
  function wyczyscWieczor() { zapisz(LKL, []); }

  // ---------- obrazek do zapisania lub wysłania ----------
  // rys(ctx, W, H) rysuje środek; wspólne tło, napis i adres
  function obrazek(nazwa, tytul, linie, rys) {
    var W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(W / 2, H * .38, 60, W / 2, H * .38, H * .8); g.addColorStop(0, '#2c2350'); g.addColorStop(1, '#0b0d24');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#f4cf7a55'; x.lineWidth = 3; x.strokeRect(36, 36, W - 72, H - 72);
    if (rys) { x.save(); rys(x, W, H); x.restore(); }
    x.textAlign = 'center'; x.fillStyle = '#ffe7ae';
    x.font = '700 76px "Cormorant Garamond", Georgia, serif'; x.fillText(tytul, W / 2, H - 330, W - 140);
    x.fillStyle = '#e8e4ff'; x.font = '36px "Alegreya Sans", system-ui, sans-serif';
    var y = H - 262;
    linie.forEach(function (t) { zawin(x, t, W - 200).forEach(function (l) { if (y < H - 110) { x.fillText(l, W / 2, y); y += 46; } }); });
    x.fillStyle = '#f4cf7a'; x.font = '500 32px "Alegreya Sans", system-ui, sans-serif'; x.fillText('platform.expert/wrozby', W / 2, H - 70);
    return new Promise(function (ok) { c.toBlob(function (b) { ok(new File([b], nazwa + '.png', { type: 'image/png' })); }, 'image/png'); });
  }
  function zawin(x, t, max) { var s = String(t).split(' '), l = [], b = ''; s.forEach(function (w) { var p = b ? b + ' ' + w : w; if (x.measureText(p).width > max && b) { l.push(b); b = w; } else b = p; }); if (b) l.push(b); return l; }
  function udostepnij(plikP, tekst) {
    return plikP.then(function (f) {
      if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f], text: tekst, url: location.href }).catch(function () {});
      var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); toast('Obrazek zapisany');
    });
  }
  function wyslijLink(tekst) {
    if (navigator.share) return navigator.share({ title: document.title, text: tekst, url: location.href }).catch(function () {});
    if (navigator.clipboard) navigator.clipboard.writeText(tekst + ' ' + location.href).then(function () { toast('Skopiowano link i opis'); });
  }

  // ---------- dźwięk (bez plików, syntezowany) ----------
  var AC = null, dzwiek = czytaj('wrozby.dzwiek.v1', true);
  function audio() { if (!AC) { var A = window.AudioContext || window.webkitAudioContext; if (A) AC = new A(); } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function dzwon(glosnosc, ton) {
    if (!dzwiek) return; var a = audio(); if (!a) return;
    var t = a.currentTime, f0 = ton || 392, g0 = a.createGain(); g0.gain.value = glosnosc || .32; g0.connect(a.destination);
    [[.5, .5, 3.2], [1, 1, 2.6], [1.19, .45, 2], [1.56, .35, 1.6], [2, .3, 1.3], [2.74, .18, .9], [3.76, .1, .6]].forEach(function (p) {
      var o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = f0 * p[0];
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(p[1], t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + p[2]);
      o.connect(g); g.connect(g0); o.start(t); o.stop(t + p[2] + .05);
    });
  }
  function szum(czas, glosnosc, filtr) { // syk wosku, trzask ognia
    if (!dzwiek) return; var a = audio(); if (!a) return;
    var n = Math.floor(a.sampleRate * czas), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.4);
    var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); f.type = 'bandpass'; f.frequency.value = filtr || 3000; f.Q.value = .7;
    g.gain.value = glosnosc || .08; s.buffer = b; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
  }
  function przelacznikDzwieku(el) {
    function r() { el.textContent = dzwiek ? 'Dźwięk: włączony' : 'Dźwięk: wyłączony'; el.setAttribute('aria-pressed', dzwiek ? 'true' : 'false'); }
    el.addEventListener('click', function () { dzwiek = !dzwiek; zapisz('wrozby.dzwiek.v1', dzwiek); r(); if (dzwiek) dzwon(.18, 660); }); r();
  }

  // linki „co dalej” po każdej wróżbie
  function dalej(bez) {
    var L = [
      ['rok', '../wrozka/#rok', 'Rok przed tobą: 12 kart tarota', 'Po jednej karcie na każdy miesiąc. Pełny odczyt we Wróżce.', true],
      ['horoskop', '../horoskop/', 'Horoskop na ' + rokWrozby(), 'Twój znak miesiąc po miesiącu, za darmo.'],
      ['wosk', 'lanie-wosku.html', 'Lanie wosku', 'Wylej wosk i odczytaj cień na ścianie.'],
      ['los', 'noworoczny-los.html', 'Noworoczny los', 'Wylosuj kartkę z wróżbą na cały rok.'],
      ['winogrona', '12-winogron.html', '12 winogron', 'Hiszpański zwyczaj na północ: wróżba na każdy miesiąc.']
    ].filter(function (x) { return x[0] !== bez; }).slice(0, 3);
    return '<div class="dalej">' + L.map(function (x, i) { return '<a class="' + (i === 0 ? 'glowny' : 'drugi') + '" href="' + x[1] + '"><span><b>' + esc(x[2]) + '</b><span>' + esc(x[3]) + '</span></span><svg class="str" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></a>'; }).join('') + '</div>';
  }

  window.WS = { $: $, esc: esc, los: los, wybierz: wybierz, wazone: wazone, tasuj: tasuj, toast: toast, czytaj: czytaj, zapisz: zapisz, rokWrozby: rokWrozby, ruchMniej: ruchMniej,
    Gracze: Gracze, pasek: pasek, dopisz: dopisz, wieczor: wieczor, wyczyscWieczor: wyczyscWieczor, obrazek: obrazek, udostepnij: udostepnij, wyslijLink: wyslijLink,
    dzwon: dzwon, szum: szum, audio: audio, przelacznikDzwieku: przelacznikDzwieku, dalej: dalej, zawin: zawin };
})();
