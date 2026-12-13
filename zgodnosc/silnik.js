// Silnik Zgodności w parze: rozpoznaje wpis (data urodzenia albo znak), liczy znaki, Księżyc, Wenus, Marsa i Merkurego
// (Astronomy Engine, jeśli jest), numerologię, zodiak chiński i liczbę imienia, a potem składa HTML wyniku.
// Wspólny dla przeglądarki (window.ZG) i dla zbuduj.mjs (module.exports).
(function (root) {
  function utworz(Z, A, IMI) {
    var MIES = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
    var MIES_R = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paz', 'lis', 'gru'];
    // granice znaków (dzień rozpoczęcia znaku w danym miesiącu), gdy nie znamy roku
    var GR = [[1, 20, 10], [2, 19, 11], [3, 21, 0], [4, 20, 1], [5, 21, 2], [6, 21, 3], [7, 23, 4], [8, 23, 5], [9, 23, 6], [10, 23, 7], [11, 22, 8], [12, 22, 9]];
    var ZN = Z.znaki;
    var FORMY = {};
    ZN.forEach(function (z) { [z.s, norm(z.n), norm(z.dop), norm(z.nar), norm(z.msc)].forEach(function (f) { FORMY[f] = z.i; }); });
    ['lwica', 'blizniak', 'blizniaczka', 'blizniacy', 'ryba', 'koziorozka', 'wodniczka', 'strzelczyni', 'skorpionica', 'baranica', 'rakowa', 'koziorozce', 'bliznietami'].forEach(function (f, k) {
      FORMY[f] = [4, 2, 2, 2, 11, 9, 10, 8, 7, 0, 3, 9, 2][k];
    });

    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function norm(s) {
      return String(s || '').toLowerCase().replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l').replace(/ń/g, 'n')
        .replace(/ó/g, 'o').replace(/ś/g, 's').replace(/[źż]/g, 'z').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
    }
    function red(n, mistrz) { while (n > 9 && !(mistrz && (n === 11 || n === 22 || n === 33))) n = String(n).split('').reduce(function (a, c) { return a + +c; }, 0); return n; }
    function klucz(i, j) { return i <= j ? ZN[i].s + '-' + ZN[j].s : ZN[j].s + '-' + ZN[i].s; }
    function para(i, j) { return Z.pary[klucz(i, j)]; }

    // ---------- rozpoznawanie wpisu ----------
    function znakZNazwy(t) {
      var n = norm(t); if (!n) return -1;
      if (FORMY[n] != null) return FORMY[n];
      if (n.length >= 3) for (var f in FORMY) if (f.indexOf(n) === 0) return FORMY[f];
      return -1;
    }
    function rok2(y) { if (y >= 100) return y; var teraz = new Date().getFullYear() % 100; return y <= teraz ? 2000 + y : 1900 + y; }
    function poprawna(d, m, y) {
      if (m < 1 || m > 12 || d < 1) return false;
      var dni = [31, (y && !(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))) ? 28 : 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
      return d <= dni && (!y || (y >= 1900 && y <= new Date().getFullYear()));
    }
    // zwraca {d,m,y?} albo {znak} albo null; bl = podpowiedź, co poprawić
    function rozpoznaj(txt) {
      var t = String(txt || '').trim(); if (!t) return null;
      var r = null, x;
      if ((x = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) r = { d: +x[3], m: +x[2], y: +x[1] };
      else if ((x = t.match(/^(\d{1,2})\s*[.\/\-, ]\s*(\d{1,2})(?:\s*[.\/\-, ]\s*(\d{2}|\d{4}))?\.?\s*(?:r\.?)?$/))) r = { d: +x[1], m: +x[2], y: x[3] ? rok2(+x[3]) : 0 };
      else if ((x = t.match(/^(\d{2})(\d{2})(\d{4})$/))) r = { d: +x[1], m: +x[2], y: +x[3] };
      else if ((x = t.match(/^(\d{1,2})\s*([a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+)\.?\s*(\d{4}|\d{2})?\s*(?:r\.?)?$/))) {
        var mn = norm(x[2]).slice(0, 3), m = MIES_R.indexOf(mn);
        if (m < 0 && /^[ivx]+$/i.test(x[2])) m = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'].indexOf(x[2].toLowerCase());
        if (m >= 0) r = { d: +x[1], m: m + 1, y: x[3] ? rok2(+x[3]) : 0 };
      }
      if (r) return poprawna(r.d, r.m, r.y) ? r : { bl: r.y && r.y > new Date().getFullYear() ? 'Ta data jest w przyszłości' : 'Nie ma takiej daty' };
      if (/^[\d.\s\/-]+$/.test(t)) return { bl: 'Wpisz datę w całości, np. 12.05.1990' };
      var z = znakZNazwy(t);
      if (z >= 0) return { znak: z };
      return { bl: 'Nie rozpoznaję. Wpisz datę, np. 12.05.1990, albo znak, np. Lew' };
    }

    // ---------- astronomia ----------
    function znakDnia(d, m) { var g = GR[m - 1]; return d >= g[1] ? g[2] : (g[2] + 11) % 12; }
    function dlug(body, t) {
      if (body === 'Moon') return A.EclipticGeoMoon(t).lon;
      if (body === 'Sun') return A.SunPosition(t).elon;
      return A.Ecliptic(A.GeoVector(body, t, true)).elon;
    }
    var zs = function (lon) { return Math.floor((((lon % 360) + 360) % 360) / 30); };
    // pozycje w dniu urodzenia: start i koniec doby czasu polskiego (przybliżenie UTC+1)
    function niebo(d, m, y) {
      if (!A || !y) return null;
      var t0 = new Date(Date.UTC(y, m - 1, d, -1, 0)), t1 = new Date(Date.UTC(y, m - 1, d, 22, 59)), tm = new Date(Date.UTC(y, m - 1, d, 11, 0));
      var o = {};
      ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'].forEach(function (b) {
        var a = zs(dlug(b, t0)), c = zs(dlug(b, t1)), s = zs(dlug(b, tm));
        o[b] = { z: s, alt: a !== c ? (s === a ? c : a) : -1 };
      });
      // rok chiński: od Li Chun (Słońce w 315°)
      var lc = A.SearchSunLongitude(315, new Date(Date.UTC(y, 0, 28)), 20);
      o.chRok = lc && tm < lc.date ? y - 1 : y;
      return o;
    }
    function drogaZycia(d, m, y) {
      return red(red(d, true) + red(m, true) + red(String(y).split('').reduce(function (a, c) { return a + +c; }, 0), true), true);
    }
    function liczbaImienia(n) { var s = norm(n); if (!s) return 0; return red(s.split('').reduce(function (a, c) { return a + ((c.charCodeAt(0) - 97) % 9) + 1; }, 0), true); }
    function imie(n) {
      var t = String(n || '').trim().split(/\s+/)[0]; if (!t) return null;
      var k = norm(t), w = IMI && IMI[k];
      return { n: t.charAt(0).toUpperCase() + t.slice(1), l: liczbaImienia(t), im: w ? { id: w[0], n: w[1], zn: w[2] } : null };
    }

    // ---------- osoba ----------
    function osoba(nazwa, txt, domyslna) {
      var r = rozpoznaj(txt); if (!r || r.bl) return null;
      var o = { imie: imie(nazwa), nazwa: (String(nazwa || '').trim().split(/\s+/)[0] || domyslna) };
      o.nazwa = o.nazwa.charAt(0).toUpperCase() + o.nazwa.slice(1);
      if (r.znak != null) { o.znak = r.znak; return o; }
      o.d = r.d; o.m = r.m; o.y = r.y;
      o.znak = znakDnia(r.d, r.m);
      var g = GR[r.m - 1];
      if (Math.abs(r.d - g[1]) <= 1 || (r.d === g[1] - 1)) o.granica = true;
      if (r.y) {
        o.droga = drogaZycia(r.d, r.m, r.y);
        var n = niebo(r.d, r.m, r.y);
        if (n) { o.n = n; o.znak = n.Sun.z; o.granica = n.Sun.alt >= 0; o.ch = ((n.chRok - 4) % 12 + 12) % 12; }
        else o.ch = ((((r.m < 2 || (r.m === 2 && r.d < 4)) ? r.y - 1 : r.y) - 4) % 12 + 12) % 12;
      }
      return o;
    }
    function kl(i, j) { var r = Math.abs(i - j); if (r > 6) r = 12 - r; return Z.KLASA[r]; }
    function srednia(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
    function nrel(a, b) {
      var x = a > 9 ? red(a) : a, y = b > 9 ? red(b) : b;
      if (x === y) return 'ta';
      if (Z.NGRUPA[x] === Z.NGRUPA[y]) return 'gr';
      var k = Math.min(x, y) + '-' + Math.max(x, y);
      return Z.NUZ.indexOf(k) >= 0 ? 'uz' : 'tr';
    }
    function chrel(a, b) {
      if (a === b) return 'ten';
      var r = Math.abs(a - b);
      if (r === 6) return 'chong';
      if (a % 4 === b % 4) return 'san';
      if ((a + b) % 12 === 1) return 'liu';
      if (Z.HAI.indexOf(Math.min(a, b) + '-' + Math.max(a, b)) >= 0) return 'hai';
      return 'neu';
    }

    // ---------- wynik ----------
    function wynik(a, b) {
      var p = para(a.znak, b.znak), sc = p.sc.slice();
      var w = { a: a, b: b, p: p, ogol: sc[0], bars: [['Uczucia', sc[1]], ['Namiętność', sc[2]], ['Rozmowa', sc[3]], ['Zaufanie', sc[4]]], dok: false, pl: [] };
      if (a.n && b.n) {
        w.dok = true;
        var ks = Z.PKT[kl(a.n.Moon.z, b.n.Moon.z)], sk1 = Z.PKT[kl(a.n.Sun.z, b.n.Moon.z)], sk2 = Z.PKT[kl(b.n.Sun.z, a.n.Moon.z)];
        var wm1 = Z.PKT[kl(a.n.Venus.z, b.n.Mars.z)], wm2 = Z.PKT[kl(b.n.Venus.z, a.n.Mars.z)], me = Z.PKT[kl(a.n.Mercury.z, b.n.Mercury.z)];
        var uc = srednia([ks, sk1, sk2]), wm = srednia([wm1, wm2]);
        w.nr = nrel(a.droga, b.droga); w.cr = chrel(a.ch, b.ch);
        var comp = 0.35 * uc + 0.25 * wm + 0.15 * me + 0.125 * Z.NREL[w.nr][0] + 0.125 * Z.CHREL[w.cr][0];
        w.ogol = Math.round(0.5 * sc[0] + 0.5 * comp);
        w.bars = [['Uczucia', Math.round(0.5 * sc[1] + 0.5 * uc)], ['Namiętność', Math.round(0.5 * sc[2] + 0.5 * wm)], ['Rozmowa', Math.round(0.5 * sc[3] + 0.5 * me)], ['Zaufanie', sc[4]]];
        // wybór relacji planet do opisu: Księżyce, mocniejsze ze Słońce–Księżyc, mocniejsze z Wenus–Mars, Merkury
        var skA = { kl: kl(a.n.Sun.z, b.n.Moon.z), kto: [a, b] }, skB = { kl: kl(b.n.Sun.z, a.n.Moon.z), kto: [b, a] };
        var wmA = { kl: kl(a.n.Venus.z, b.n.Mars.z), kto: [a, b] }, wmB = { kl: kl(b.n.Venus.z, a.n.Mars.z), kto: [b, a] };
        w.pl = [['ks', { kl: kl(a.n.Moon.z, b.n.Moon.z) }], ['sk', Z.PKT[skA.kl] >= Z.PKT[skB.kl] ? skA : skB], ['wm', Z.PKT[wmA.kl] >= Z.PKT[wmB.kl] ? wmA : wmB], ['me', { kl: kl(a.n.Mercury.z, b.n.Mercury.z) }]];
      }
      w.ogol = Math.max(20, Math.min(99, w.ogol));
      return w;
    }
    function etykieta(v) {
      return v >= 90 ? 'Para jak z gwiazd' : v >= 80 ? 'Bardzo dobra para' : v >= 70 ? 'Dobra para' : v >= 60 ? 'Para z potencjałem' : v >= 50 ? 'Para, która wymaga pracy' : 'Trudne, ale pouczające połączenie';
    }
    function pierscien(v, r) {
      r = r || 70; var o = 2 * Math.PI * r, s = r + 14;
      return '<svg class="ring" viewBox="0 0 ' + 2 * s + ' ' + 2 * s + '" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb3c1"/><stop offset="1" stop-color="#f4cf7a"/></linearGradient></defs>' +
        '<circle cx="' + s + '" cy="' + s + '" r="' + r + '" fill="none" stroke="#3a2348" stroke-width="12"/>' +
        '<circle cx="' + s + '" cy="' + s + '" r="' + r + '" fill="none" stroke="url(#rg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (o * v / 100).toFixed(1) + ' ' + o.toFixed(1) + '" transform="rotate(-90 ' + s + ' ' + s + ')"/></svg>';
    }
    function paski(bars) {
      return '<div class="paski">' + bars.map(function (b) { return '<div class="pasek"><span>' + b[0] + '</span><i><b style="width:' + b[1] + '%"></b></i><em>' + b[1] + '%</em></div>'; }).join('') + '</div>';
    }
    function dataTxt(o) { return o.d + ' ' + MIES[o.m - 1] + (o.y ? ' ' + o.y : ''); }
    function urlPary(i, j) { return klucz(i, j) + '.html'; }
    function relZnakow(i, j) { var r = Math.abs(i - j); if (r > 6) r = 12 - r; return Z.REL[r]; }
    function zyw(i, j) { var e = [ZN[i].el, ZN[j].el].sort(function (x, y) { return ['ogień', 'ziemia', 'powietrze', 'woda'].indexOf(x) - ['ogień', 'ziemia', 'powietrze', 'woda'].indexOf(y); }); return Z.ZYW[e[0] + '+' + e[1]]; }

    // opis pary znaków (wspólny dla strony pary i wyniku)
    function opisPary(i, j, H, pre) {
      var p = para(i, j), A_ = ZN[i], B_ = ZN[j];
      H = H || 'h3';
      var s = '<div class="opis">' + (pre || '') + '<p class="lead2">' + esc(p.op) + '</p>' +
        '<div class="pola">' +
        '<div class="pole"><' + H + '><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>Miłość i bliskość</' + H + '><p>' + esc(p.mi) + '</p></div>' +
        '<div class="pole"><' + H + '><svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6v8H4z M10 19v-5h4v5"/></svg>Codzienność i kłótnie</' + H + '><p>' + esc(p.co) + '</p></div>' +
        '<div class="pole"><' + H + '><svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c0-3 2.5-5 5-5s5 2 5 5M11 19c0-3 2.5-5 5-5s5 2 5 5"/></svg>Przyjaźń i praca</' + H + '><p>' + esc(p.pr) + '</p></div>' +
        '<div class="pole"><' + H + '><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>Żywioły i układ znaków</' + H + '><p>' + esc(zyw(i, j)) + ' ' + esc(relZnakow(i, j)[1]) + '</p></div>' +
        '</div>' +
        '<div class="pm"><div class="plus"><' + H + '>Co was łączy</' + H + '><ul>' + p.plus.map(function (x) { return '<li>' + esc(cap(x)) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="minus"><' + H + '>Nad czym pracować</' + H + '><ul>' + p.minus.map(function (x) { return '<li>' + esc(cap(x)) + '</li>'; }).join('') + '</ul></div></div>' +
        '<div class="rada"><' + H + '>Rada dla was</' + H + '><p>' + esc(p.rada) + '</p></div></div>';
      return s;
    }

    // podpis relacji planet: kto ma którą planetę w jakim znaku
    var PLN = { ks: ['Moon', 'Moon', 'Księżyc', 'Księżyc'], sk: ['Sun', 'Moon', 'Słońce', 'Księżyc'], wm: ['Venus', 'Mars', 'Wenus', 'Mars'], me: ['Mercury', 'Mercury', 'Merkury', 'Merkury'] };
    function plPodpis(k, x, a, b) {
      var q = PLN[k], o1 = x.kto ? x.kto[0] : a, o2 = x.kto ? x.kto[1] : b;
      return esc(o1.nazwa) + ': ' + q[2] + ' w ' + ZN[o1.n[q[0]].z].msc + ' · ' + esc(o2.nazwa) + ': ' + q[3] + ' w ' + ZN[o2.n[q[1]].z].msc;
    }

    function html(w, opt) {
      opt = opt || {};
      var a = w.a, b = w.b, A_ = ZN[a.znak], B_ = ZN[b.znak];
      var s = '<article class="wynik">';
      s += '<div class="glowa">' +
        '<div class="osoby"><div class="os"><span class="gl">' + A_.g + '</span><b>' + esc(a.nazwa) + '</b><span>' + A_.n + (a.d ? ', ' + dataTxt(a) : '') + '</span></div>' +
        '<div class="serce" aria-hidden="true">♥&#xFE0E;</div>' +
        '<div class="os"><span class="gl">' + B_.g + '</span><b>' + esc(b.nazwa) + '</b><span>' + B_.n + (b.d ? ', ' + dataTxt(b) : '') + '</span></div></div>' +
        '<div class="ocena"><div class="pr">' + pierscien(w.ogol) + '<div class="proc"><b>' + w.ogol + '%</b><span>zgodności</span></div></div>' +
        '<div class="ocena-t"><p class="typ">' + etykieta(w.ogol) + (w.dok ? ' · wynik z dat urodzenia' : ' · wynik dla znaków') + '</p><h2 class="kr">' + esc(w.p.kr) + '</h2>' + paski(w.bars) + '</div></div></div>';
      // najważniejsze w trzech punktach
      s += '<div class="naj"><div><b>Najmocniejsze</b><span>' + esc(cap(w.p.plus[0])) + '</span></div><div><b>Uważajcie na</b><span>' + esc(cap(w.p.minus[0])) + '</span></div><div><b>Rada</b><span>' + esc(w.p.rada) + '</span></div></div>';
      if (opt.akcje) s += opt.akcje;
      if (w.dok) {
        s += '<section class="niebo"><h2>Co mówią wasze daty urodzenia</h2><p class="mut small">Położenia Słońca, Księżyca, Merkurego, Wenus i Marsa w dniu urodzenia, liczone astronomicznie.</p><div class="dwie">';
        [a, b].forEach(function (o) {
          var n = o.n, alt = function (x) { return x.alt >= 0 ? ' <span class="alt">albo ' + ZN[x.alt].n + ', zależnie od godziny</span>' : ''; };
          s += '<div class="karta"><h3>' + esc(o.nazwa) + '</h3><ul class="pl">' +
            '<li><i>☉</i><div><b>Słońce w ' + ZN[n.Sun.z].msc + '</b>' + alt(n.Sun) + '<span>' + ZN[n.Sun.z].n + ': w związku daje ' + ZN[n.Sun.z].daje + '.</span></div></li>' +
            '<li><i>☽</i><div><b>Księżyc w ' + ZN[n.Moon.z].msc + '</b>' + alt(n.Moon) + '<span>Emocjonalnie ' + Z.KS[n.Moon.z] + '.</span></div></li>' +
            '<li><i>♀</i><div><b>Wenus w ' + ZN[n.Venus.z].msc + '</b><span>' + cap(Z.WE[n.Venus.z]) + '.</span></div></li>' +
            '<li><i>♂</i><div><b>Mars w ' + ZN[n.Mars.z].msc + '</b><span>' + cap(Z.MA[n.Mars.z]) + '.</span></div></li>' +
            '</ul></div>';
        });
        s += '</div><div class="pola">';
        var IK = { ks: '☽', sk: '☉', wm: '♀', me: '☿' };
        w.pl.forEach(function (x) {
          var k = x[0], r = x[1];
          s += '<div class="pole"><h3><span class="ik">' + IK[k] + '</span>' + Z.PR[k].t + '<em class="kl kl-' + r.kl + '">' + Z.PKT[r.kl] + '%</em></h3><p class="podpis">' + plPodpis(k, r, a, b) + '</p><p>' + Z.PR[k][r.kl] + '</p></div>';
        });
        s += '</div></section>';
        // numerologia i zodiak chiński
        var nr = Z.NREL[w.nr], cr = Z.CHREL[w.cr], CA = Z.CH[a.ch], CB = Z.CH[b.ch];
        s += '<section class="dwie dod">' +
          '<div class="karta"><h3>Numerologia: drogi życia ' + a.droga + ' i ' + b.droga + '</h3><p class="small"><b>' + esc(a.nazwa) + ', ' + a.droga + ' (' + Z.DROGA[a.droga][0] + ').</b> ' + Z.DROGA[a.droga][1] + '</p><p class="small"><b>' + esc(b.nazwa) + ', ' + b.droga + ' (' + Z.DROGA[b.droga][0] + ').</b> ' + Z.DROGA[b.droga][1] + '</p><p>' + nr[1] + '</p></div>' +
          '<div class="karta"><h3>Zodiak chiński: ' + CA[0] + ' i ' + CB[0] + '</h3><p class="typ">' + cr[1] + '</p><p>' + cr[2] + '</p><p class="small"><a href="../horoskop/2027/chinski/' + CA[1] + '.html">' + CA[0] + ' w 2027</a>' + (CA[1] !== CB[1] ? ' · <a href="../horoskop/2027/chinski/' + CB[1] + '.html">' + CB[0] + ' w 2027</a>' : '') + '</p></div></section>';
      } else if (!opt.bezZachety) {
        s += '<div class="zacheta"><b>Chcesz dokładniej?</b> Wpisz pełne daty urodzenia (z rokiem). Policzymy wasze Księżyce, Wenus, Marsa, numerologię i zodiak chiński, a wynik będzie tylko wasz, nie dla wszystkich par tych znaków.</div>';
      }
      if (a.granica || b.granica) s += '<p class="small mut">' + [a, b].filter(function (o) { return o.granica; }).map(function (o) { return esc(o.nazwa) + ': urodziny na granicy znaków' + (o.y ? '' : ', dopisz rok, a sprawdzimy znak dokładnie'); }).join('. ') + '.</p>';
      // imiona
      if (a.imie && b.imie) {
        var ia = a.imie, ib = b.imie, ir = Z.NREL[nrel(ia.l, ib.l)];
        var im = function (x) { return x.im ? '<a href="../imiona/' + x.im.id + '.html">' + esc(x.im.n) + '</a> znaczy „' + esc(x.im.zn) + '”' : esc(x.n); };
        s += '<section class="karta imiona"><h3>Wasze imiona: liczby ' + ia.l + ' i ' + ib.l + '</h3><p>' + im(ia) + ', ' + im(ib) + '. ' + ir[1] + '</p></section>';
      }
      // opis pary
      s += '<section class="para"><h2>' + A_.n + ' i ' + B_.n + ': opis pary</h2>' + opisPary(a.znak, b.znak, 'h3') +
        '<p class="small"><a href="' + urlPary(a.znak, b.znak) + '">Stała strona: ' + A_.n + ' i ' + B_.n + '</a> · <a href="' + A_.s + '.html">' + A_.n + ' w miłości</a>' + (a.znak !== b.znak ? ' · <a href="' + B_.s + '.html">' + B_.n + ' w miłości</a>' : '') + '</p></section>';
      s += '</article>';
      return s;
    }

    // najlepsze dopasowania znaku
    function ranking(i) {
      return ZN.map(function (z) { return { z: z, p: para(i, z.i) }; }).sort(function (x, y) { return y.p.sc[0] - x.p.sc[0]; });
    }

    return { Z: Z, esc: esc, norm: norm, rozpoznaj: rozpoznaj, osoba: osoba, wynik: wynik, html: html, opisPary: opisPary, para: para, klucz: klucz, urlPary: urlPary,
      pierscien: pierscien, paski: paski, etykieta: etykieta, ranking: ranking, zyw: zyw, relZnakow: relZnakow, dataTxt: dataTxt, znakZNazwy: znakZNazwy };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = utworz;
  else root.ZG = utworz(root.Z, root.Astronomy, root.IMI);
})(this);
