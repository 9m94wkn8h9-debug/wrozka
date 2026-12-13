// Strona „Wróżba tak czy nie”: pole pytania z podpowiedziami, wahadło na płótnie, odpowiedź i historia (localStorage).
(function () {
  'use strict';
  var T = window.TN, $ = function (id) { return document.getElementById(id); };
  var q = $('q'), form = $('form'), podp = $('podp'), wynik = $('wynik'), scena = $('scena');
  var slowo = $('slowo'), ruchTxt = $('ruch'), temat = $('temat'), dodaj = $('dodaj');
  var HKL = 'taknie.historia.v1', SKL = 'taknie.sol.v1';
  var ruchMniej = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function dzis() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function sol() {
    try { var s = localStorage.getItem(SKL); if (!s) { s = Math.random().toString(36).slice(2, 10); localStorage.setItem(SKL, s); } return s; } catch (e) { return ''; }
  }
  function hist() { try { return JSON.parse(localStorage.getItem(HKL)) || []; } catch (e) { return []; } }
  function zapiszHist(h) { try { localStorage.setItem(HKL, JSON.stringify(h.slice(0, 40))); } catch (e) {} }
  function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }
  var esc = T.esc;

  // ---------- wahadło ----------
  var cv = $('wahadlo'), cx = cv.getContext('2d'), W = 640, H = 440;
  var PX = 320, PY = 12, BX = 320, BY = 350, RX = 250, RY = 72;
  var KOL = { tak: '#f4cf7a', rtak: '#f4cf7a', moze: '#86e3d3', rnie: '#ffb3a7', nie: '#ffb3a7', idle: '#aeb2dc' };
  var CEL = {
    idle: { ax: .16, az: .1, ph: 1.3, w: 2.1 },
    tak: { ax: .03, az: .92, ph: 0, w: 3.9 }, rtak: { ax: .13, az: .56, ph: .55, w: 3.6 },
    moze: { ax: .64, az: .64, ph: Math.PI / 2, w: 3.3 },
    rnie: { ax: .56, az: .13, ph: .55, w: 3.6 }, nie: { ax: .92, az: .03, ph: 0, w: 3.9 }
  };
  var st = { ax: .16, az: .1, ph: 1.3, w: 2.1 }, cel = CEL.idle, faza = 0, stan = 'idle', t0 = 0, poziom = null;
  var slad = [], swiatlo = 0, petla = null, ostatni = 0, widoczne = true, koniecCb = null;

  function rozmiar() {
    var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    cx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    if (ruchMniej || !petla) rysuj();
  }
  function poz(f) { // pozycja cienia kulki na tablicy, -1..1
    return { x: st.ax * Math.sin(f), z: st.az * Math.sin(f + st.ph) };
  }
  function naEkran(p) { return { sx: BX + p.x * RX * .86, sy: BY + p.z * RY * .86 }; }

  function tablica() {
    var g = cx.createRadialGradient(BX, BY - 10, 10, BX, BY, RX);
    g.addColorStop(0, '#2a3070'); g.addColorStop(1, '#151a3e');
    cx.save();
    cx.beginPath(); cx.ellipse(BX, BY + 10, RX + 6, RY + 8, 0, 0, Math.PI * 2); cx.fillStyle = '#0006'; cx.fill();
    cx.beginPath(); cx.ellipse(BX, BY, RX, RY, 0, 0, Math.PI * 2); cx.fillStyle = g; cx.fill();
    cx.lineWidth = 1.5; cx.strokeStyle = '#f4cf7a66'; cx.stroke();
    cx.beginPath(); cx.ellipse(BX, BY, RX - 12, RY - 4, 0, 0, Math.PI * 2); cx.strokeStyle = '#f4cf7a22'; cx.lineWidth = 1; cx.stroke();
    // krąg „może”
    var mo = poziom === 'moze' ? swiatlo : 0;
    cx.beginPath(); cx.ellipse(BX, BY, RX * .55, RY * .55, 0, 0, Math.PI * 2);
    cx.setLineDash([3, 6]); cx.strokeStyle = 'rgba(134,227,211,' + (.35 + .5 * mo) + ')'; cx.lineWidth = 1.2 + mo; cx.stroke(); cx.setLineDash([]);
    // osie
    var ot = (poziom === 'tak' || poziom === 'rtak') ? swiatlo : 0, on = (poziom === 'nie' || poziom === 'rnie') ? swiatlo : 0;
    cx.lineWidth = 1.2 + ot * 1.5; cx.strokeStyle = 'rgba(244,207,122,' + (.28 + .6 * ot) + ')';
    cx.beginPath(); cx.moveTo(BX, BY - RY + 6); cx.lineTo(BX, BY + RY - 6); cx.stroke();
    cx.lineWidth = 1.2 + on * 1.5; cx.strokeStyle = 'rgba(255,179,167,' + (.28 + .6 * on) + ')';
    cx.beginPath(); cx.moveTo(BX - RX + 10, BY); cx.lineTo(BX + RX - 10, BY); cx.stroke();
    // napisy
    cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.font = '700 15px "Alegreya Sans",system-ui,sans-serif';
    function napis(t, x, y, kol, a) { cx.fillStyle = 'rgba(' + kol + ',' + a + ')'; cx.fillText(t, x, y); }
    napis('TAK', BX, BY - RY - 14, '244,207,122', .6 + .4 * ot);
    napis('TAK', BX, BY + RY + 16, '244,207,122', .6 + .4 * ot);
    napis('NIE', BX - RX + 32, BY - 14, '255,179,167', .6 + .4 * on);
    napis('NIE', BX + RX - 32, BY - 14, '255,179,167', .6 + .4 * on);
    cx.font = '500 12px "Alegreya Sans",system-ui,sans-serif';
    napis('MOŻE', BX + RX * .55 * .7 + 26, BY - RY * .55 * .7 - 8, '134,227,211', .55 + .45 * mo);
    cx.restore();
  }

  function rysuj(caleKolo) {
    cx.clearRect(0, 0, W, H);
    tablica();
    var kol = KOL[poziom && stan !== 'szuka' ? poziom : 'idle'];
    // ślad cienia na tablicy
    var pkt = slad;
    if (caleKolo) { pkt = []; for (var i = 0; i <= 64; i++) pkt.push(naEkran(poz(i / 64 * Math.PI * 2))); }
    if (pkt.length > 1) {
      cx.save(); cx.lineCap = 'round'; cx.lineJoin = 'round';
      for (var j = 1; j < pkt.length; j++) {
        var a = caleKolo ? .8 : j / pkt.length;
        cx.strokeStyle = kol; cx.globalAlpha = a * .45; cx.lineWidth = 2 + 5 * a;
        cx.beginPath(); cx.moveTo(pkt[j - 1].sx, pkt[j - 1].sy); cx.lineTo(pkt[j].sx, pkt[j].sy); cx.stroke();
      }
      cx.restore();
    }
    var p = poz(faza), e = naEkran(p);
    // cień
    cx.save(); cx.fillStyle = '#0008'; cx.beginPath(); cx.ellipse(e.sx, e.sy, 13, 5, 0, 0, Math.PI * 2); cx.fill();
    cx.globalAlpha = .5; cx.fillStyle = kol; cx.beginPath(); cx.ellipse(e.sx, e.sy, 4, 2, 0, 0, Math.PI * 2); cx.fill(); cx.restore();
    // nić i kulka
    var kx = e.sx, ky = e.sy - 118 + p.z * 14, r = 14 + p.z * 2.2;
    var ng = cx.createLinearGradient(PX, PY, kx, ky); ng.addColorStop(0, '#f4cf7a55'); ng.addColorStop(1, '#ffe7aecc');
    cx.strokeStyle = ng; cx.lineWidth = 1.3; cx.beginPath(); cx.moveTo(PX, PY); cx.lineTo(kx, ky - r); cx.stroke();
    cx.fillStyle = '#f4cf7a'; cx.beginPath(); cx.arc(PX, PY, 3.5, 0, Math.PI * 2); cx.fill();
    // kryształ: kula z grotem w dół
    cx.save();
    cx.shadowColor = kol; cx.shadowBlur = 18 + 14 * swiatlo;
    var kg = cx.createRadialGradient(kx - r * .35, ky - r * .4, 1, kx, ky, r * 1.2);
    kg.addColorStop(0, '#fffaf0'); kg.addColorStop(.35, '#ffe7ae'); kg.addColorStop(1, '#b8862f');
    cx.fillStyle = kg;
    cx.beginPath(); cx.moveTo(kx - r, ky); cx.arc(kx, ky, r, Math.PI, 0); cx.lineTo(kx, ky + r * 1.9); cx.closePath(); cx.fill();
    cx.restore();
    cx.fillStyle = '#fff'; cx.globalAlpha = .7; cx.beginPath(); cx.ellipse(kx - r * .35, ky - r * .35, r * .22, r * .14, -.6, 0, Math.PI * 2); cx.fill(); cx.globalAlpha = 1;
  }

  function krok(t) {
    petla = null;
    if (!widoczne) return;
    var dt = ostatni ? Math.min((t - ostatni) / 1000, .05) : .016; ostatni = t;
    var el = (t - t0) / 1000;
    if (stan === 'szuka') {
      if (el > .75) { stan = 'uklada'; cel = CEL[poziom]; }
      else if (Math.floor(el / .25) !== Math.floor((el - dt) / .25)) cel = { ax: .1 + Math.random() * .35, az: .1 + Math.random() * .35, ph: Math.random() * 3, w: 4.6 };
    }
    if (stan === 'uklada' && el > 1.75) { stan = 'odp'; if (koniecCb) { var c = koniecCb; koniecCb = null; c(); } }
    if (stan === 'odp') {
      swiatlo = Math.min(1, swiatlo + dt * 2);
      if (el > 14) { var c2 = CEL[poziom]; cel = { ax: c2.ax * .45, az: c2.az * .45, ph: c2.ph, w: c2.w * .8 }; }
    }
    var k = 1 - Math.exp(-dt * (stan === 'szuka' ? 6 : 2.6));
    st.ax += (cel.ax - st.ax) * k; st.az += (cel.az - st.az) * k; st.ph += (cel.ph - st.ph) * k; st.w += (cel.w - st.w) * k;
    faza += dt * st.w;
    slad.push(naEkran(poz(faza))); if (slad.length > 46) slad.shift();
    rysuj();
    petla = requestAnimationFrame(krok);
  }
  function startPetli() { if (!petla && !ruchMniej && widoczne) { ostatni = 0; petla = requestAnimationFrame(krok); } }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { widoczne = e[0].isIntersecting; if (widoczne) startPetli(); }).observe(cv);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) startPetli(); });
  window.addEventListener('resize', rozmiar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (ruchMniej) rysuj(); });

  function wahaj(p, gotowe) {
    poziom = p; swiatlo = 0; slad = [];
    if (ruchMniej) { var c = CEL[p]; st = { ax: c.ax, az: c.az, ph: c.ph, w: c.w }; stan = 'odp'; swiatlo = 1; rysuj(true); gotowe(); return; }
    stan = 'szuka'; t0 = performance.now(); koniecCb = gotowe; startPetli();
  }

  // ---------- pole pytania i podpowiedzi ----------
  var TERMINY = ['w tym tygodniu', 'w tym miesiącu', 'w ciągu trzech miesięcy', 'w ciągu roku'];
  dodaj.insertAdjacentHTML('beforeend', TERMINY.map(function (t) { return '<button type="button" data-t="' + t + '">' + t + '</button>'; }).join(''));
  dodaj.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var v = q.value.trim().replace(/\?+$/, '');
    q.value = v + ' ' + b.dataset.t + '?'; zmiana(); q.focus();
  };
  function wysokosc() { q.style.height = 'auto'; q.style.height = q.scrollHeight + 'px'; }
  function trener(o) {
    var pusto = o.rodzaj === 'puste';
    Array.prototype.forEach.call(document.querySelectorAll('.pk'), function (el) {
      var k = el.dataset.k, ok = !pusto && o.sprawdz[k];
      el.classList.toggle('ok', !!ok);
      el.classList.toggle('zle', !pusto && !ok && k !== 'czas' && (k !== 'zamkniete' || o.rodzaj === 'otwarte'));
    });
    if (!pusto && o.temat !== 'ogolne') { temat.textContent = T.TEMATY[o.temat].n; temat.classList.remove('hidden'); } else temat.classList.add('hidden');
    dodaj.classList.toggle('hidden', pusto || o.sprawdz.czas || o.rodzaj !== 'ok' || o.n.split(' ').length < 3);
  }
  function pokazPodp(html, klasa) { podp.className = 'porada' + (klasa ? ' ' + klasa : ''); podp.innerHTML = html; }
  function ukryjPodp() { podp.className = 'porada hidden'; podp.innerHTML = ''; }
  function propozycje(o) {
    return '<div class="wybory">' + T.propozycje(o).map(function (p) { return '<button type="button" data-p="' + esc(p) + '">' + esc(p) + '</button>'; }).join('') + '</div>';
  }
  var POMOC = '<p><b>Nie musisz przechodzić przez to w pojedynkę.</b> Jeśli myślisz o odebraniu sobie życia albo jest ci bardzo ciężko, porozmawiaj z kimś teraz. Rozmowa jest bezpłatna:</p>' +
    '<p>Centrum Wsparcia, całą dobę: <a href="tel:800702222">800 70 2222</a><br>Telefon zaufania dla dorosłych: <a href="tel:116123">116 123</a><br>Dzieci i młodzież, całą dobę: <a href="tel:116111">116 111</a><br>Gdy grozi ci niebezpieczeństwo: <a href="tel:112">112</a></p>';
  function podpowiedz(o, wyslane) {
    if (o.rodzaj === 'kryzys') return pokazPodp(POMOC, 'pomoc');
    if (o.rodzaj === 'otwarte') return pokazPodp('<p>To pytanie otwarte, a wahadło odpowiada tylko „tak” albo „nie”. Zacznij od „Czy…”, na przykład:</p>' + propozycje(o) +
      '<p class="small mut" style="margin-top:10px">Na pytania „jak”, „co” i „kiedy” lepiej odpowiadają karty: <a href="../wrozka/#rada?q=' + encodeURIComponent(o.tekst) + '">rozkład Sytuacja, przeszkoda, rada we Wróżce</a>.</p>');
    if (wyslane && o.rodzaj === 'smierc') return pokazPodp('<p>Na pytania o czyjąś śmierć wahadło nie odpowiada. Tego nie wie nikt i żadna wróżba nie powinna udawać, że wie.</p><p class="small mut">Jeśli martwisz się o bliską osobę, najwięcej da teraz rozmowa z nią albo z lekarzem, który ją prowadzi.</p>');
    if (wyslane && (o.rodzaj === 'krotkie' || o.rodzaj === 'puste')) return pokazPodp('<p>Napisz całe pytanie, na które da się odpowiedzieć „tak” albo „nie”. Na przykład:</p>' + propozycje(o));
    if (o.wybor && o.rodzaj === 'ok') return pokazPodp('<p>Pytasz o dwie możliwości naraz. Wahadło odpowie na pierwszą z nich. Żeby porównać obie drogi, zapytaj o każdą osobno albo rozłóż karty.</p>');
    ukryjPodp();
  }
  podp.onclick = function (e) { var b = e.target.closest('button[data-p]'); if (b) { q.value = b.dataset.p; zmiana(); zapytaj(); } };

  var ocena = T.ocen('');
  var odpowiedziane = null;
  function zmiana() {
    wysokosc(); ocena = T.ocen(q.value); trener(ocena); podpowiedz(ocena, false);
    if (odpowiedziane !== null && ocena.n !== odpowiedziane && !trwa) { odpowiedziane = null; slowo.classList.remove('on'); ruchTxt.textContent = 'Naciśnij „Zapytaj”, a wahadło odpowie'; poziom = null; stan = 'idle'; cel = CEL.idle; swiatlo = 0; startPetli(); if (ruchMniej) rysuj(); }
  }
  q.addEventListener('input', zmiana);
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); zapytaj(); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); zapytaj(); });

  // ---------- odpowiedź ----------
  var IKO = {
    karty: '<svg viewBox="0 0 32 32"><rect x="5" y="7" width="13" height="20" rx="2" transform="rotate(-10 11 17)"/><rect x="14" y="5" width="13" height="20" rx="2" transform="rotate(8 20 15)"/><path d="M20.5 12l1.2 2.4 2.6.3-1.9 1.8.5 2.6-2.4-1.3-2.3 1.3.4-2.6-1.9-1.8 2.6-.3z"/></svg>',
    karta: '<svg viewBox="0 0 32 32"><rect x="9" y="5" width="14" height="22" rx="2"/><circle cx="16" cy="16" r="4"/></svg>',
    str: '<svg class="str" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'
  };
  var SILA = { tak: 3, nie: 3, rtak: 2, rnie: 2, moze: 1 };
  var trwa = false;

  function zapytaj() {
    if (trwa) return;
    ocena = T.ocen(q.value); trener(ocena);
    if (ocena.rodzaj !== 'ok') { podpowiedz(ocena, true); if (ocena.rodzaj !== 'kryzys') q.focus(); return; }
    podpowiedz(ocena, true);
    var d = dzis(), w = T.odpowiedz(ocena, d, sol());
    var h = hist(), drugi = h.some(function (x) { return x.d === d && T.normuj(x.q) === ocena.n; });
    trwa = true; $('zapytaj').disabled = true;
    slowo.className = 'slowo'; slowo.textContent = '';
    scena.classList.add('pyta'); ruchTxt.textContent = 'Wahadło szuka odpowiedzi…';
    wynik.innerHTML = '';
    if (window.innerWidth < 900 || scena.getBoundingClientRect().top > window.innerHeight * .5) {
      var y = scena.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, y), behavior: ruchMniej ? 'auto' : 'smooth' });
    }
    if (document.activeElement === q && window.innerWidth < 900) q.blur();
    wahaj(w.poziom, function () {
      trwa = false; $('zapytaj').disabled = false; scena.classList.remove('pyta');
      slowo.textContent = w.etykieta; slowo.className = 'slowo ' + w.poziom;
      requestAnimationFrame(function () { slowo.classList.add('on'); });
      ruchTxt.textContent = w.ruch;
      pokazWynik(w, drugi); odpowiedziane = ocena.n;
      if (!drugi) { h.unshift({ q: ocena.tekst, p: w.poziom, d: d, s: null }); zapiszHist(h); }
      historia();
    });
  }

  function pokazWynik(w, drugi) {
    var z = T.zaproszenie(w), qq = encodeURIComponent(w.ocena.tekst), s = SILA[w.poziom];
    var sila = '<span class="sila">' + [1, 2, 3].map(function (i) { return '<i' + (i <= s ? ' class="on"' : '') + '></i>'; }).join('') + '</span>';
    wynik.innerHTML = '<article class="karta">' +
      '<p class="q">„' + esc(w.ocena.tekst) + '”</p>' +
      '<p class="meta"><span>Odpowiedź: <b>' + w.etykieta + '</b></span><span>Wyrazistość ' + sila + '</span>' + (w.temat !== 'ogolne' ? '<span>Temat: <b>' + w.tematNazwa + '</b></span>' : '') + '</p>' +
      '<p class="zn">' + esc(w.znaczenie) + '</p>' +
      '<p class="rd"><b>Rada:</b> ' + esc(w.rada) + '</p>' +
      (w.uwaga ? '<p class="uw">' + esc(w.uwaga) + '</p>' : '') +
      '<p class="ten">' + (drugi ? 'Pytasz o to drugi raz: wahadło trzyma się odpowiedzi. ' : '') + 'To samo pytanie dziś dostanie tę samą odpowiedź. Jutro możesz zapytać znowu.</p>' +
      '<div class="dalej">' +
      '<a class="glowny" href="../wrozka/#' + z.id + '?q=' + qq + '">' + IKO.karty + '<span><b>Chcesz wiedzieć dlaczego? ' + z.n + '</b><span>' + z.d + ' Pełny rozkład we Wróżce.</span></span>' + IKO.str + '</a>' +
      '<a class="drugi" href="../wrozka/#taknie?q=' + qq + '">' + IKO.karta + '<span><b>Zapytaj też kartę tarota</b><span>Jedna karta na to samo pytanie, raz dziennie za darmo.</span></span>' + IKO.str + '</a>' +
      '</div>' +
      '<div class="akcje"><button type="button" id="inne">Zadaj inne pytanie</button><button type="button" id="kopiuj">Kopiuj odpowiedź</button></div>' +
      '</article>';
    $('inne').onclick = function () { q.value = ''; zmiana(); window.scrollTo({ top: 0, behavior: ruchMniej ? 'auto' : 'smooth' }); setTimeout(function () { q.focus(); }, 300); };
    $('kopiuj').onclick = function () {
      var t = '„' + w.ocena.tekst + '”\nWahadło: ' + w.etykieta + '. ' + w.znaczenie + '\n' + location.origin + location.pathname;
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Skopiowano'); }, function () { toast('Nie udało się skopiować'); });
    };
  }

  // ---------- historia ----------
  function historia() {
    var h = hist(), box = $('historia');
    if (!h.length) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    $('hLista').innerHTML = h.slice(0, 15).map(function (x, i) {
      var dd = new Date(x.d + 'T12:00').toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' });
      return '<div class="hwiersz"><span class="hq">' + esc(x.q) + '<span class="hd2">' + dd + '</span></span><span class="ho ' + x.p + '">' + T.ETYKIETA[x.p] + '</span>' +
        '<span class="hs"><button type="button" data-i="' + i + '" data-s="1" aria-pressed="' + (x.s === 1) + '">Sprawdziło się</button><button type="button" data-i="' + i + '" data-s="0" aria-pressed="' + (x.s === 0) + '">Nie</button></span></div>';
    }).join('');
    var oc = h.filter(function (x) { return x.s !== null; }), tr = oc.filter(function (x) { return x.s === 1; }).length;
    $('hSuma').textContent = oc.length ? 'Sprawdziło się ' + tr + ' z ' + oc.length + ' ocenionych odpowiedzi.' : '';
  }
  $('hLista').onclick = function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    var h = hist(), x = h[+b.dataset.i]; if (!x) return;
    var s = +b.dataset.s; x.s = x.s === s ? null : s; zapiszHist(h); historia();
  };
  $('hCzysc').onclick = function () { try { localStorage.removeItem(HKL); } catch (e) {} historia(); };

  // przykładowe pytania
  $('chips').onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = b.textContent; zmiana(); zapytaj(); } };

  // start
  rozmiar(); zmiana(); historia(); startPetli();
  var par = new URLSearchParams(location.search).get('q');
  if (par) { q.value = par.slice(0, 160); zmiana(); history.replaceState(null, '', location.pathname); }
  if (window.innerWidth > 700 && !q.value) q.focus();
})();
