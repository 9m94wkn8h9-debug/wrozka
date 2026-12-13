// Strona główna Imiennika: jedno pole (imię, zdrobnienie albo data), odpowiedź na żywo, imieniny dziś i jutro,
// imieniny bliskich zapisane w tej przeglądarce (localStorage imiona.bliscy.v1) i eksport do kalendarza (.ics).
(function () {
  var S = window.IM, $ = function (id) { return document.getElementById(id); };
  var q = $('q'), podp = $('podp'), wynik = $('wynik'), KLUCZ = 'imiona.bliscy.v1', ostatni = null, wyb = -1;
  var POP = ['Zofia', 'Jan', 'Anna', 'Antoni', 'Maja', 'Kasia', 'Piotr', 'Julia', '24 grudnia'];
  $('chips').innerHTML = POP.map(function (k) { return '<button type="button" data-k="' + k + '">' + k + '</button>'; }).join('');
  $('chips').onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = b.dataset.k; pokaz(b.dataset.k, true); } };

  function bliscy() { try { return JSON.parse(localStorage.getItem(KLUCZ)) || []; } catch (e) { return []; } }
  function zapisz(l) { try { localStorage.setItem(KLUCZ, JSON.stringify(l)); } catch (e) {} }
  function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }

  function pokaz(txt, przewin) {
    podp.classList.add('hidden');
    var r = S.rozpoznaj(txt);
    if (!r) { wynik.innerHTML = ''; ostatni = null; history.replaceState(null, '', location.pathname); document.title = TYTUL; return; }
    ostatni = r;
    if (r.typ === 'imie') {
      var jest = bliscy().indexOf(r.w.n) >= 0;
      wynik.innerHTML = S.html(r, { dzis: new Date() }).replace('<p class="pz">', '<div class="akcje"><button type="button" id="dodaj"' + (jest ? ' disabled' : '') + '>' + (jest ? '✓ Na liście imienin bliskich' : '＋ Przypominaj mi o tych imieninach') + '</button><button type="button" id="dziel">Wyślij komuś</button></div><p class="pz">');
      document.title = r.w.n + ': znaczenie imienia i imieniny';
      history.replaceState(null, '', '#' + encodeURIComponent(r.w.n));
    } else if (r.typ === 'data') {
      wynik.innerHTML = S.htmlData(r);
      document.title = 'Imieniny ' + S.dataTxt(r.d + '.' + r.m);
      history.replaceState(null, '', '#' + encodeURIComponent(txt.trim()));
    } else {
      wynik.innerHTML = S.htmlNowe(r);
      document.title = r.n + ': liczba imienia';
      history.replaceState(null, '', '#' + encodeURIComponent(r.n));
    }
    if (przewin) wynik.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  var TYTUL = document.title;

  wynik.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-n]');
    if (a) { e.preventDefault(); q.value = a.dataset.n; pokaz(a.dataset.n, true); return; }
    var k = e.target.closest('.kopiuj');
    if (k) { kopiuj(k.dataset.t, k); return; }
    if (!ostatni || ostatni.typ !== 'imie') return;
    if (e.target.id === 'dodaj') { var l = bliscy(); if (l.indexOf(ostatni.w.n) < 0) l.push(ostatni.w.n); zapisz(l); rysujBliskich(); pokaz(ostatni.w.n); toast('Dodano ' + ostatni.w.n); }
    if (e.target.id === 'dziel') {
      var url = location.origin + location.pathname.replace(/[^/]*$/, '') + ostatni.w.id + '.html', t = ostatni.w.n + ': ' + ostatni.w.zn + '. Imieniny: ' + ostatni.w.im.map(S.dataTxt).join(', ');
      if (navigator.share) navigator.share({ title: ostatni.w.n, text: t, url: url }).catch(function () {});
      else kopiuj(t + ' ' + url);
    }
  });
  function kopiuj(t, btn) {
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Skopiowano'); if (btn) { btn.textContent = '✓ Skopiowano'; setTimeout(function () { btn.textContent = 'Kopiuj'; }, 2000); } });
  }

  function rysujPodp() {
    var l = S.podpowiedzi(q.value, 7), r = S.rozpoznaj(q.value);
    if (!q.value.trim() || !l.length || (l.length === 1 && r && r.w && l[0].w === r.w)) { podp.classList.add('hidden'); return; }
    wyb = -1;
    podp.innerHTML = l.map(function (x) { return '<button type="button" role="option" data-k="' + S.esc(x.w.n) + '"><b>' + S.esc(x.przez || x.w.n) + '</b><span>' + (x.przez ? S.esc(x.w.n) + ' · ' : '') + S.esc(x.w.zn) + '</span></button>'; }).join('');
    podp.classList.remove('hidden');
  }
  podp.onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = b.dataset.k; pokaz(b.dataset.k, true); q.blur(); } };
  q.addEventListener('input', function () { $('czysc').classList.toggle('hidden', !q.value); pokaz(q.value); rysujPodp(); });
  q.addEventListener('keydown', function (e) {
    var bs = podp.querySelectorAll('button'); if (podp.classList.contains('hidden') || !bs.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); wyb = (wyb + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length; bs.forEach(function (b, i) { b.classList.toggle('on', i === wyb); }); }
    if (e.key === 'Enter' && wyb >= 0) { e.preventDefault(); bs[wyb].click(); }
    if (e.key === 'Escape') podp.classList.add('hidden');
  });
  $('form').onsubmit = function (e) { e.preventDefault(); pokaz(q.value, true); q.blur(); };
  $('czysc').onclick = function () { q.value = ''; pokaz(''); this.classList.add('hidden'); q.focus(); };
  document.addEventListener('click', function (e) { if (!e.target.closest('.szukaj')) podp.classList.add('hidden'); });

  // dziś i jutro
  function dzisJutro() {
    var t = new Date(), j = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
    function linia(etyk, d) {
      var l = S.wDniu(d.getDate(), d.getMonth() + 1);
      return '<p><span class="et">' + etyk + ', ' + S.dataTxt(d.getDate() + '.' + (d.getMonth() + 1)) + ':</span> ' +
        (l.length ? l.map(function (w) { return '<button type="button" data-k="' + S.esc(w.n) + '">' + S.esc(w.n) + '</button>'; }).join('') : '<span class="mut">brak imion z naszej bazy</span>') + '</p>';
    }
    $('dzis').innerHTML = linia('Dziś imieniny', t) + linia('Jutro', j);
  }
  $('dzis').onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = b.dataset.k; pokaz(b.dataset.k, true); } };
  dzisJutro();

  // imieniny bliskich
  function rysujBliskich() {
    var t = new Date(), l = bliscy().map(function (n) { var w = S.poNazwie[S.norm(n)]; return w ? { w: w, nb: S.najblizsze(w, t) } : null; }).filter(Boolean);
    l.sort(function (a, b) { return a.nb.za - b.nb.za; });
    $('bliscy').classList.toggle('hidden', !l.length);
    $('bliscyLista').innerHTML = l.map(function (x) {
      return '<div class="bl"><button type="button" class="bn" data-k="' + S.esc(x.w.n) + '"><b>' + S.esc(x.w.n) + '</b><span>' + S.dataTxt(x.nb.dm) + '</span></button><span class="bz' + (x.nb.za < 8 ? ' blisko' : '') + '">' + S.zaTxt(x.nb.za) + '</span><button type="button" class="usun" data-u="' + S.esc(x.w.n) + '" aria-label="Usuń ' + S.esc(x.w.n) + '">×</button></div>';
    }).join('');
  }
  $('bliscyLista').onclick = function (e) {
    var u = e.target.closest('.usun'); if (u) { zapisz(bliscy().filter(function (n) { return n !== u.dataset.u; })); rysujBliskich(); if (ostatni && ostatni.w) pokaz(ostatni.w.n); return; }
    var b = e.target.closest('.bn'); if (b) { q.value = b.dataset.k; pokaz(b.dataset.k, true); }
  };
  $('ics').onclick = function () {
    var t = new Date(), lin = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//platform.expert//Imiennik//PL', 'CALSCALE:GREGORIAN'];
    bliscy().forEach(function (n) {
      var w = S.poNazwie[S.norm(n)]; if (!w) return;
      w.im.forEach(function (dm) {
        var p = dm.split('.'), y = t.getFullYear(), d = new Date(y, +p[1] - 1, +p[0]); if (d < new Date(t.getFullYear(), t.getMonth(), t.getDate())) y++;
        var ds = y + ('0' + p[1]).slice(-2) + ('0' + p[0]).slice(-2);
        lin.push('BEGIN:VEVENT', 'UID:imieniny-' + w.id + '-' + dm + '@platform.expert', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
          'DTSTART;VALUE=DATE:' + ds, 'RRULE:FREQ=YEARLY', 'SUMMARY:Imieniny: ' + w.n, 'DESCRIPTION:' + w.n + ' znaczy: ' + w.zn + '. https://platform.expert/imiona/' + w.id + '.html',
          'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Jutro imieniny: ' + w.n, 'END:VALARM', 'END:VEVENT');
      });
    });
    lin.push('END:VCALENDAR');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lin.join('\r\n')], { type: 'text/calendar' })); a.download = 'imieniny-bliskich.ics'; a.click();
  };
  rysujBliskich();

  var start = new URLSearchParams(location.search).get('q') || decodeURIComponent(location.hash.slice(1));
  if (start) { q.value = start; pokaz(start); $('czysc').classList.remove('hidden'); }
})();
