// Silnik Imiennika: rozpoznaje wpis (imię, zdrobnienie, obca forma, literówka albo data), liczy numerologię imienia,
// najbliższe imieniny i składa HTML odpowiedzi. Wspólny dla przeglądarki (window.IM) i dla zbuduj.mjs (module.exports).
(function (root) {
  var MIES = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  var MIES_M = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
  // rdzenie nazw miesięcy bez polskich liter: styczen/stycznia/sty…
  var MIES_R = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paz', 'lis', 'gru'];
  var POP = { 1: 'Modne dziś: jedno z imion chętnie nadawanych dzieciom w ostatnich latach.', 2: 'Ponadczasowe: popularne od pokoleń i wciąż chętnie wybierane.', 3: 'Klasyczne: szczególnie częste w pokoleniu rodziców i dziadków.', 4: 'Rzadsze: dawne imię, które dziś spotyka się rzadko, więc wyróżnia.' };
  var LICZ = {
    1: ['Pionier', 'Imię o wibracji 1 dodaje odwagi i samodzielności. Takie osoby lubią zaczynać, prowadzić i decydować o sobie.'],
    2: ['Dyplomata', 'Imię o wibracji 2 sprzyja współpracy i wyczuciu ludzi. Siłą jest łagodność, cierpliwość i umiejętność słuchania.'],
    3: ['Twórca', 'Imię o wibracji 3 niesie radość, słowo i wyobraźnię. Sprzyja kontaktom, występom i wszystkiemu, co twórcze.'],
    4: ['Budowniczy', 'Imię o wibracji 4 daje wytrwałość i porządek. Takie osoby budują rzeczy trwałe i można na nich polegać.'],
    5: ['Odkrywca', 'Imię o wibracji 5 kocha ruch, zmiany i wolność. Sprzyja podróżom, nowym doświadczeniom i szybkiemu działaniu.'],
    6: ['Opiekun', 'Imię o wibracji 6 jest ciepłe i rodzinne. Niesie troskę, poczucie piękna i odpowiedzialność za bliskich.'],
    7: ['Mędrzec', 'Imię o wibracji 7 skłania do refleksji i szukania prawdy. Daje głębię, intuicję i potrzebę ciszy.'],
    8: ['Strateg', 'Imię o wibracji 8 wiąże się z siłą, ambicją i sprawami materialnymi. Sprzyja zarządzaniu i budowaniu pozycji.'],
    9: ['Humanista', 'Imię o wibracji 9 jest szerokie jak świat: współczujące, idealistyczne, nastawione na innych.'],
    11: ['Wizjoner (liczba mistrzowska)', 'Imię o mistrzowskiej wibracji 11 niesie silną intuicję i natchnienie. Wymaga dbania o spokój nerwów.'],
    22: ['Mistrz budowniczy (liczba mistrzowska)', 'Imię o mistrzowskiej wibracji 22 łączy wielkie wizje z umiejętnością ich realizacji.'],
    33: ['Mistrz nauczyciel (liczba mistrzowska)', 'Imię o mistrzowskiej wibracji 33 niesie troskę o innych i dar uczenia przez przykład.']
  };
  var DUSZA = { 1: 'potrzeba niezależności i bycia pierwszym', 2: 'potrzeba bliskości i harmonii', 3: 'potrzeba wyrażania siebie i radości', 4: 'potrzeba bezpieczeństwa i ładu', 5: 'tęsknota za wolnością i przygodą', 6: 'potrzeba kochania i bycia potrzebnym dla innych', 7: 'szukanie sensu i prawdy', 8: 'chęć osiągania i wpływu na świat', 9: 'pragnienie, żeby świat był lepszy', 11: 'szukanie natchnienia i wyższego sensu', 22: 'chęć zbudowania czegoś wielkiego', 33: 'pragnienie służenia innym' };
  var OSOB = { 1: 'pewność siebie i zdecydowanie', 2: 'łagodność i życzliwość', 3: 'pogoda ducha i towarzyskość', 4: 'solidność i powaga', 5: 'energia i ciekawość świata', 6: 'ciepło i opiekuńczość', 7: 'tajemniczość i mądrość', 8: 'siła i kompetencja', 9: 'szlachetność i wyrozumiałość', 11: 'wrażliwość i natchnienie', 22: 'spokój, który budzi zaufanie', 33: 'troskliwość i serdeczność' };
  var SAM = 'aeiouy';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l').replace(/ń/g, 'n')
      .replace(/ó/g, 'o').replace(/ś/g, 's').replace(/[źż]/g, 'z').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
  }
  function slug(n) { return norm(n); }
  function red(n, mistrz) { while (n > 9 && !(mistrz && (n === 11 || n === 22 || n === 33))) n = String(n).split('').reduce(function (a, c) { return a + +c; }, 0); return n; }
  function lv(c) { return ((c.charCodeAt(0) - 97) % 9) + 1; }
  function dni(a, b) { return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); }
  function dataTxt(dm) { var p = dm.split('.'); return +p[0] + ' ' + MIES[+p[1] - 1]; }
  // odległość Damerau-Levenshteina (literówki, przestawione litery)
  function odl(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      var k = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + k);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  function Silnik(I) {
    var lista = I.imiona, poNazwie = {}, klucze = [];
    lista.forEach(function (w, i) {
      w.id = slug(w.n); w.i = i; poNazwie[w.id] = w;
      klucze.push({ k: w.id, w: w, r: 0, t: w.n });
      w.zd.forEach(function (z, j) { klucze.push({ k: norm(z), w: w, r: 1, t: z, j: j }); });
      w.in.forEach(function (x) { x.replace(/\s*\(.*\)$/, '').split(/,\s*/).forEach(function (f) { if (norm(f) !== w.id) klucze.push({ k: norm(f), w: w, r: 2, t: f }); }); });
    });
    // kalendarz: „d.m” → imiona
    var kal = {};
    lista.forEach(function (w) { w.im.forEach(function (dm) { (kal[dm] = kal[dm] || []).push(w); }); });
    Object.keys(kal).forEach(function (k) { kal[k].sort(function (a, b) { return a.pop - b.pop || a.n.localeCompare(b.n, 'pl'); }); });

    function numer(imie) {
      var L = norm(imie).split('');
      var ex = L.reduce(function (a, c) { return a + lv(c); }, 0), su = L.filter(function (c) { return SAM.indexOf(c) >= 0; }).reduce(function (a, c) { return a + lv(c); }, 0);
      var pe = ex - su;
      return { litery: L.map(function (c) { return c.toUpperCase() + '=' + lv(c); }), suma: ex, ex: red(ex, true), su: red(su, true) || 0, pe: red(pe, true) || 0 };
    }

    function najblizsze(w, dzis) {
      dzis = dzis || new Date();
      var r = w.im.map(function (dm) {
        var p = dm.split('.'), t = new Date(dzis.getFullYear(), +p[1] - 1, +p[0]);
        if (dni(dzis, t) < 0) t = new Date(dzis.getFullYear() + 1, +p[1] - 1, +p[0]);
        return { dm: dm, za: dni(dzis, t), data: t };
      });
      r.sort(function (a, b) { return a.za - b.za; });
      return r[0];
    }
    function zaTxt(za) { return za === 0 ? 'dziś!' : za === 1 ? 'jutro' : za === 2 ? 'pojutrze' : 'za ' + za + ' dni'; }

    function rozpoznajDate(q, dzis) {
      var s = norm(q.replace(/[./\-]/g, ' ').replace(/(\d)\s*([a-ząćęłńóśźż])/gi, '$1 $2'));
      dzis = dzis || new Date();
      var rel = { dzis: 0, dzisiaj: 0, jutro: 1, pojutrze: 2, wczoraj: -1 };
      var t = q.toLowerCase().replace(/[^a-ząćęłńóśźż]/g, '').replace('dziś', 'dzis');
      if (rel.hasOwnProperty(norm(t)) && /^\D*$/.test(q)) { var d0 = new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate() + rel[norm(t)]); return { d: d0.getDate(), m: d0.getMonth() + 1, rel: norm(t) }; }
      var m = q.toLowerCase().match(/^\s*(\d{1,2})\s*[.\/\-\s]\s*(\d{1,2})\.?\s*$/);
      if (m && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31) return { d: +m[1], m: +m[2] };
      m = q.toLowerCase().match(/^\s*(\d{1,2})\s*\.?\s*([a-ząćęłńóśźż]{3,})\s*$/);
      if (m) { var r3 = norm(m[2]).slice(0, 3), i = MIES_R.indexOf(r3); if (i >= 0 && +m[1] >= 1 && +m[1] <= 31) return { d: +m[1], m: i + 1 }; }
      return null;
    }

    // Co wpisano? {typ:'imie', w, przez?, popr?, inne[]} | {typ:'data', d, m} | {typ:'nowe', n} | null
    function rozpoznaj(q, dzis) {
      q = String(q || '').trim();
      if (!q) return null;
      var dt = rozpoznajDate(q, dzis);
      if (dt) return { typ: 'data', d: dt.d, m: dt.m, rel: dt.rel };
      var STOP = ['imie', 'imienia', 'imieniny', 'imion', 'znaczenie', 'co', 'znaczy', 'pochodzenie', 'numerologia', 'dla', 'zyczenia', 'kiedy', 'ma', 'jest'];
      var oczysz = q.split(/[\s,?!]+/).filter(function (x) { return x && STOP.indexOf(norm(x)) < 0; })[0] || q;
      var k = norm(oczysz);
      if (k.length < 2) return null;
      var traf = klucze.filter(function (x) { return x.k === k; });
      if (traf.length) {
        traf.sort(function (a, b) { return a.r - b.r || (a.j || 0) - (b.j || 0) || a.w.pop - b.w.pop; });
        var inne = traf.filter(function (x, i, a) { return x.w !== traf[0].w && a.findIndex(function (y) { return y.w === x.w; }) === i; }).map(function (x) { return x.w; });
        return { typ: 'imie', w: traf[0].w, przez: traf[0].r ? traf[0].t : null, rodzaj: traf[0].r, inne: inne };
      }
      var prog = k.length <= 4 ? 1 : 2, najl = null;
      klucze.forEach(function (x) {
        if (Math.abs(x.k.length - k.length) > prog) return;
        var d = odl(k, x.k);
        if (d <= prog && (!najl || d < najl.d || (d === najl.d && (x.r < najl.x.r || (x.r === najl.x.r && x.w.pop < najl.x.w.pop))))) najl = { d: d, x: x };
      });
      if (najl) return { typ: 'imie', w: najl.x.w, przez: najl.x.r ? najl.x.t : null, rodzaj: najl.x.r, popr: oczysz, inne: [] };
      return { typ: 'nowe', n: cap(oczysz.toLowerCase()) };
    }

    function podpowiedzi(q, n) {
      var k = norm(q); if (!k || /\d/.test(q)) return [];
      var wyn = [], byl = {};
      [0, 1, 2].forEach(function (r) {
        klucze.filter(function (x) { return x.r === r && x.k.indexOf(k) === 0; }).sort(function (a, b) { return a.w.pop - b.w.pop || a.k.length - b.k.length; })
          .forEach(function (x) { if (!byl[x.w.id]) { byl[x.w.id] = 1; wyn.push({ w: x.w, przez: r ? x.t : null }); } });
      });
      return wyn.slice(0, n || 7);
    }

    function wDniu(d, m) { return kal[d + '.' + m] || []; }

    function zyczenia(w) {
      var k = w.p === 'k', dr = k ? 'Droga' : 'Drogi', ko = k ? 'Kochana' : 'Kochany';
      var zn = w.zn.replace(/\s*\(.*\)$/, '');
      return [
        dr + ' ' + w.wo + '! Z okazji imienin życzę Ci, żeby Twoje imię, które znaczy „' + zn + '”, sprawdzało się każdego dnia. Dużo zdrowia, spokoju i ludzi, którzy Cię naprawdę cenią. Sto lat!',
        ko + ' ' + w.wo + ', wszystkiego najlepszego w dniu imienin! Niech ten rok przyniesie Ci spełnienie marzeń, dużo radości i powodów do uśmiechu.',
        w.n + ', w dniu Twoich imienin życzę Ci szczęścia, miłości i pomyślności. Zostań taki' + (k ? 'a' : '') + ', jak' + (k ? 'a' : 'i') + ' jesteś!'
      ];
    }

    function podobne(w) {
      return lista.filter(function (x) { return x !== w && x.p === w.p && x.po === w.po; }).sort(function (a, b) { return a.pop - b.pop || a.i - b.i; }).slice(0, 12);
    }

    function svg(n) {
      var p = { serce: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z', teczka: 'M4 8h16v11H4zM9 8V5h6v3', osoba: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8c0-3.9 3.1-6 7-6s7 2.1 7 6', kal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', glob: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' }[n];
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
    }

    // HTML odpowiedzi dla imienia z bazy (ten sam na stronie głównej i na stronach imion).
    function html(r, opt) {
      opt = opt || {};
      var w = r.w, H = opt.h || 'h2', k = w.p === 'k', num = numer(w.n), lk = LICZ[num.ex], nb = opt.dzis ? najblizsze(w, opt.dzis) : null;
      var s = '<article class="odp" data-id="' + w.id + '">';
      if (r.popr || r.przez) s += '<p class="uwaga">' + (r.popr ? 'Pokazuję wynik dla imienia <b>' + esc(w.n) + '</b> (wpisano: ' + esc(r.popr) + ').' : '<b>' + esc(r.przez) + '</b> to ' + (r.rodzaj === 1 ? 'zdrobnienie' : 'odpowiednik') + ' imienia <b>' + esc(w.n) + '</b>.') +
        (r.inne && r.inne.length ? ' Może chodzi o: ' + r.inne.map(function (x) { return '<a href="' + x.id + '.html" data-n="' + esc(x.n) + '">' + esc(x.n) + '</a>'; }).join(', ') + '?' : '') + '</p>';
      s += '<div class="glowa"><div><p class="typ">Imię ' + (k ? 'żeńskie' : 'męskie') + ' · pochodzenie ' + I.POCH[w.po] + '</p>';
      s += (opt.h1 ? '<h1 class="imie">' : '<p class="imie">') + esc(w.n) + (opt.h1 ? '</h1>' : '</p>');
      s += '<p class="kr">Znaczy: ' + esc(w.zn) + '</p></div>';
      s += '<div class="imbox"><p class="iml">' + svg('kal') + 'Imieniny</p><p class="imd">' + w.im.slice().sort(function (a, b) { var x = a.split('.'), y = b.split('.'); return x[1] - y[1] || x[0] - y[0]; }).map(dataTxt).map(esc).join('<br>') + '</p>' +
        '<p class="za" data-im="' + w.im.join('|') + '">' + (nb ? 'Najbliższe: <b>' + dataTxt(nb.dm) + '</b>, ' + zaTxt(nb.za) : '') + '</p></div></div>';
      s += '<p class="pz">' + esc(w.et) + '</p>';
      s += '<div class="pola">';
      [['ch', 'Charakter', 'osoba'], ['mi', 'Miłość', 'serce'], ['pr', 'Praca i talenty', 'teczka']].forEach(function (p) {
        s += '<section class="pole ' + p[0] + '"><' + H + '>' + svg(p[2]) + p[1] + '</' + H + '><p>' + esc(w[p[0]]) + '</p></section>';
      });
      s += '<section class="pole"><' + H + '>' + svg('glob') + 'W innych językach</' + H + '><p>' + w.in.map(esc).join(' · ') + '</p></section>';
      s += '</div>';
      if (w.zd.length) s += '<section class="zdr"><' + H + '>Zdrobnienia</' + H + '><p>' + w.zd.map(function (z) { return '<span>' + esc(z) + '</span>'; }).join('') + '</p><p class="mut small">Wołacz: <b>' + esc(w.wo) + '</b>, np. „' + (k ? 'Droga' : 'Drogi') + ' ' + esc(w.wo) + '”.</p></section>';
      s += '<div class="dod">';
      s += '<section class="mini num"><' + H + '>Liczba imienia: ' + num.ex + '</' + H + '><p><b>' + esc(lk[0]) + '.</b> ' + esc(lk[1]) + '</p>' +
        '<p class="mut small">Metoda pitagorejska: ' + num.litery.join(' ') + ', razem ' + num.suma + (num.suma !== num.ex ? ' → ' + num.ex : '') + '.</p>' +
        (num.su ? '<p>Samogłoski (' + num.su + '), czyli to, co w środku: ' + esc(DUSZA[num.su]) + '. Spółgłoski (' + num.pe + '), czyli pierwsze wrażenie: ' + esc(OSOB[num.pe] || '') + '.</p>' : '') + '</section>';
      s += '<section class="mini"><' + H + '>Popularność</' + H + '><p>' + esc(POP[w.pop]) + '</p></section>';
      s += '</div>';
      s += '<section class="zycz"><' + H + '>Życzenia imieninowe dla ' + (k ? 'niej' : 'niego') + '</' + H + '>' + zyczenia(w).map(function (z, i) { return '<div class="zy"><p>' + esc(z) + '</p><button type="button" class="kopiuj" data-t="' + esc(z) + '">Kopiuj</button></div>'; }).join('') + '</section>';
      s += '<div class="cta"><p>Liczba imienia to dopiero początek. Pełny portret liczbowy liczymy z imienia, nazwiska i daty urodzenia.</p><a class="btn" href="../wrozka/#numerologia">Twoja numerologia we Wróżce</a><a class="btn2" href="../wrozka/#tarot">Karta na dziś</a></div>';
      var pd = podobne(w);
      if (pd.length) s += '<section class="pod"><' + H + '>Inne imiona ' + (k ? 'żeńskie' : 'męskie') + ' o pochodzeniu ' + I.POCH[w.po].replace(/e$/, 'm') + '</' + H + '><p>' + pd.map(function (x) { return '<a href="' + x.id + '.html" data-n="' + esc(x.n) + '">' + esc(x.n) + '</a>'; }).join('') + '</p></section>';
      s += '</article>';
      return s;
    }

    // Imię spoza bazy: numerologia i podpowiedzi.
    function htmlNowe(r) {
      var n = r.n, num = numer(n), lk = LICZ[num.ex];
      var bliskie = klucze.map(function (x) { return { x: x, d: odl(norm(n), x.k) }; }).filter(function (y) { return y.d <= 3 && y.x.r === 0; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 6).map(function (y) { return y.x.w; });
      var s = '<article class="odp"><div class="glowa"><div><p class="typ">Imię spoza naszej bazy</p><p class="imie">' + esc(n) + '</p>';
      s += '<p class="kr">Opisu jeszcze nie mamy, ale liczbę imienia policzymy zawsze.</p></div></div>';
      if (lk) s += '<section class="mini num"><h2>Liczba imienia: ' + num.ex + '</h2><p><b>' + esc(lk[0]) + '.</b> ' + esc(lk[1]) + '</p><p class="mut small">Metoda pitagorejska: ' + num.litery.join(' ') + ', razem ' + num.suma + '.</p>' +
        (num.su ? '<p>Samogłoski (' + num.su + '), czyli to, co w środku: ' + esc(DUSZA[num.su]) + '. Spółgłoski (' + num.pe + '), czyli pierwsze wrażenie: ' + esc(OSOB[num.pe] || '') + '.</p>' : '') + '</section>';
      if (bliskie.length) s += '<section class="pod"><h2>Może chodzi o</h2><p>' + bliskie.map(function (x) { return '<a href="' + x.id + '.html" data-n="' + esc(x.n) + '">' + esc(x.n) + '</a>'; }).join('') + '</p></section>';
      s += '</article>';
      return s;
    }

    function htmlData(r, dzis) {
      var l = wDniu(r.d, r.m), dm = r.d + '.' + r.m;
      var nag = (r.rel === 'dzis' || r.rel === 'dzisiaj' ? 'Dziś, ' : r.rel === 'jutro' ? 'Jutro, ' : r.rel === 'pojutrze' ? 'Pojutrze, ' : r.rel === 'wczoraj' ? 'Wczoraj, ' : '') + dataTxt(dm);
      var s = '<article class="odp"><div class="glowa"><div><p class="typ">Imieniny</p><p class="imie">' + esc(nag) + '</p>';
      s += '<p class="kr">' + (l.length ? 'Imieniny obchodzą m.in.:' : 'W naszej bazie nikt nie obchodzi imienin tego dnia.') + '</p></div></div>';
      if (l.length) s += '<div class="lista-im">' + l.map(function (w) { return '<a href="' + w.id + '.html" data-n="' + esc(w.n) + '"><b>' + esc(w.n) + '</b><span>' + esc(w.zn) + '</span></a>'; }).join('') + '</div>';
      s += '<p class="mut small">Pokazujemy imiona z naszej bazy (' + lista.length + ' najpopularniejszych imion w Polsce). Pełny kalendarz zawiera także imiona rzadkie.</p></article>';
      return s;
    }

    return { rozpoznaj: rozpoznaj, podpowiedzi: podpowiedzi, html: html, htmlNowe: htmlNowe, htmlData: htmlData, wDniu: wDniu, najblizsze: najblizsze, zaTxt: zaTxt, dataTxt: dataTxt,
      numer: numer, zyczenia: zyczenia, lista: lista, poNazwie: poNazwie, esc: esc, norm: norm, MIES: MIES, MIES_M: MIES_M, POCH: I.POCH };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = Silnik; else root.IM = Silnik(root.IMIONA);
})(this);
