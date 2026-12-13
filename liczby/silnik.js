// Silnik działu „Godziny lustrzane i liczby anielskie”: rozpoznaje wpis, składa odczyt i HTML odpowiedzi.
// Wspólny dla przeglądarki (window.LS) i dla zbuduj.mjs (module.exports). Wymaga danych L (dane.js).
(function (root) {
  var ARKANA = [
    ['Głupiec', 'odwaga nowego początku i zaufanie do drogi'], ['Mag', 'sprawczość: masz wszystko, czego trzeba, żeby zacząć'],
    ['Kapłanka', 'intuicja, cisza i wiedza, która przychodzi od środka'], ['Cesarzowa', 'obfitość, płodność pomysłów i czułość'],
    ['Cesarz', 'porządek, odpowiedzialność i stabilne fundamenty'], ['Kapłan', 'mądra rada, tradycja i wartości'],
    ['Kochankowie', 'wybór serca i ważna relacja'], ['Rydwan', 'determinacja i ruch naprzód'],
    ['Siła', 'łagodna siła, cierpliwość i panowanie nad emocjami'], ['Pustelnik', 'wyciszenie, refleksja i własne światło'],
    ['Koło Fortuny', 'zwrot losu i nowy obrót spraw'], ['Sprawiedliwość', 'uczciwość, decyzja i równowaga'],
    ['Wisielec', 'pauza, nowa perspektywa i odpuszczenie'], ['Śmierć', 'przemiana: coś się kończy, by mogło przyjść nowe'],
    ['Umiarkowanie', 'złoty środek, cierpliwość i uzdrowienie'], ['Diabeł', 'pokusy i przywiązania, z których można się uwolnić'],
    ['Wieża', 'nagła prawda, która burzy to, co chwiejne'], ['Gwiazda', 'nadzieja, natchnienie i spokój po burzy'],
    ['Księżyc', 'przeczucia, sny i niejasności do rozjaśnienia'], ['Słońce', 'radość, sukces i jasność'],
    ['Sąd Ostateczny', 'przebudzenie, podsumowanie i wezwanie do zmiany'], ['Świat', 'spełnienie, pełnia i domknięcie cyklu']];
  var UN = ['zaczynania czegoś nowego w pośpiechu, bez planu', 'czarnych myśli i mówienia o sobie źle', 'udowadniania racji za wszelką cenę',
    'rozpraszania się na zbyt wiele spraw', 'sztywności i perfekcjonizmu', 'decyzji z impulsu, których nie da się cofnąć',
    'poświęcania się aż do wyczerpania', 'zagłuszania intuicji cudzymi opiniami', 'liczenia wszystkiego wyłącznie w pieniądzach',
    'kurczowego trzymania się tego, co się skończyło'];
  var PY = ['Co bym zaczął lub zaczęła, gdybym miał lub miała czystą kartę?', 'O czym myślę najczęściej i czy chcę, żeby to się spełniło?',
    'Z kim mógłbym lub mogłabym zrobić to razem?', 'Co chcę powiedzieć, a ciągle przemilczam?', 'Na czym mogę się oprzeć?',
    'Na jaką zmianę jestem już gotowy lub gotowa?', 'Czy dbam o siebie tak, jak dbam o innych?', 'Co podpowiada mi intuicja?',
    'Na co zasługuję i czy umiem o to poprosić?', 'Co muszę puścić, żeby zrobić miejsce na nowe?'];
  var DU = ['Cisza i pustka nie są stratą, tylko miejscem na nowe.', 'Jesteś współtwórcą lub współtwórczynią tego, co cię spotyka.',
    'Odpowiedź przyjdzie przez drugiego człowieka.', 'Radość jest formą wdzięczności.', 'Masz wsparcie, którego nie widzisz.',
    'Zmiana jest nauczycielem, nie karą.', 'Troska o innych zaczyna się od troski o siebie.', 'Twoja intuicja jest teraz wyostrzona.',
    'To, co dajesz, wraca.', 'Każde zakończenie robi miejsce.'];
  var RAZY = ['', 'raz', 'dwa razy', 'trzy razy', 'cztery razy', 'pięć razy', 'sześć razy', 'siedem razy', 'osiem razy', 'dziewięć razy', 'dziesięć razy', 'jedenaście razy', 'dwanaście razy'];
  var PORY = [
    [0, 5, 'Noc', 'Godzina zobaczona w nocy dotyczy spraw ukrytych: snów, lęków i tego, co czujesz, gdy nikt nie patrzy. Nie podejmuj teraz decyzji, tylko zapisz myśl i wróć do niej rano.'],
    [6, 11, 'Rano', 'Godzina zobaczona rano jest jak motto na cały dzień. Weź z niej jedną radę i zastosuj ją, zanim dzień cię pochłonie.'],
    [12, 17, 'Dzień', 'Godzina zobaczona w środku dnia dotyczy spraw praktycznych: pracy, rozmów i decyzji, które właśnie podejmujesz.'],
    [18, 23, 'Wieczór', 'Godzina zobaczona wieczorem pomaga podsumować dzień. Zastanów się, co się dziś wydarzyło i czego cię to nauczyło.']];
  var DUZE = { 11: 'liczba mistrzowska intuicji i przebudzenia', 22: 'liczba mistrzowska Budowniczego', 33: 'liczba mistrzowska Nauczyciela' };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function suma(d) { var s = 0; for (var i = 0; i < d.length; i++) s += +d[i]; return s; }
  function redukuj(n) { while (n > 9 && !DUZE[n]) n = suma(String(n)); return n; }
  function jedna(n) { while (n > 9) n = suma(String(n)); return n; }
  function arkan(s) { while (s > 21) s = suma(String(s)); return s; }

  function Silnik(L) {
    var mapa = {};
    L.wpisy.forEach(function (w) {
      w.godz = /:/.test(w.k); w.d = w.k.replace(':', '');
      w.id = w.k.replace(':', '-'); mapa[w.k] = w;
    });
    // co wpis „pokrywa”: godzina 11:11 odpowiada też liczbie 1111
    var poCyfrach = {};
    L.wpisy.forEach(function (w) { if (!poCyfrach[w.d] || w.godz) poCyfrach[w.d] = w; });

    function typGodziny(hh, mm) {
      var a = pad(hh), b = pad(mm);
      if (a === b && a[0] === a[1]) return 'godzina lustrzana: cztery takie same cyfry';
      if (a === b) return 'godzina lustrzana podwójna';
      if (a === b[1] + b[0]) return 'godzina lustrzana odwrócona';
      if (a + b === '1234' || a + b === '0123' || a + b === '2345') return 'godzina kolejnych cyfr';
      if (a[0] === a[1] && b[0] === b[1]) return 'godzina z parami cyfr';
      return 'godzina z zegara';
    }
    function typLiczby(d) {
      if (/^(\d)\1+$/.test(d)) return d.length === 2 && DUZE[+d] ? 'liczba mistrzowska' : 'liczba anielska: ' + ['', '', 'dwa razy', 'trzy razy', 'cztery razy', 'pięć razy', 'wiele razy'][Math.min(d.length, 6)] + ' ta sama cyfra';
      if (d.length > 2 && d === d.split('').reverse().join('')) return 'liczba anielska lustrzana';
      if (/^(\d\d)\1+$/.test(d)) return 'liczba anielska: powtórzona para cyfr';
      if (d.length > 2 && ('0123456789'.indexOf(d) >= 0 || '9876543210'.indexOf(d) >= 0)) return 'liczba kolejnych cyfr';
      return 'liczba';
    }

    // Rozpoznaje to, co wpisano. Zwraca {k, godz, hh, mm, d} albo null.
    function rozpoznaj(q) {
      q = String(q || '').toLowerCase().replace(/godz(ina|\.)?|liczba|anielska|lustrzana|znaczenie|co znaczy|widzę|widze/g, ' ').trim();
      var m = q.match(/^\D*(\d{1,2})\s*[:.,;h\-\s]\s*(\d{2})\D*$/);
      if (m && +m[1] < 24 && +m[2] < 60) return { k: pad(+m[1]) + ':' + m[2], godz: true, hh: +m[1], mm: +m[2], d: pad(+m[1]) + m[2] };
      var d = q.replace(/\D/g, '');
      if (!d) return null;
      d = d.slice(0, 12);
      var w = poCyfrach[d];
      if (w) return w.godz ? { k: w.k, godz: true, hh: +w.d.slice(0, 2), mm: +w.d.slice(2), d: w.d } : { k: d, godz: false, d: d };
      if (d.length === 4 && +d.slice(0, 2) < 24 && +d.slice(2) < 60 && /^(\d\d)\1$|^(\d)(\d)\3\2$/.test(d)) return { k: d.slice(0, 2) + ':' + d.slice(2), godz: true, hh: +d.slice(0, 2), mm: +d.slice(2), d: d };
      return { k: d, godz: false, d: d };
    }

    // Odczyt dla dowolnej liczby spoza bazy, złożony ze znaczeń cyfr.
    function zloz(r) {
      var licz = {}; r.d.split('').forEach(function (c) { licz[c] = (licz[c] || 0) + 1; });
      var kol = Object.keys(licz).sort(function (a, b) { return licz[b] - licz[a] || r.d.indexOf(a) - r.d.indexOf(b); });
      var A = L.cyfry[kol[0]], B = kol[1] != null ? L.cyfry[kol[1]] : null, R = L.cyfry[jedna(suma(r.d))];
      var mocna = licz[kol[0]] > 1;
      var kr = B ? cap(A.temat) + ', a do tego ' + B.temat + '.' : cap(A.temat) + (mocna ? ' w wyraźnie wzmocnionej postaci.' : '.');
      var pz = A.opis + (B ? ' Obok niej pojawia się ' + B.n + ': ' + B.opis.charAt(0).toLowerCase() + B.opis.slice(1) : '') +
        (mocna ? ' Cyfra ' + A.n + ' powtarza się ' + RAZY[licz[kol[0]]] + ', więc jej przesłanie jest wyraźnie wzmocnione.' : '');
      return {
        k: r.k, zlozony: true, kr: kr, pz: pz,
        mi: A.mi + (B ? ' ' + B.mi : ''), pr: A.pr + (B ? ' ' + B.pr : ''), pi: A.pi + (B ? ' ' + B.pi : ''),
        du: 'Suma cyfr prowadzi do ' + R.n + ', czyli: ' + R.temat + '. ' + DU[R.n],
        zr: [A.zr, B ? B.zr : R.zr, R !== A ? R.zr : 'Zapisz, gdzie i kiedy zobaczyłeś lub zobaczyłaś tę liczbę.'].filter(function (x, i, a) { return a.indexOf(x) === i; }),
        un: 'Unikaj ' + UN[A.n] + '.', py: PY[A.n]
      };
    }

    function odczyt(q) {
      var r = typeof q === 'string' ? rozpoznaj(q) : q;
      if (!r) return null;
      var w = mapa[r.k] || zloz(r);
      var s = suma(r.d), red = redukuj(s), ark = arkan(s);
      var o = {
        k: r.k, godz: r.godz, d: r.d, w: w, znany: !!mapa[r.k], id: (mapa[r.k] || {}).id,
        typ: r.godz ? typGodziny(r.hh, r.mm) : typLiczby(r.d),
        num: { s: s, red: red, duza: DUZE[red] || '', c: L.cyfry[jedna(red)] },
        tarot: { n: ark, nazwa: ARKANA[ark][0], opis: ARKANA[ark][1] },
        cyfry: r.d.split('').filter(function (c, i, a) { return a.indexOf(c) === i; }).map(function (c) { return L.cyfry[c]; })
      };
      if (r.godz) {
        var p = PORY.filter(function (x) { return r.hh >= x[0] && r.hh <= x[1]; })[0]; o.pora = { n: p[2], t: p[3] };
        var lus = pad(r.mm) + ':' + pad(r.hh);
        if (+lus.slice(0, 2) < 24 && +lus.slice(3) < 60 && lus !== r.k && mapa[lus]) o.para = mapa[lus];
      }
      o.podobne = podobne(o);
      return o;
    }

    function podobne(o) {
      var moje = o.d.split('').filter(function (c, i, a) { return a.indexOf(c) === i; });
      var wyn = L.wpisy.filter(function (w) { return w.k !== o.k; }).map(function (w, i) {
        var wsp = moje.filter(function (c) { return w.d.indexOf(c) >= 0; }).length;
        var jego = w.d.split('').filter(function (c, j, a) { return a.indexOf(c) === j; }).length;
        return { w: w, s: wsp * 3 - (jego - wsp) + (w.godz === o.godz ? 1 : 0), i: i };
      }).filter(function (x) { return x.s > 2; });
      wyn.sort(function (a, b) { return b.s - a.s || a.i - b.i; });
      return wyn.slice(0, 12).map(function (x) { return x.w; });
    }

    // Najbliższa godzina lustrzana od podanej daty (w tym bieżąca minuta).
    function nastepna(t) {
      var m0 = t.getHours() * 60 + t.getMinutes();
      for (var i = 0; i < 1440; i++) { var m = (m0 + i) % 1440, k = pad(Math.floor(m / 60)) + ':' + pad(m % 60); if (mapa[k]) return { k: k, za: i, w: mapa[k] }; }
    }

    function podpowiedzi(q, n) {
      var d = String(q || '').replace(/\D/g, ''); if (!d) return [];
      var a = L.wpisy.filter(function (w) { return w.d.indexOf(d) === 0; });
      var b = L.wpisy.filter(function (w) { return w.d.indexOf(d) > 0; });
      return a.concat(b).sort(function (x, y) { return (x.d.indexOf(d) - y.d.indexOf(d)) || (x.d.length - y.d.length); }).slice(0, n || 6);
    }

    // HTML odpowiedzi (ten sam na stronie głównej i na stronach stałych).
    function html(o, opt) {
      opt = opt || {};
      var w = o.w, H = opt.h || 'h2';
      var naz = o.godz ? 'Godzina ' + o.k : 'Liczba ' + o.k;
      var s = '<article class="odp">';
      s += '<div class="glowa"><div class="cyf' + (o.k.length > 6 ? ' dl' : '') + '">' + esc(o.k) + '</div><div>';
      s += '<p class="typ">' + esc(cap(o.typ)) + (o.godz && /^(\d)\1(\d)\2$|^(\d\d)\3$/.test(o.d) ? ' · także liczba ' + o.d : '') + '</p>';
      s += (opt.h1 ? '<h1 class="kr">' : '<p class="kr">') + esc(w.kr) + (opt.h1 ? '</h1>' : '</p>') + '</div></div>';
      s += '<p class="pz">' + esc(w.pz) + '</p>';
      s += '<div class="pola">';
      [['mi', 'Miłość', 'serce'], ['pr', 'Praca', 'teczka'], ['pi', 'Pieniądze', 'moneta'], ['du', 'Duchowo', 'gwiazda']].forEach(function (p) {
        s += '<section class="pole ' + p[0] + '"><' + H + '>' + ikona(p[2]) + p[1] + '</' + H + '><p>' + esc(w[p[0]]) + '</p></section>';
      });
      s += '</div>';
      s += '<section class="zrob"><' + H + '>Co zrobić teraz</' + H + '><ol>' + w.zr.map(function (z) { return '<li>' + esc(z) + '</li>'; }).join('') + '</ol>';
      s += '<p class="un"><b>Czego unikać:</b> ' + esc(w.un.replace(/^Unikaj /, '').replace(/^./, function (c) { return c.toUpperCase(); })) + '</p></section>';
      s += '<p class="pyt">' + esc(w.py) + '</p>';
      s += '<div class="dod">';
      s += '<section class="mini"><' + H + '>Numerologia</' + H + '><p>Suma cyfr: ' + o.d.split('').join(' + ') + ' = <b>' + o.num.s + '</b>' + (o.num.s !== o.num.red ? ', po zredukowaniu <b>' + o.num.red + '</b>' : '') + '. ' +
        (o.num.duza ? cap(o.num.duza) + ', a po dalszym zsumowaniu ' + o.num.c.n + ': ' : 'Cyfra ' + o.num.c.n + ' oznacza ') + esc(o.num.c.temat) + '.</p></section>';
      s += '<section class="mini"><' + H + '>Karta tarota</' + H + '><p>Suma ' + o.num.s + ' prowadzi do arkanu <b>' + ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'][o.tarot.n] + ' ' + esc(o.tarot.nazwa) + '</b>: ' + esc(o.tarot.opis) + '.</p><p><a href="../wrozka/#tarot">Wylosuj kartę dla siebie we Wróżce</a></p></section>';
      if (o.pora) s += '<section class="mini"><' + H + '>' + o.pora.n + '</' + H + '><p>' + esc(o.pora.t) + '</p></section>';
      if (o.para) s += '<section class="mini"><' + H + '>Lustrzana para</' + H + '><p>Odwrotnością tej godziny jest <a href="' + o.para.id + '.html">' + o.para.k + '</a>: ' + esc(o.para.kr.charAt(0).toLowerCase() + o.para.kr.slice(1)) + '</p></section>';
      s += '</div>';
      s += '<section class="sklad"><' + H + '>Z czego się składa</' + H + '><ul>' + o.cyfry.map(function (c) { return '<li><span class="kulka">' + c.n + '</span><span><b>' + cap(c.temat) + '.</b> ' + esc(c.opis) + '</span></li>'; }).join('') + '</ul></section>';
      s += '<div class="cta"><p>Chcesz wiedzieć więcej o swojej sytuacji? Zadaj pytanie kartom.</p><a class="btn" href="../wrozka/#tarot">Rozkład tarota</a><a class="btn2" href="../wrozka/#numerologia">Twoja liczba z daty urodzenia</a></div>';
      if (o.podobne.length) s += '<section class="pod"><' + H + '>Podobne</' + H + '><p>' + o.podobne.map(function (x) { return '<a href="' + x.id + '.html">' + x.k + '</a>'; }).join('') + '</p></section>';
      s += '</article>';
      return s;
    }
    function ikona(n) {
      var p = { serce: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z', teczka: 'M4 8h16v11H4zM9 8V5h6v3', moneta: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v10m-3-7.5c0-1.4 1.3-2 3-2s3 .6 3 2-1.3 2-3 2-3 .6-3 2 1.3 2 3 2 3-.6 3-2', gwiazda: 'M12 3l2.5 6 6.5.5-5 4.2 1.6 6.3L12 16.6 6.4 20l1.6-6.3-5-4.2 6.5-.5z' }[n];
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
    }

    return { rozpoznaj: rozpoznaj, odczyt: odczyt, nastepna: nastepna, podpowiedzi: podpowiedzi, html: html, mapa: mapa, wpisy: L.wpisy, esc: esc, pad: pad };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = Silnik; else root.LS = Silnik(root.LICZBY);
})(this);
