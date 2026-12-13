// Strona główna: odliczanie do andrzejek i sylwestra, osoby przy stole i wróżby wieczoru.
(function () {
  'use strict';
  var S = window.WS, $ = S.$, esc = S.esc;
  var NAZWY = { wosk: 'Lanie wosku', buty: 'Buty', kubki: 'Kubki', winogrona: '12 winogron', zyczenie: 'Życzenie', los: 'Noworoczny los' };

  S.pasek($('gracze'));

  // odliczanie: andrzejki to wieczór 29 listopada, sylwester to północ 31 grudnia
  function okazja() {
    var t = new Date(), r = t.getFullYear();
    var andrz = new Date(r, 10, 29, 18), pol = new Date(r + 1, 0, 1, 0, 0, 0);
    if (t.getMonth() === 0 && t.getDate() <= 1) return { n: 'nowy', d: null };
    if (t < andrz) return { n: 'andrzejki', d: andrz };
    if (t < new Date(r, 10, 30, 6)) return { n: 'andrzejki-teraz', d: null };
    return { n: 'sylwester', d: pol };
  }
  var el = $('odliczanie'), petla;
  function licz() {
    var o = okazja(), t = Date.now();
    if (o.n === 'nowy') { el.innerHTML = '<b>Szczęśliwego Nowego Roku ' + new Date().getFullYear() + '!</b><span>Spróbuj noworocznego losu na dobry początek.</span>'; document.body.classList.add('nowyrok'); return; }
    if (o.n === 'andrzejki-teraz') { el.innerHTML = '<b>Dziś andrzejki!</b><span>Czas na wosk, buty i kubki.</span>'; return; }
    var r = o.d - t, dni = Math.floor(r / 864e5), h = Math.floor(r / 36e5) % 24, m = Math.floor(r / 6e4) % 60, s = Math.floor(r / 1e3) % 60;
    var co = o.n === 'andrzejki' ? 'do andrzejek' : 'do północy sylwestrowej';
    if (dni >= 1) el.innerHTML = '<b>' + dni + ' ' + (dni === 1 ? 'dzień' : 'dni') + '</b><span>' + co + '</span>';
    else el.innerHTML = '<b class="zegar">' + h + ':' + ('0' + m).slice(-2) + ':' + ('0' + s).slice(-2) + '</b><span>' + co + '</span>';
    document.body.classList.toggle('sylwester', o.n === 'sylwester');
    petla = setTimeout(licz, dni >= 1 ? 60000 : 1000);
  }
  licz();

  // wróżby wieczoru
  var box = $('wieczor');
  function rysujWieczor() {
    var l = S.wieczor();
    if (!l.length) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    $('wLista').innerHTML = l.slice().reverse().map(function (x) {
      return '<li><span class="wkto">' + esc(x.g || 'Ty') + '</span><span class="wco">' + esc(NAZWY[x.w] || x.w) + '</span><b>' + esc(x.t) + '</b>' + (x.o ? '<span class="wop">' + esc(x.o) + '</span>' : '') + '</li>';
    }).join('');
  }
  $('wWyslij').onclick = function () {
    var l = S.wieczor().slice().reverse(), t = 'Nasze wróżby wieczoru:\n' + l.map(function (x) { return (x.g ? x.g + ', ' : '') + (NAZWY[x.w] || x.w).toLowerCase() + ': ' + x.t; }).join('\n');
    if (navigator.share) navigator.share({ title: 'Wróżby wieczoru', text: t, url: location.href }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(t + '\n' + location.href).then(function () { S.toast('Skopiowano'); });
  };
  $('wCzysc').onclick = function () { S.wyczyscWieczor(); rysujWieczor(); };
  rysujWieczor();
})();
