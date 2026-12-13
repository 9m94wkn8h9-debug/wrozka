// Wróżba z kubków: pod odwróconymi kubkami leżą przedmioty, kubki się tasują, każdy wybiera jeden.
(function () {
  'use strict';
  var W = window.WR, S = window.WS, $ = S.$, esc = S.esc;
  var stol = $('stol'), panel = $('panel'), wynik = $('wynik');
  var ILE = 5, stan = null;

  S.pasek($('gracze'));

  function kubekSVG() {
    return '<svg viewBox="0 0 100 110" aria-hidden="true"><defs><linearGradient id="kg" x1="0" x2="1"><stop offset="0" stop-color="#b9452f"/><stop offset=".45" stop-color="#e9765a"/><stop offset="1" stop-color="#8e2f20"/></linearGradient></defs>' +
      '<path d="M22 8L78 8L90 100L10 100Z" fill="url(#kg)"/><ellipse cx="50" cy="100" rx="40" ry="7" fill="#6e2216"/><path d="M28 34L72 34M25 56L75 56" stroke="#fff3" stroke-width="3"/><circle cx="50" cy="45" r="6" fill="#f4cf7a88"/></svg>';
  }
  function przedmiotSVG(p) { return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (p.ik.length ? W.svg(p.ik, '#f4cf7a') : '<circle cx="50" cy="50" r="5" fill="#aeb2dc55"/>') + '</svg>'; }

  function losujPrzedmioty() { // obrączka zawsze w grze, reszta losowo
    var inne = S.tasuj(W.KUBKI.filter(function (k) { return k.id !== 'obraczka'; })).slice(0, ILE - 1);
    return S.tasuj([W.KUBKI[0]].concat(inne));
  }
  function przygotuj() {
    var p = losujPrzedmioty();
    stan = { p: p, miejsce: p.map(function (_, i) { return i; }), faza: 'pokaz' };
    var h = '';
    for (var i = 0; i < ILE; i++) h += '<div class="miejsce" data-i="' + i + '"><div class="przedmiot">' + przedmiotSVG(p[i]) + '<span>' + esc(p[i].n) + '</span></div><button type="button" class="kubek uniesiony" disabled aria-label="Kubek ' + (i + 1) + '">' + kubekSVG() + '</button></div>';
    stol.innerHTML = h; ustaw();
    var g = S.Gracze.aktualny();
    panel.innerHTML = '<p class="w-tekst">' + (g ? 'Wybiera: <b>' + esc(g) + '</b>. ' : '') + 'Pod kubkami leżą przedmioty. Zapamiętaj je, a potem przykryj i potasuj.</p><button type="button" class="btn duzy" id="tasuj">Przykryj i potasuj</button>';
    $('tasuj').onclick = tasuj;
  }
  function ustaw() { // pozycje kubków w rzędzie (lub w dwóch rzędach na wąskim ekranie)
    var el = stol.querySelectorAll('.miejsce'), w = stol.clientWidth, dwa = w < 520, kol = dwa ? 3 : ILE, sz = w / kol;
    el.forEach(function (m, i) { var pz = stan.miejsce[i], r = Math.floor(pz / kol), c = pz % kol; if (dwa && r === 1) c += .5; m.style.transform = 'translate(' + (c * sz) + 'px,' + (r * sz * 1.15) + 'px)'; m.style.width = sz + 'px'; });
    stol.style.height = (dwa ? sz * 2.25 : sz * 1.15) + 'px';
  }
  function tasuj() {
    var kub = stol.querySelectorAll('.kubek'); kub.forEach(function (k) { k.classList.remove('uniesiony'); k.parentNode.classList.add('zakryte'); });
    panel.innerHTML = '<p class="w-tekst">Tasowanie…</p>';
    var ruchy = S.ruchMniej ? 1 : 9, n = 0;
    setTimeout(function krok() {
      var a = S.los(ILE), b = (a + 1 + S.los(ILE - 1)) % ILE;
      var ia = stan.miejsce.indexOf(a), ib = stan.miejsce.indexOf(b); stan.miejsce[ia] = b; stan.miejsce[ib] = a; ustaw();
      S.szum(.08, .04, 1500);
      if (++n < ruchy) setTimeout(krok, 260); else setTimeout(gotowe, 420);
    }, 520);
  }
  function gotowe() {
    stan.faza = 'wybor';
    stol.querySelectorAll('.kubek').forEach(function (k) { k.disabled = false; });
    panel.innerHTML = '<p class="w-tekst"><b>Wybierz kubek.</b> Nie zastanawiaj się długo: pierwszy odruch jest najlepszy.</p>';
  }
  stol.addEventListener('click', function (e) {
    var k = e.target.closest('.kubek'); if (!k || stan.faza !== 'wybor') return;
    stan.faza = 'po'; var i = +k.parentNode.dataset.i, p = stan.p[i];
    k.classList.add('uniesiony'); k.parentNode.classList.add('wybrany'); k.parentNode.classList.remove('zakryte');
    stol.querySelectorAll('.kubek').forEach(function (x) { x.disabled = true; });
    S.dzwon(.16, p.id === 'obraczka' ? 784 : 587);
    setTimeout(function () { stol.querySelectorAll('.kubek').forEach(function (x) { if (x !== k) { x.classList.add('uniesiony', 'reszta'); x.parentNode.classList.remove('zakryte'); } }); }, 1300);
    var g = S.Gracze.aktualny();
    S.dopisz('kubki', p.n, p.k);
    wynik.innerHTML = '<article class="karta kubek-wynik">' + (g ? '<p class="kto">' + esc(g) + '</p>' : '') +
      '<div class="w-glowa">' + przedmiotSVG(p) + '<div><p class="typ">Pod twoim kubkiem</p><h2>' + esc(p.n) + '</h2><p class="kr">' + esc(p.k) + '</p></div></div><p class="zn">' + esc(p.t) + '</p>' +
      '<div class="akcje"><button type="button" class="btn" id="znowu">' + (S.Gracze.lista().length > 1 ? 'Następna osoba' : 'Jeszcze raz') + '</button><button type="button" class="btn2" id="wyslij">Wyślij znajomym</button></div>' + S.dalej('') + '</article>';
    panel.innerHTML = '';
    $('znowu').onclick = function () { if (S.Gracze.lista().length > 1) S.Gracze.nastepny(); wynik.innerHTML = ''; przygotuj(); stol.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'center' }); };
    $('wyslij').onclick = function () { S.wyslijLink('Wróżba z kubków: pod moim kubkiem leżało: ' + p.n.toLowerCase() + '. ' + p.k + '!'); };
    setTimeout(function () { wynik.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'start' }); }, 1500);
  });
  window.addEventListener('resize', function () { if (stan) ustaw(); });
  S.Gracze.zmiana(function () { if (stan && stan.faza === 'pokaz') przygotuj(); });
  przygotuj();
})();
