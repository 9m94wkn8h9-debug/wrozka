// Strona główna: jedno pole, odpowiedź na żywo, „teraz jest”, podpowiedzi i własne liczby (localStorage).
(function () {
  var S = window.LS, $ = function (id) { return document.getElementById(id); };
  var q = $('q'), podp = $('podp'), wynik = $('wynik'), KLUCZ = 'liczby.moje.v1', ostatni = null, wyb = -1;
  var POP = ['11:11', '22:22', '12:21', '21:12', '00:00', '444', '777', '333', '555'];
  $('chips').innerHTML = POP.map(function (k) { return '<button type="button" data-k="' + k + '">' + k + '</button>'; }).join('');
  $('chips').onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = b.dataset.k; pokaz(b.dataset.k, true); } };

  function moje() { try { return JSON.parse(localStorage.getItem(KLUCZ)) || {}; } catch (e) { return {}; } }
  function zapiszMoje(m) { try { localStorage.setItem(KLUCZ, JSON.stringify(m)); } catch (e) {} }
  function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }
  function data(t) { return new Date(t).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' }); }

  function pokaz(txt, przewin) {
    podp.classList.add('hidden');
    var o = S.odczyt(txt);
    if (!o) { wynik.innerHTML = txt.trim() ? '<p class="puste">Wpisz cyfry, np. 11:11 albo 444.</p>' : ''; ostatni = null; history.replaceState(null, '', location.pathname); return; }
    ostatni = o;
    var m = moje()[o.k], ile = m ? m.length : 0;
    wynik.innerHTML = S.html(o, { h: 'h2' }).replace('<p class="pz">', '<div class="akcje"><button type="button" id="widze">✓ Widzę ją często, zapisz</button><button type="button" id="dziel">Wyślij komuś</button>' +
      (ile ? '<span class="ile">Zapisano ' + ile + (ile === 1 ? ' raz' : ' razy') + ', ostatnio ' + data(m[m.length - 1]) + '</span>' : '') + '</div><p class="pz">');
    document.title = (o.godz ? 'Godzina ' : 'Liczba ') + o.k + ': znaczenie';
    history.replaceState(null, '', '#' + encodeURIComponent(o.k));
    if (przewin) wynik.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  wynik.addEventListener('click', function (e) {
    if (!ostatni) return;
    if (e.target.id === 'widze') { var m = moje(); (m[ostatni.k] = m[ostatni.k] || []).push(Date.now()); zapiszMoje(m); pokaz(ostatni.k); rysujMoje(); toast('Zapisano ' + ostatni.k); }
    if (e.target.id === 'dziel') {
      var url = ostatni.znany ? location.origin + location.pathname.replace(/[^/]*$/, '') + ostatni.id + '.html' : location.href;
      var t = ostatni.k + ': ' + ostatni.w.kr;
      if (navigator.share) navigator.share({ title: ostatni.k, text: t, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(t + ' ' + url).then(function () { toast('Skopiowano link'); });
    }
  });

  function rysujPodp() {
    var l = S.podpowiedzi(q.value, 6), r = S.rozpoznaj(q.value);
    if (!q.value.trim() || !l.length || (l.length === 1 && r && l[0].k === r.k)) { podp.classList.add('hidden'); return; }
    wyb = -1;
    podp.innerHTML = l.map(function (w) { return '<button type="button" role="option" data-k="' + w.k + '"><b>' + w.k + '</b><span>' + S.esc(w.kr) + '</span></button>'; }).join('');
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

  function zegar() {
    var t = new Date(), k = S.pad(t.getHours()) + ':' + S.pad(t.getMinutes()), n = S.nastepna(t);
    $('zegar').textContent = k;
    if (n.za === 0) {
      $('nast').innerHTML = '';
      $('ban').innerHTML = 'Właśnie jest godzina lustrzana ' + k + '. <a href="#" id="banL" style="color:#0d2a26;font-weight:700">Zobacz, co znaczy</a>';
      $('ban').classList.remove('hidden');
    } else {
      $('ban').classList.add('hidden');
      var za = n.za < 60 ? n.za + ' min' : Math.floor(n.za / 60) + ' godz. ' + (n.za % 60) + ' min';
      $('nast').innerHTML = 'Najbliższa lustrzana: <button type="button" id="nastB">' + n.k + '</button> za ' + za;
    }
  }
  document.addEventListener('click', function (e) {
    if (e.target.id === 'nastB') { q.value = e.target.textContent; pokaz(q.value, true); }
    if (e.target.id === 'banL') { e.preventDefault(); q.value = $('zegar').textContent; pokaz(q.value, true); }
  });
  zegar(); setInterval(zegar, 5000);

  function rysujMoje() {
    var m = moje(), k = Object.keys(m).sort(function (a, b) { return m[b].length - m[a].length; });
    $('moje').classList.toggle('hidden', !k.length);
    $('mojeLista').innerHTML = k.map(function (x) { return '<button type="button" data-k="' + S.esc(x) + '"><b>' + S.esc(x) + '</b>' + m[x].length + '×</button>'; }).join('');
  }
  $('mojeLista').onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = b.dataset.k; pokaz(b.dataset.k, true); } };
  rysujMoje();

  var start = new URLSearchParams(location.search).get('q') || decodeURIComponent(location.hash.slice(1));
  if (start) { q.value = start; pokaz(start); $('czysc').classList.remove('hidden'); }
})();
