/* Kalendarz księżycowy – silnik wspólny dla przeglądarki i generatora stron (node zbuduj.mjs).
   Obliczenia: Astronomy Engine (MIT, Don Cross). Wszystkie teksty autorskie.
   Czas: zawsze polski (Europe/Warsaw), niezależnie od strefy urządzenia. */
(function (G) {
  'use strict';
  const A = G.Astronomy;
  const TZ = 'Europe/Warsaw';
  const J2000 = Date.UTC(2000, 0, 1, 12);
  const T = ms => A.MakeTime((ms - J2000) / 864e5);
  const MS = t => J2000 + t.ut * 864e5;

  // ---------- czas polski ----------
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
  function parts(ms) { const o = {}; for (const p of fmt.formatToParts(new Date(ms))) o[p.type] = +p.value || 0; return o; }
  function off(ms) { const p = parts(ms); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000; }
  // chwila (UTC ms) odpowiadająca polskiej dacie i godzinie
  function utc(y, m, d, h = 0, mi = 0) { const L = Date.UTC(y, m - 1, d, h, mi); let u = L - off(L); u = L - off(u); return u; }
  function lok(ms) { const p = parts(ms); return { y: p.year, m: p.month, d: p.day, h: p.hour, mi: p.minute, wd: new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() }; }
  const hhmm = ms => { const p = lok(ms); return p.h + ':' + String(p.mi).padStart(2, '0'); };
  const dniMies = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

  // ---------- słowniki ----------
  const MN = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
  const MG = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  const MSLUG = ['styczen', 'luty', 'marzec', 'kwiecien', 'maj', 'czerwiec', 'lipiec', 'sierpien', 'wrzesien', 'pazdziernik', 'listopad', 'grudzien'];
  const DT = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
  const DK = ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'];
  const ZN = [
    { n: 'Baran', w: 'w Baranie', g: 'Barana', s: '♈', el: 0 }, { n: 'Byk', w: 'w Byku', g: 'Byka', s: '♉', el: 1 }, { n: 'Bliźnięta', w: 'w Bliźniętach', g: 'Bliźniąt', s: '♊', el: 2 },
    { n: 'Rak', w: 'w Raku', g: 'Raka', s: '♋', el: 3 }, { n: 'Lew', w: 'w Lwie', g: 'Lwa', s: '♌', el: 0 }, { n: 'Panna', w: 'w Pannie', g: 'Panny', s: '♍', el: 1 },
    { n: 'Waga', w: 'w Wadze', g: 'Wagi', s: '♎', el: 2 }, { n: 'Skorpion', w: 'w Skorpionie', g: 'Skorpiona', s: '♏', el: 3 }, { n: 'Strzelec', w: 'w Strzelcu', g: 'Strzelca', s: '♐', el: 0 },
    { n: 'Koziorożec', w: 'w Koziorożcu', g: 'Koziorożca', s: '♑', el: 1 }, { n: 'Wodnik', w: 'w Wodniku', g: 'Wodnika', s: '♒', el: 2 }, { n: 'Ryby', w: 'w Rybach', g: 'Ryb', s: '♓', el: 3 }];
  const ZSLUG = ['baran', 'byk', 'bliznieta', 'rak', 'lew', 'panna', 'waga', 'skorpion', 'strzelec', 'koziorozec', 'wodnik', 'ryby'];
  const ELEM = ['ogień', 'ziemia', 'powietrze', 'woda'];
  // typ dnia w ogrodzie wg żywiołu znaku
  const TYP = [
    { id: 'owoc', n: 'Dzień owocu', k: 'owocu', ik: '🍅', co: 'rośliny, z których zbieramy owoce i nasiona', ex: 'pomidory, ogórki, papryka, cukinia, dynia, fasola, groch, kukurydza, truskawki, krzewy i drzewa owocowe' },
    { id: 'korzen', n: 'Dzień korzenia', k: 'korzenia', ik: '🥕', co: 'warzywa korzeniowe i bulwy', ex: 'marchew, buraki, pietruszka, seler, rzodkiewka, cebula, czosnek, ziemniaki' },
    { id: 'kwiat', n: 'Dzień kwiatu', k: 'kwiatu', ik: '🌸', co: 'kwiaty i warzywa kwiatostanowe', ex: 'kwiaty jednoroczne i byliny, cebulki kwiatowe, róże, brokuł, kalafior, zioła zbierane w czasie kwitnienia' },
    { id: 'lisc', n: 'Dzień liścia', k: 'liścia', ik: '🥬', co: 'warzywa liściowe i trawnik', ex: 'sałata, szpinak, kapusta, jarmuż, por, szczypiorek, natka, bazylia, trawnik' }];
  const SYM = i => ZN[i].s + '︎';

  // ---------- fazy ----------
  // klucz fazy dnia: now, sierp+, kw1, garb+, pelnia, garb-, kw3, sierp-
  const FAZY = {
    now: { n: 'Nów', k: 'Nów', kr: 'Księżyc jest niewidoczny, stoi między Ziemią a Słońcem.', o: 'Moment zera i ciszy. Tradycja każe tego dnia niczego nie przyspieszać: zapisać, czego się chce, odpocząć, posprzątać po starym cyklu. Nowe sprawy lepiej ruszyć dzień lub dwa później, gdy pojawi się pierwszy sierp.' },
    'sierp+': { n: 'Przybywający sierp', k: 'Młody Księżyc', kr: 'Wąski sierp wieczorem na zachodzie, po zachodzie Słońca.', o: 'Pierwsze dni po nowiu to dobry czas na start: zapisanie się na kurs, pierwszą rozmowę, wysłanie oferty. Energia rośnie powoli, więc liczy się konsekwencja, a nie wielkie gesty.' },
    kw1: { n: 'Pierwsza kwadra', k: 'I kwadra', kr: 'Oświetlona jest prawa połowa tarczy, Księżyc widać wieczorem wysoko na niebie.', o: 'Moment próby: plan zderza się z rzeczywistością. Dobry dzień, by podjąć decyzję, która dojrzewała od nowiu, i usunąć pierwszą przeszkodę.' },
    'garb+': { n: 'Przybywający garb', k: 'Przybywający Księżyc', kr: 'Księżyc jest prawie pełny, świeci przez większą część nocy.', o: 'Czas dopracowywania. Sprawy rozpoczęte po nowiu nabierają rozpędu; warto poprawiać szczegóły, zbierać opinie i dokładać pracy, zanim przyjdzie pełnia.' },
    pelnia: { n: 'Pełnia', k: 'Pełnia', kr: 'Cała tarcza jest oświetlona, Księżyc wschodzi o zachodzie Słońca i świeci całą noc.', o: 'Szczyt cyklu: emocje, energia i sny są najsilniejsze, wiele osób śpi gorzej. Dobry czas na podsumowanie i świętowanie, gorszy na kłótnie i decyzje pod wpływem nerwów.' },
    'garb-': { n: 'Ubywający garb', k: 'Ubywający Księżyc', kr: 'Księżyc wschodzi późnym wieczorem, światła z nocy na noc ubywa.', o: 'Czas zbierania owoców i dzielenia się tym, co się udało. Dobrze teraz kończyć zaległe sprawy, oddawać pożyczone rzeczy i porządkować.' },
    kw3: { n: 'Ostatnia kwadra', k: 'III kwadra', kr: 'Oświetlona jest lewa połowa tarczy, Księżyc widać w drugiej połowie nocy i rano.', o: 'Dzień rozliczenia: co zostawić, a z czego zrezygnować. Dobry na trudne rozmowy kończące, rezygnacje i duże porządki.' },
    'sierp-': { n: 'Ubywający sierp', k: 'Stary Księżyc', kr: 'Wąski sierp nad ranem na wschodzie, przed wschodem Słońca.', o: 'Ostatnie dni cyklu. Ciało i głowa domagają się odpoczynku; to dobry czas na detoks, sen, wyrzucanie zbędnych rzeczy i zamykanie spraw, a zły na start czegoś nowego.' }
  };
  const ORDER = ['now', 'sierp+', 'kw1', 'garb+', 'pelnia', 'garb-', 'kw3', 'sierp-'];
  const rosnie = f => f === 'sierp+' || f === 'kw1' || f === 'garb+';
  const ubywa = f => f === 'garb-' || f === 'kw3' || f === 'sierp-';

  // Księżyc w znaku – nastrój dnia (teksty autorskie)
  const ZT = [
    'Dużo energii i niecierpliwości. Dobry dzień na szybkie decyzje, sport i sprawy, które trzeba ruszyć z miejsca; łatwo o spięcia, więc nie podnoś głosu.',
    'Spokój, zmysły i rzeczy praktyczne. Sprzyja pieniądzom, zakupom na lata, gotowaniu i pracy w ogrodzie; zły na pośpiech i zmiany planów w ostatniej chwili.',
    'Ciekawość i ruch. Dobry na rozmowy, telefony, załatwianie spraw w urzędzie i krótkie wyjazdy; trudniej skupić się na jednej rzeczy dłużej.',
    'Uczucia i dom na pierwszym planie. Sprzyja rodzinie, gotowaniu, porządkom w domu i szczerym rozmowom; łatwiej się urazić, więc mów łagodnie.',
    'Pewność siebie i chęć bycia zauważonym. Dobry na wystąpienia, randki, twórczość i zabawę z dziećmi; uważaj na dumę w sporach.',
    'Porządek i szczegóły. Sprzyja planowaniu, sprzątaniu, zdrowym nawykom, papierom i naprawom; łatwo popaść w krytykowanie siebie i innych.',
    'Uprzejmość i potrzeba harmonii. Dobry na negocjacje, umowy, spotkania we dwoje, zakupy ubrań i zabiegi urody; trudniej powiedzieć „nie”.',
    'Głębokie emocje i intuicja. Sprzyja szczerym rozmowom, finansom wspólnym, badaniu spraw do końca i oczyszczaniu; zły na plotki i zazdrość.',
    'Optymizm i szeroka perspektywa. Dobry na podróże, naukę, sprawy urzędowe i prawne, rozmowy o planach; łatwo obiecać za dużo.',
    'Konkret i obowiązek. Sprzyja pracy, karierze, długoterminowym planom, budowaniu i ważnym podpisom; mniej miejsca na czułości.',
    'Niezależność i nowe pomysły. Dobry na technologię, spotkania z przyjaciółmi, działania w grupie i zmiany w nawykach; nie lubi przymusu.',
    'Wrażliwość, wyobraźnia i zmęczenie. Sprzyja odpoczynkowi, muzyce, medytacji, pomaganiu innym i wyrazistym snom; gorszy na liczby i twarde negocjacje.'];

  // ---------- obliczenia ----------
  const signAt = ms => Math.floor(A.EclipticGeoMoon(T(ms)).lon / 30) % 12;
  const decAt = ms => A.EquatorFromVector(A.GeoMoon(T(ms))).dec;
  function bisect(f, a, b) { const fa = f(a); for (let i = 0; i < 30 && b - a > 20e3; i++) { const m = (a + b) / 2; if (f(m) === fa) a = m; else b = m; } return b; }

  // Zjawiska w przedziale [od, do] (UTC ms)
  function zjawiska(od, do_) {
    const q = [], wej = [], aps = [], zac = [];
    let t = T(od - 864e5 * 8);
    for (;;) { const x = A.SearchMoonQuarter(t); const ms = MS(x.time); if (ms > do_) break; if (ms >= od) q.push({ ms, q: x.quarter }); t = x.time.AddDays(5); }
    let prev = signAt(od), pm = od;
    for (let ms = od + 3600e3; ms <= do_ + 3600e3; ms += 3600e3) {
      const z = signAt(ms);
      if (z !== prev) { const p0 = prev; const w = bisect(x => signAt(x), pm, ms); wej.push({ ms: w, z, z0: p0 }); prev = z; }
      pm = ms;
    }
    let ap = A.SearchLunarApsis(T(od - 864e5 * 30));
    for (let i = 0; i < 6; i++) { const ms = MS(ap.time); if (ms > do_) break; if (ms >= od) aps.push({ ms, kind: ap.kind, km: Math.round(ap.dist_km) }); ap = A.NextLunarApsis(ap); }
    const obs = new A.Observer(52.23, 21.01, 100);
    let le = A.SearchLunarEclipse(T(od - 864e5));
    while (MS(le.peak) <= do_) {
      if (MS(le.peak) >= od) { const eq = A.Equator('Moon', le.peak, obs, true, true); const hor = A.Horizon(le.peak, obs, eq.ra, eq.dec); zac.push({ ms: MS(le.peak), typ: 'K', kind: le.kind, pl: hor.altitude > 0 }); }
      le = A.NextLunarEclipse(le.peak);
    }
    let se = A.SearchGlobalSolarEclipse(T(od - 864e5));
    while (MS(se.peak) <= do_) {
      if (MS(se.peak) >= od) {
        let proc = 0; try { const loc = A.SearchLocalSolarEclipse(se.peak.AddDays(-1), obs); if (Math.abs(loc.peak.time.ut - se.peak.ut) < 1 && loc.peak.altitude > 0) proc = Math.round(loc.obscuration * 100); } catch (e) { /* brak */ }
        zac.push({ ms: MS(se.peak), typ: 'S', kind: se.kind, proc });
      }
      se = A.NextGlobalSolarEclipse(se.peak);
    }
    return { q, wej, aps, zac };
  }

  const MIASTA = [['Warszawa', 52.23, 21.01], ['Kraków', 50.06, 19.94], ['Łódź', 51.76, 19.46], ['Wrocław', 51.11, 17.03], ['Poznań', 52.41, 16.93], ['Gdańsk', 54.35, 18.65], ['Szczecin', 53.43, 14.55], ['Bydgoszcz', 53.12, 18.01], ['Lublin', 51.25, 22.57], ['Białystok', 53.13, 23.16], ['Katowice', 50.26, 19.02], ['Rzeszów', 50.04, 22.0], ['Olsztyn', 53.78, 20.49], ['Kielce', 50.87, 20.63], ['Opole', 50.67, 17.93], ['Zielona Góra', 51.94, 15.51], ['Gorzów Wlkp.', 52.73, 15.24], ['Toruń', 53.01, 18.6], ['Koszalin', 54.19, 16.17], ['Zakopane', 49.3, 19.95]];

  function wschodZachod(y, m, d, miasto) {
    const c = MIASTA.find(x => x[0] === miasto) || MIASTA[0];
    const obs = new A.Observer(c[1], c[2], 150);
    const a = utc(y, m, d), b = utc(y, m, d + 1);
    const f = dir => { const r = A.SearchRiseSet('Moon', obs, dir, T(a), 1.05); return r && MS(r) < b ? MS(r) : null; };
    return { wsch: f(+1), zach: f(-1), miasto: c[0] };
  }

  // ---------- oceny ----------
  // skala: 2 = najlepszy, 1 = dobry, 0 = obojętny, -1 = unikaj
  const WLOSY = [1, 1, 0, -1, 2, 2, 1, -1, 1, 1, 0, -1];
  const STARTZ = new Set([0, 1, 4, 6, 8, 9]);
  function oceny(f, z, ev) {
    const o = {};
    // strzyżenie
    let w = WLOSY[z]; if (f === 'now') w = -1; else if (f === 'pelnia') w = Math.min(w, 1);
    o.wlosy = w;
    // ogród: siew i sadzenie
    const typ = ZN[z].el;
    let g;
    if (f === 'now' || f === 'pelnia' || ev.perygeum || ev.zacmienie) g = -1;
    else { const pasuje = rosnie(f) ? typ !== 1 : typ === 1; g = pasuje ? (ev.wzn ? 2 : 1) : 0; }
    o.ogrod = g;
    // ważne sprawy i nowe początki
    let s;
    if (f === 'now') s = 0; else if (f === 'pelnia') s = -1; else if (rosnie(f)) s = STARTZ.has(z) ? 2 : 1; else s = ev.kat > 320 ? -1 : 0;
    if (ev.zacmienie) s = -1;
    o.sprawy = s;
    // depilacja, detoks, porządki
    let c; if (ubywa(f)) c = ZN[z].el === 1 ? 2 : 1; else if (f === 'now') c = 1; else c = 0;
    o.cialo = c;
    return o;
  }
  const OC = { 2: { n: 'najlepszy', s: '★', c: 'o2' }, 1: { n: 'dobry', s: '✓', c: 'o1' }, 0: { n: 'obojętny', s: '·', c: 'o0' }, '-1': { n: 'unikaj', s: '✕', c: 'ox' } };
  const KAT = {
    wlosy: { n: 'Strzyżenie', d: 'strzyżenia włosów', url: 'strzyzenie-wlosow.html', ik: '✂' },
    ogrod: { n: 'Siew i sadzenie', d: 'siewu i sadzenia', url: 'ogrod.html', ik: '🌱' },
    sprawy: { n: 'Nowe sprawy', d: 'ważnych spraw i nowych początków', url: 'wazne-sprawy.html', ik: '✦' },
    cialo: { n: 'Depilacja i porządki', d: 'depilacji, detoksu i porządków', url: 'uroda-i-dom.html', ik: '☽' }
  };

  function opisWlosy(f, z, o) {
    const zn = ZN[z];
    if (f === 'now') return 'Dzień nowiu: tradycja odradza strzyżenie, włosy mają potem słabiej rosnąć i trudniej się układać. Lepiej wybrać dzień lub dwa później.';
    const cel = rosnie(f) || f === 'pelnia' ? 'Księżyc rośnie, więc według tradycji włosy szybciej odrosną. To dobry czas, gdy zapuszczasz włosy albo chcesz je zagęścić.' : 'Księżyc ubywa, więc według tradycji fryzura dłużej utrzyma kształt, a włosy będą mocniejsze i wolniej odrosną.';
    const zt = { 0: `${zn.n} daje włosom sprężystość i objętość.`, 1: `${zn.n} wzmacnia: włosy po strzyżeniu mają być mocne i zdrowe.`, 2: `${zn.n} to znak lekkości: fryzura łatwo się układa, ale włosy mogą się puszyć.`, 3: `${zn.n} to znak wody: tradycja odradza strzyżenie, włosy mają szybko oklapnąć, a skóra głowy bywa wrażliwa.` }[zn.el];
    const best = z === 4 ? ' Lew to najlepszy znak na strzyżenie: włosy gęste i błyszczące.' : z === 5 ? ' Panna to najlepszy znak na nową fryzurę i cięcie końcówek.' : '';
    return `${cel} ${zt}${best}${f === 'pelnia' ? ' W pełnię dobrze też zrobić maskę lub olejowanie.' : ''}`;
  }
  function opisOgrod(f, z, ev) {
    const t = TYP[ZN[z].el];
    const head = `${t.n}: dobry czas na ${t.co} (${t.ex}).`;
    let ph;
    if (f === 'now' || f === 'pelnia') ph = `${f === 'now' ? 'Nów' : 'Pełnia'} to dzień przerwy w siewie. Lepiej pielić, podlewać, planować grządki i zbierać zioła.`;
    else if (ev.perygeum) ph = 'Księżyc jest najbliżej Ziemi (perygeum), tradycja ogrodników odradza tego dnia siew; dobry na pielenie.';
    else if (rosnie(f)) ph = 'Księżyc przybywa: soki płyną w górę, więc sieje się i sadzi rośliny plonujące nad ziemią. Korzeniowe lepiej zostawić na czas ubywania.';
    else ph = 'Księżyc ubywa: siła idzie w korzenie. Najlepszy czas na warzywa korzeniowe, cięcie drzew i krzewów, pielenie, nawożenie i zbiór do przechowania.';
    const kier = ev.wzn ? 'Księżyc wznoszący: sprzyja siewowi, szczepieniu i zbiorowi owoców, które mają być soczyste.' : 'Księżyc opadający: sprzyja sadzeniu, przesadzaniu, ukorzenianiu sadzonek, cięciu i nawożeniu.';
    return `${head} ${ph} ${kier}`;
  }
  function opisSprawy(f, z, ev) {
    const zn = ZN[z];
    if (ev.zacmienie) return 'Dzień zaćmienia. Tradycja radzi nie podejmować wtedy wiążących decyzji, tylko obserwować, co się wydarzy, i odczekać kilka dni.';
    if (f === 'now') return 'Nów: zapisz cel i pierwszy krok, ale nie ogłaszaj go jeszcze. Najlepsze dni na start zaczynają się zaraz po nowiu.';
    if (f === 'pelnia') return 'Pełnia: emocje są wysoko, łatwo o decyzję pod wpływem chwili. Lepiej świętować to, co się udało, niż podpisywać nowe zobowiązania.';
    const zx = { 0: 'Baran daje odwagę do pierwszego kroku.', 1: 'Byk sprzyja pieniądzom, zakupom i umowom na lata.', 2: 'Bliźnięta sprzyjają rozmowom, ale decyzje bywają zmienne.', 3: 'Rak sprzyja sprawom domu i rodziny, gorzej biznesowi.', 4: 'Lew sprzyja wystąpieniom, rozmowie o awansie i twórczym startom.', 5: 'Panna sprzyja papierom, planom i dopinaniu szczegółów.', 6: 'Waga sprzyja negocjacjom, umowom i spotkaniom we dwoje.', 7: 'Skorpion sprzyja szczerym, trudnym rozmowom i inwestycjom.', 8: 'Strzelec sprzyja podróżom, nauce i sprawom urzędowym.', 9: 'Koziorożec sprzyja karierze, ważnym podpisom i planom na lata.', 10: 'Wodnik sprzyja nowym pomysłom i zmianom, gorzej zobowiązaniom.', 11: 'Ryby sprzyjają intuicji i pomocy innym, gorzej liczbom i umowom.' }[z];
    if (rosnie(f)) return `Księżyc przybywa: dobry czas, żeby zaczynać, prosić, wysyłać oferty i podpisywać. ${zx}`;
    if (ev.kat > 320) return `Ostatnie dni przed nowiem: lepiej niczego nie zaczynać, tylko kończyć i odpoczywać. ${zx}`;
    return `Księżyc ubywa: dobry czas, by kończyć sprawy, wypowiadać umowy, oddawać długi i podsumowywać. Na nowy start poczekaj do nowiu. ${zx}`;
  }
  function opisCialo(f, z) {
    if (ubywa(f)) return `Księżyc ubywa: według tradycji depilacja daje dłuższy efekt, a organizm łatwiej się oczyszcza. Dobry czas na peeling, detoks, rzucanie nałogów, wielkie porządki, pranie i mycie okien${ZN[z].el === 1 ? '; znak ziemi wzmacnia ten efekt' : ''}.`;
    if (f === 'now') return 'Nów: tradycyjnie dzień lekkiego jedzenia i odpoczynku. Dobry na początek diety lub detoksu i na wyrzucenie rzeczy, których nie używasz.';
    if (f === 'pelnia') return 'Pełnia: skóra i ciało najlepiej przyjmują składniki odżywcze, ale wiele osób gorzej śpi i łatwiej puchnie. Postaw na maseczki, nawilżanie i wcześniejszy sen.';
    return 'Księżyc przybywa: czas odżywiania i budowania. Dobry na maseczki, nawilżanie, zdrowe nawyki i treningi; depilacja może wolniej działać, bo włosy szybciej odrastają.';
  }

  // ---------- miesiąc ----------
  const cache = {};
  function miesiac(y, m, miasto) {
    const key = y + '-' + m + '-' + (miasto || '');
    if (cache[key]) return cache[key];
    const od = utc(y, m, 1), n = dniMies(y, m), do_ = utc(y, m, n + 1);
    const Z = zjawiska(od - 864e5, do_ + 864e5);
    const dni = [];
    for (let d = 1; d <= n; d++) {
      const a = utc(y, m, d), b = utc(y, m, d + 1), noon = utc(y, m, d, 12);
      const kat = A.MoonPhase(T(noon));
      const ill = A.Illumination('Moon', T(noon)).phase_fraction;
      const qd = Z.q.find(x => x.ms >= a && x.ms < b);
      let f;
      if (qd) f = ['now', 'kw1', 'pelnia', 'kw3'][qd.q];
      else f = kat < 90 ? 'sierp+' : kat < 180 ? 'garb+' : kat < 270 ? 'garb-' : 'sierp-';
      const z = signAt(noon);
      const wej = Z.wej.filter(x => x.ms >= a && x.ms < b);
      const ap = Z.aps.find(x => x.ms >= a && x.ms < b);
      const zc = Z.zac.find(x => x.ms >= a && x.ms < b);
      // wiek: od ostatniego nowiu
      const nm = A.SearchMoonPhase(0, T(noon - (kat / 360 * 29.530589 + 2) * 864e5), 6); const wiek = nm && MS(nm) <= noon ? (noon - MS(nm)) / 864e5 : kat / 360 * 29.530589;
      const ev = { wzn: decAt(noon + 3 * 3600e3) > decAt(noon - 3 * 3600e3), perygeum: ap && ap.kind === 0, zacmienie: !!zc, kat };
      const o = oceny(f, z, ev);
      // jeśli znak zmienia się w ciągu dnia (7–21), policz ocenę drugiego znaku
      let alt = null;
      for (const x of wej) { const h = lok(x.ms).h; if (h >= 7 && h < 21) alt = { ms: x.ms, z: x.z === z ? x.z0 : x.z, przed: x.z === z, o: oceny(f, x.z === z ? x.z0 : x.z, ev) }; }
      const km = Math.round(A.GeoMoon(T(noon)).Length() * 149597870.7);
      dni.push({ y, m, d, wd: lok(noon).wd, f, kat, ill, z, wej, ap, zc, q: qd, wiek, ev, o, alt, km, tm: noon });
    }
    if (miasto) for (const x of dni) Object.assign(x, wschodZachod(y, m, x.d, miasto));
    return (cache[key] = { y, m, dni, Z });
  }
  function dzien(y, m, d, miasto) { return miesiac(y, m, miasto).dni[d - 1]; }
  // dzień przesunięty o n dni
  function plus(y, m, d, n) { const t = new Date(Date.UTC(y, m - 1, d + n)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; }
  function zakres(y, m, d, ile) { const r = []; for (let i = 0; i < ile; i++) { const [a, b, c] = plus(y, m, d, i); r.push(dzien(a, b, c)); } return r; }
  function nastepne(ms, ile = 4) { const r = []; let t = T(ms); for (let i = 0; i < ile; i++) { const x = A.SearchMoonQuarter(t); r.push({ ms: MS(x.time), q: x.quarter }); t = x.time.AddDays(1); } return r; }
  function dzisiaj(ms) { const p = lok(ms); return [p.y, p.m, p.d]; }

  // ---------- HTML ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Kształt oświetlonej części tarczy (kąt fazy 0 = nów, 180 = pełnia)
  function litPath(kat, cx, cy, r) {
    const k = (1 - Math.cos(kat * Math.PI / 180)) / 2;
    if (k < 0.005) return '';
    if (k > 0.995) return `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx} ${cy + r}A${r} ${r} 0 1 1 ${cx} ${cy - r}Z`;
    const rx = Math.abs(Math.cos(kat * Math.PI / 180)) * r;
    const wax = kat < 180, gib = k > 0.5;
    const outer = `M${cx} ${cy - r}A${r} ${r} 0 0 ${wax ? 1 : 0} ${cx} ${cy + r}`;
    const sweep = wax ? (gib ? 1 : 0) : (gib ? 0 : 1);
    return `${outer}A${rx.toFixed(2)} ${r} 0 0 ${sweep} ${cx} ${cy - r}Z`;
  }
  function ikona(kat, size = 22, cls = 'mi') {
    return `<svg class="${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#26304f"/><path d="${litPath(kat, 12, 12, 10.5)}" fill="#f3ead2"/></svg>`;
  }
  let uid = 0;
  function duzy(kat, label) {
    const id = 'k' + (++uid);
    return `<svg class="moon" viewBox="0 0 200 200" role="img" aria-label="${esc(label)}">
<defs><radialGradient id="${id}g" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".65" stop-color="#eadfc4"/><stop offset="1" stop-color="#b9ab8c"/></radialGradient>
<radialGradient id="${id}h" r=".5"><stop offset=".7" stop-color="#f3e3b0" stop-opacity=".35"/><stop offset="1" stop-color="#f3e3b0" stop-opacity="0"/></radialGradient>
<clipPath id="${id}c"><path d="${litPath(kat, 100, 100, 80) || 'M0 0'}"/></clipPath></defs>
<circle cx="100" cy="100" r="${kat > 150 && kat < 210 ? 99 : 92}" fill="url(#${id}h)"/>
<circle cx="100" cy="100" r="80" fill="#1c2440"/>
<g fill="#7d8aa8" opacity=".25"><ellipse cx="78" cy="70" rx="20" ry="15"/><ellipse cx="120" cy="64" rx="14" ry="11"/><ellipse cx="112" cy="98" rx="22" ry="16"/><ellipse cx="80" cy="118" rx="13" ry="10"/><circle cx="104" cy="146" r="6"/></g>
<g clip-path="url(#${id}c)"><circle cx="100" cy="100" r="80" fill="url(#${id}g)"/>
<g fill="#a99a7c" opacity=".55"><ellipse cx="78" cy="70" rx="20" ry="15"/><ellipse cx="120" cy="64" rx="14" ry="11"/><ellipse cx="112" cy="98" rx="22" ry="16"/><ellipse cx="80" cy="118" rx="13" ry="10"/><ellipse cx="128" cy="126" rx="9" ry="7"/></g>
<g fill="none" stroke="#c9bb9b" stroke-width="1.5" opacity=".7"><circle cx="104" cy="146" r="6"/><circle cx="58" cy="96" r="4"/><circle cx="140" cy="88" r="3.5"/></g></g>
<circle cx="100" cy="100" r="80" fill="none" stroke="#ffffff22"/></svg>`;
  }
  const oc = (v, kat) => `<i class="oc ${OC[v].c}" title="${KAT[kat].n}: ${OC[v].n}">${OC[v].s}</i>`;
  const pr = v => v < 0.005 ? '&lt;1' : v > 0.995 && v < 1 ? '&gt;99' : Math.round(v * 100);
  const fd = x => `${x.d} ${MG[x.m - 1]}`;
  const fdw = x => `${DT[x.wd]}, ${x.d} ${MG[x.m - 1]}`;
  const fms = ms => { const p = lok(ms); return `${p.d} ${MG[p.m - 1]}, ${DK[p.wd]}, ${hhmm(ms)}`; };
  const QN = ['Nów', 'I kwadra', 'Pełnia', 'III kwadra'];
  const QK = [0, 90, 180, 270];
  const ZACN = { penumbral: 'półcieniowe', partial: 'częściowe', total: 'całkowite', annular: 'obrączkowe' };
  function zdarzeniaDnia(x) {
    const r = [];
    if (x.q) r.push(`<b>${QN[x.q.q]}</b> o ${hhmm(x.q.ms)}`);
    for (const w of x.wej) r.push(`${hhmm(w.ms)} Księżyc wchodzi w znak ${ZN[w.z].g}`);
    if (x.ap) r.push(x.ap.kind === 0 ? `Perygeum (najbliżej Ziemi, ${x.ap.km.toLocaleString('pl-PL')} km) o ${hhmm(x.ap.ms)}` : `Apogeum (najdalej od Ziemi, ${x.ap.km.toLocaleString('pl-PL')} km) o ${hhmm(x.ap.ms)}`);
    if (x.zc) r.push(x.zc.typ === 'K' ? `<b>Zaćmienie Księżyca ${ZACN[x.zc.kind]}</b> o ${hhmm(x.zc.ms)}${x.zc.pl ? ', widoczne w Polsce' : ', w Polsce niewidoczne'}` : `<b>Zaćmienie Słońca ${ZACN[x.zc.kind]}</b> o ${hhmm(x.zc.ms)}${x.zc.proc ? `, w Polsce zakryte ok. ${x.zc.proc}% tarczy` : ', w Polsce niewidoczne'}`);
    if (x.f === 'pelnia' && x.km < 362000) r.push('Superpełnia: Księżyc większy i jaśniejszy niż zwykle');
    return r;
  }
  const altTxt = (x, k) => { if (!x.alt || x.alt.o[k] === x.o[k]) return ''; const lepiej = x.alt.o[k] > x.o[k]; return ` <span class="alt">${lepiej ? (x.alt.przed ? 'lepiej przed' : 'lepiej po') : (x.alt.przed ? 'tylko po' : 'tylko przed')} ${hhmm(x.alt.ms)}</span>`; };
  // pełny opis dnia
  function szczegoly(x, opt = {}) {
    const F = FAZY[x.f], zn = ZN[x.z];
    const zd = zdarzeniaDnia(x);
    const ws = x.wsch !== undefined ? `<li>Wschód ${x.wsch ? hhmm(x.wsch) : '—'} · zachód ${x.zach ? hhmm(x.zach) : '—'} <span class="mut">(${esc(x.miasto)})</span></li>` : '';
    const kart = ['wlosy', 'ogrod', 'sprawy', 'cialo'].map(k => {
      const txt = k === 'wlosy' ? opisWlosy(x.f, x.z, x.o) : k === 'ogrod' ? opisOgrod(x.f, x.z, x.ev) : k === 'sprawy' ? opisSprawy(x.f, x.z, x.ev) : opisCialo(x.f, x.z);
      return `<details class="kat ${OC[x.o[k]].c}"><summary><span class="ki" aria-hidden="true">${KAT[k].ik}</span><span class="kn">${KAT[k].n}</span><span class="v">${OC[x.o[k]].s} ${OC[x.o[k]].n}</span>${altTxt(x, k)}<span class="why">dlaczego?</span></summary><p>${txt}</p>${opt.linki ? `<a class="wiecej" href="${opt.r || ''}${KAT[k].url}">Kalendarz ${KAT[k].d} →</a>` : ''}</details>`;
    }).join('');
    return `<div class="dz">
<div class="dzh">${duzy(x.kat, F.n)}<div>
<p class="kiedy">${opt.dzis ? 'Dziś, ' : ''}${fdw(x)} ${x.y}</p>
<h2 class="faza">${F.n}</h2>
<ul class="facts"><li>Oświetlenie <b>${pr(x.ill)}%</b></li><li>Księżyc ${x.kat < 180 ? 'przybywa' : 'ubywa'}</li><li><span class="zn">${SYM(x.z)}</span> <b>${zn.w}</b></li><li>${x.wiek.toFixed(1).replace('.', ',')} dnia cyklu</li><li>${TYP[zn.el].ik} ${TYP[zn.el].n.toLowerCase()}</li><li>${x.ev.wzn ? 'wznoszący' : 'opadający'}</li>${ws}</ul>
${zd.length ? `<ul class="zd">${zd.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}</div></div>
<div class="kats">${kart}</div>
<p class="kr" style="margin-top:16px"><b>${F.n}.</b> ${F.kr} ${F.o}</p>
<p class="kr"><b>Księżyc ${zn.w}.</b> ${ZT[x.z]}</p></div>`;
  }
  // siatka miesiąca (kalendarz tygodniowy)
  function siatka(M, opt = {}) {
    const first = M.dni[0].wd, pad = (first + 6) % 7;
    let h = `<div class="cal" role="grid" aria-label="Kalendarz księżycowy ${MN[M.m - 1]} ${M.y}"><div class="cw" role="row">${['pn', 'wt', 'śr', 'cz', 'pt', 'sb', 'nd'].map(d => `<span role="columnheader">${d}</span>`).join('')}</div><div class="cd">`;
    for (let i = 0; i < pad; i++) h += '<span class="e"></span>';
    for (const x of M.dni) {
      const big = x.f === 'now' || x.f === 'pelnia' || x.f === 'kw1' || x.f === 'kw3';
      const isT = opt.dzis && opt.dzis[0] === x.y && opt.dzis[1] === x.m && opt.dzis[2] === x.d;
      h += `<button type="button" class="c${isT ? ' t' : ''}${big ? ' q' : ''}" data-d="${x.d}" data-wlosy="${x.o.wlosy}" data-ogrod="${x.o.ogrod}" data-sprawy="${x.o.sprawy}" data-cialo="${x.o.cialo}" aria-label="${fdw(x)}: ${FAZY[x.f].n}, Księżyc ${ZN[x.z].w}"><b>${x.d}</b>${ikona(x.kat, 26)}<span class="cz"><span class="zn">${SYM(x.z)}</span></span>${big ? `<span class="cq">${FAZY[x.f].k}</span>` : ''}</button>`;
    }
    return h + '</div></div>';
  }
  // lista dni miesiąca (do stron miesięcy)
  function lista(M, opt = {}) {
    let h = `<div class="ld"><div class="lh" aria-hidden="true"><span>Dzień</span><span>Faza</span><span>Znak</span><span title="Strzyżenie">✂</span><span title="Siew i sadzenie">🌱</span><span title="Nowe sprawy">✦</span><span title="Depilacja i porządki">☽</span></div>`;
    for (const x of M.dni) {
      const zd = zdarzeniaDnia(x);
      h += `<details class="lr${x.f === 'now' || x.f === 'pelnia' ? ' q' : ''}" id="d${x.d}"><summary><span class="dd"><b>${x.d}</b> ${DK[x.wd]}</span><span class="df">${ikona(x.kat, 22)}<span>${FAZY[x.f].n}<small>${pr(x.ill)}%</small></span></span><span class="dz2"><span class="zn">${SYM(x.z)}</span> ${ZN[x.z].n}${x.wej.length ? (x.wej[x.wej.length - 1].z === x.z ? `<small>od ${hhmm(x.wej[x.wej.length - 1].ms)}</small>` : `<small>${hhmm(x.wej[x.wej.length - 1].ms)} → ${ZN[x.wej[x.wej.length - 1].z].n}</small>`) : ''}</span>${oc(x.o.wlosy, 'wlosy')}${oc(x.o.ogrod, 'ogrod')}${oc(x.o.sprawy, 'sprawy')}${oc(x.o.cialo, 'cialo')}</summary>
<div class="lb">${zd.length ? `<p class="zdl">${zd.join(' · ')}</p>` : ''}<p><b>${FAZY[x.f].n}, Księżyc ${ZN[x.z].w}.</b> ${ZT[x.z]}</p>
<p><b>✂ Strzyżenie: ${OC[x.o.wlosy].n}${altTxt(x, 'wlosy').replace(/<[^>]+>/g, '')}.</b> ${opisWlosy(x.f, x.z, x.o)}</p>
<p><b>🌱 ${TYP[ZN[x.z].el].n}, siew i sadzenie: ${OC[x.o.ogrod].n}.</b> ${opisOgrod(x.f, x.z, x.ev)}</p>
<p><b>✦ Nowe sprawy: ${OC[x.o.sprawy].n}.</b> ${opisSprawy(x.f, x.z, x.ev)}</p>
<p><b>☽ Depilacja i porządki: ${OC[x.o.cialo].n}.</b> ${opisCialo(x.f, x.z)}</p></div></details>`;
    }
    return h + '</div>';
  }
  // najlepsze dni w danej kategorii (lista linków-dni)
  function najlepsze(dni, k, ile = 8, min = 1) {
    const r = dni.filter(x => x.o[k] >= min).sort((a, b) => b.o[k] - a.o[k] || a.tm - b.tm).slice(0, ile).sort((a, b) => a.tm - b.tm);
    return r;
  }
  function chipDzien(x, k, href) {
    return `<a class="chip ${OC[x.o[k]].c}" href="${href || '#'}"${href ? '' : ` data-go="${x.y}-${x.m}-${x.d}"`}>${OC[x.o[k]].s} ${DK[x.wd]} ${x.d} ${MG[x.m - 1].slice(0, 3)}</a>`;
  }
  const urlMies = (y, m) => `${y}/${MSLUG[m - 1]}.html`;

  G.KS = { A, T, MS, utc, lok, hhmm, dniMies, MN, MG, MSLUG, DT, DK, ZN, ZSLUG, ELEM, TYP, FAZY, ORDER, ZT, MIASTA, KAT, OC, QN, QK, ZACN,
    rosnie, ubywa, zjawiska, miesiac, dzien, zakres, plus, nastepne, dzisiaj, wschodZachod, litPath, ikona, duzy, szczegoly, siatka, lista, najlepsze, chipDzien, zdarzeniaDnia,
    opisWlosy, opisOgrod, opisSprawy, opisCialo, esc, fd, fdw, fms, urlMies, SYM, WLOSY };
})(typeof window !== 'undefined' ? window : globalThis);
