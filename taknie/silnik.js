// Silnik działu „Wróżba tak czy nie”: ocenia pytanie, rozpoznaje temat i wyznacza odpowiedź wahadła.
// Wszystko liczone w przeglądarce; pytanie nigdzie nie jest wysyłane.
// Wspólny dla przeglądarki (window.TN) i dla zbuduj.mjs / testów (module.exports).
(function (root) {
  'use strict';

  // ---------- odpowiedzi ----------
  var POZIOMY = ['tak', 'rtak', 'moze', 'rnie', 'nie'];
  var ETYKIETA = { tak: 'Tak', rtak: 'Raczej tak', moze: 'Może', rnie: 'Raczej nie', nie: 'Nie' };
  // jak w tradycji: w przód i w tył = tak, na boki = nie, krąży = sprawa nierozstrzygnięta
  var RUCH = {
    tak: 'Wahadło kołysze się szeroko w przód i w tył.',
    rtak: 'Wahadło kołysze się w przód i w tył, ale spokojnie i nisko.',
    moze: 'Wahadło krąży. Tak w tradycji wygląda sprawa, która jeszcze się waży.',
    rnie: 'Wahadło kołysze się na boki, wąsko i niepewnie.',
    nie: 'Wahadło kołysze się wyraźnie na boki.'
  };
  // próg w setkach: tak 0–27, raczej tak 28–47, może 48–61, raczej nie 62–79, nie 80–99
  var PROGI = [[28, 'tak'], [48, 'rtak'], [62, 'moze'], [80, 'rnie'], [100, 'nie']];

  var TEMATY = {
    ogolne: { n: 'Ogólne' },
    milosc: { n: 'Miłość' },
    kontakt: { n: 'Powrót i kontakt' },
    praca: { n: 'Praca' },
    nauka: { n: 'Nauka i egzaminy' },
    pieniadze: { n: 'Pieniądze' },
    zdrowie: { n: 'Zdrowie' },
    prawo: { n: 'Sprawy urzędowe i sądowe' },
    zmiana: { n: 'Wyjazd i przeprowadzka' }
  };

  // co znaczy odpowiedź w danym temacie (teksty autorskie)
  var ZNACZENIE = {
    ogolne: {
      tak: 'Sprawa ma za sobą dobry wiatr. Droga jest otwarta, ale to ty musisz zrobić pierwszy krok.',
      rtak: 'Kierunek jest dobry, choć nie wszystko jeszcze się ułożyło. Szanse rosną, jeśli nie zostawisz sprawy samej sobie.',
      moze: 'Odpowiedź jeszcze się nie ustaliła. Za dużo zależy od rzeczy, które dopiero się wydarzą, albo od decyzji, której nikt jeszcze nie podjął.',
      rnie: 'Na razie więcej przemawia przeciw niż za. To nie jest twarde „nie”, raczej sygnał, że coś trzeba zmienić albo przeczekać.',
      nie: 'W tej postaci i w tym czasie sprawa nie sprzyja. Warto zapytać, czego ta odpowiedź cię uczy, zamiast szukać innej.'
    },
    milosc: {
      tak: 'Uczucie jest prawdziwe i ma przestrzeń, żeby rosnąć. Dobry moment, żeby powiedzieć wprost, czego chcesz.',
      rtak: 'Jest ciepło i jest zainteresowanie, ale druga strona potrzebuje czasu albo pewności. Cierpliwość działa tu na twoją korzyść.',
      moze: 'Uczucia są pomieszane, także po drugiej stronie. Zanim zapytasz znowu, sprawdź, co ty czujesz i czego oczekujesz.',
      rnie: 'Na razie więcej tu twojej nadziei niż wspólnego kierunku. Nie zamyka to drogi, ale nie warto na nią stawiać wszystkiego.',
      nie: 'Ta relacja w tej chwili nie da ci tego, czego szukasz. Odpowiedź boli, ale oszczędza czas na kogoś, kto odwzajemni uczucie.'
    },
    kontakt: {
      tak: 'Nić nie jest zerwana. Kontakt jest prawdopodobny, choć niekoniecznie w formie, której się spodziewasz.',
      rtak: 'Ta osoba wciąż o tobie myśli, ale waha się. Może się odezwać, gdy poczuje, że nic nie ryzykuje.',
      moze: 'Druga strona sama nie wie, czego chce. Czekanie z telefonem w ręku nic nie zmieni: zajmij się sobą, a sprawa się wyjaśni.',
      rnie: 'Szansa na powrót jest mała. Jeśli się odezwie, to raczej z ciekawości niż z gotowości, by coś naprawić.',
      nie: 'Ten rozdział się zamyka. Im szybciej przestaniesz wypatrywać wiadomości, tym szybciej zrobi się miejsce na coś nowego.'
    },
    praca: {
      tak: 'Twoje starania zostaną zauważone. Dobry czas, żeby pokazać, co umiesz, i upomnieć się o swoje.',
      rtak: 'Szanse są dobre, ale decyzja zależy też od innych osób. Dopilnuj szczegółów i nie czekaj biernie na odpowiedź.',
      moze: 'Sprawa jest w toku i jeszcze nikt jej nie przesądził. Przygotuj plan B, żeby nie stawiać wszystkiego na jedną kartę.',
      rnie: 'Ta droga wymaga więcej, niż teraz widać. Sprawdź, czego brakuje: umiejętności, kontaktu, a może po prostu czasu.',
      nie: 'To nie jest miejsce ani moment dla ciebie. Odmowa tutaj często otwiera drzwi gdzie indziej.'
    },
    nauka: {
      tak: 'Wiedza, którą masz, wystarczy, jeśli zachowasz spokój. Powtórz najważniejsze i wyśpij się.',
      rtak: 'Jest dobrze, ale nie zostawiaj nauki na ostatnią chwilę. Kilka dni systematycznej pracy przechyli szalę.',
      moze: 'Wynik zależy od tego, co zrobisz w najbliższych dniach. Wahadło nie odpowie za ciebie: to jeszcze w twoich rękach.',
      rnie: 'Na razie jest za mało pewności. Skup się na tym, czego jeszcze nie rozumiesz, zamiast powtarzać to, co już umiesz.',
      nie: 'W tym terminie może się nie udać, ale to nie wyrok. Potraktuj to jako sygnał, żeby zmienić sposób nauki.'
    },
    pieniadze: {
      tak: 'Pieniądze płyną w twoją stronę. Dobrze nimi pokieruj, a efekt zostanie na dłużej.',
      rtak: 'Kierunek jest korzystny, ale bez pośpiechu. Policz wszystko dwa razy, zanim podpiszesz albo zapłacisz.',
      moze: 'Za wiele niewiadomych, żeby przesądzać. Poczekaj na konkretne liczby i nie podejmuj decyzji pod presją.',
      rnie: 'Ryzyko jest większe, niż się wydaje. Zostaw sobie zapas i nie pożyczaj więcej, niż możesz stracić.',
      nie: 'To nie jest dobra okazja. Lepiej odpuścić teraz niż żałować później.'
    },
    zdrowie: {
      tak: 'Wahadło wskazuje na dobry kierunek. Prawdziwą odpowiedź da jednak badanie i rozmowa z lekarzem.',
      rtak: 'Znak jest raczej pomyślny, ale nie zastąpi wizyty u specjalisty. Zadbaj o siebie i nie odkładaj badań.',
      moze: 'Wahadło nie przesądza. W sprawach zdrowia jedyną pewną drogą jest lekarz albo test.',
      rnie: 'Wahadło jest niepewne. Potraktuj to jako zachętę, żeby sprawdzić to u lekarza, nie jako diagnozę.',
      nie: 'Wahadło mówi „nie”, ale to symbol, nie wynik badania. Jeśli coś cię niepokoi, porozmawiaj z lekarzem.'
    },
    prawo: {
      tak: 'Sprawa zmierza w dobrą stronę. Pilnuj terminów i dokumentów, bo to one przesądzą o wyniku.',
      rtak: 'Szanse są po twojej stronie, ale wiele zależy od formalności. Warto poradzić się kogoś, kto zna przepisy.',
      moze: 'Rozstrzygnięcie jest dalej, niż chcesz. Zbierz dokumenty i dowody, zanim cokolwiek zdecydujesz.',
      rnie: 'Droga będzie trudniejsza, niż zakładasz. Zapytaj prawnika o inne możliwości, zanim pójdziesz dalej.',
      nie: 'W tej formie sprawa raczej się nie powiedzie. Warto rozważyć ugodę albo inną drogę.'
    },
    zmiana: {
      tak: 'Zmiana miejsca dobrze ci zrobi. Nowe otoczenie przyniesie świeży start.',
      rtak: 'Wyjazd lub przeprowadzka mają sens, jeśli dobrze je zaplanujesz. Nie zostawiaj spraw na ostatnią chwilę.',
      moze: 'Plan jest jeszcze niedojrzały. Daj sobie czas, żeby sprawdzić warunki i policzyć koszty.',
      rnie: 'To chyba nie ten moment. Coś może jeszcze zatrzymać cię tam, gdzie jesteś.',
      nie: 'Teraz lepiej zostać na miejscu. Wróć do tego pomysłu, gdy zmienią się okoliczności.'
    }
  };

  var RADY = {
    tak: ['Działaj, póki sprzyja ci czas.', 'Powiedz głośno, czego chcesz.', 'Zrób dziś jeden mały krok w tę stronę.'],
    rtak: ['Daj sprawie trochę czasu i nie naciskaj.', 'Dopilnuj szczegółów, one przechylą szalę.', 'Zaufaj sobie, ale miej plan B.'],
    moze: ['Zapytaj ponownie za kilka dni.', 'Najpierw ustal, czego naprawdę chcesz.', 'Poczekaj na nową informację.'],
    rnie: ['Nie zmuszaj sprawy, poszukaj innej drogi.', 'Sprawdź, co stoi na przeszkodzie.', 'Odpuść na chwilę i zobacz, co się zmieni.'],
    nie: ['Zamknij ten temat i zrób miejsce na nowy.', 'Zapytaj siebie, czego uczy cię ta odpowiedź.', 'Skieruj energię tam, gdzie coś rośnie.']
  };

  var UWAGA = {
    zdrowie: 'Wahadło nie stawia diagnozy. W sprawach zdrowia pewną odpowiedź daje tylko lekarz albo badanie.',
    ciaza: 'Wahadło nie zastąpi testu ciążowego ani wizyty u lekarza. Tylko one dadzą pewną odpowiedź.',
    prawo: 'Wahadło nie jest poradą prawną. W ważnej sprawie porozmawiaj z prawnikiem.',
    pieniadze: 'Wahadło nie jest poradą finansową. Przed ważną decyzją o pieniądzach policz wszystko na spokojnie.'
  };

  // ---------- słowa kluczowe (po usunięciu polskich znaków) ----------
  var KLUCZE = [
    ['zdrowie', /\b(test (ciazow|wyjdzie)|pozytywn|negatywn|zdrow|chor|lekar|operacj|zabieg|szpital|wynik[i]? badan|badani|wyzdrowie|leczen|nowotw|guz|rak |terapi|ciaz|ciaze|ciazy|ciaza|zajde|zajsc|bede w ciazy|poronien|in vitro|bol|depresj)/],
    ['kontakt', /\b(wroci|wroca|wrocimy|powrot|odezwie|odezwa|napisze|zadzwoni|odpisze|oddzwoni|przeprosi|tesknie|teskni|ex|byl[aey]? (chlopak|dziewczyn|maz|zon|partner))/],
    ['milosc', /\b(kocha|kochaj|kocham|milos|zakoch|zwiaz|chlopak|dziewczyn|maz|meza|mezem|zona|zony|zone|narzecz|slub|wesel|randk|partner|zdradz|zdrada|uczuci|podobam|lubi mnie|spodobam|razem|ona mnie|on mnie|bylibysmy|bedziemy razem|para|oswiadcz|pierscion|dzieck|rodzin)/],
    ['nauka', /\b(egzamin|zdam|zdac|zda |matur|studi|sesj|kolokw|sprawdzian|kartkowk|test |prawo jazdy|prawko|rekrutacj na studia|dostane sie na|olimpiad|obron|szkol|ocen)/],
    ['praca', /\b(prac|szef|awans|rozmow[aey]? (kwalifik|o prace)|zatrudn|rekrut|etat|umow[aey]? o prace|zwolni|wypowiedz|firm|biznes|klient|projekt|kariera|stanowisk|staz)/],
    ['pieniadze', /\b(pieniad|kas[aey]|kredyt|pozycz|dlug|wygra|lotto|loteri|zaklad|zarobi|podwyzk|premi|sprzeda|kupi|kupno|inwest|akcj|krypto|bitcoin|spadek|oszczednos|wyplat|zwrot podatku|mieszkani[ae] na kredyt|bogat)/],
    ['prawo', /\b(sad |sadu|sadzie|sadem|sadow|rozwod|prawnik|adwokat|wyrok|policj|mandat|alimen|komornik|urzad|wiz[aey]|pozw|proces|ugod|spadk|testament|odszkodow|apelacj)/],
    ['zmiana', /\b(wyjad|wyjazd|wyjecha|podroz|urlop|wakacj|przeprowadz|emigr|za granic|zagranic|lot |samolot|nowe mieszkani|mieszkanie|dom )/]
  ];
  var CIAZA = /\b(ciaz|zajde|zajsc|bede w ciazy|poronien|in vitro)/;
  var KRYZYS = /\b(zabic sie|zabije sie|zabije siebie|samobojst|odebrac sobie zycie|odbiore sobie zycie|nie chce (mi sie |juz |dluzej )*(zyc|zyc dalej)|chce umrzec|chcialabym umrzec|chcialbym umrzec|wolal[a]?bym umrzec|mam dosc zycia|nie widze sensu (w )?zyci|lepiej by bylo beze mnie|skonczyc ze soba|skoncze ze soba|powiesic|powiesze sie|zrobic sobie krzywde|zrobie sobie krzywde|pociac sie|potne sie|zniknac na zawsze)/;
  var SMIERC = /\b(umre|umrze|umrzec|umra|umrzemy|smierc|zginie|zgine|zgina|przezyje operacj|przezyje chorob|odejdzie z tego swiata|pochowa)/;
  var OTWARTE = /^(jak|jaki|jaka|jakie|jakiego|jakim|co|czego|czemu|kiedy|gdzie|dokad|skad|dlaczego|ile|kto|kogo|komu|kim|ktory|ktora|ktore|ktorego|ktorej|po co|w jaki sposob|o czym)\b/;
  var CZAS = /\b(dzis|dzisiaj|jutro|pojutrze|w tym (tygodniu|miesiacu|roku)|w przyszlym|w ciagu|do (konca|swiat|wiosny|lata|jesieni|zimy|wakacji|sylwestra|nowego roku|\d)|przed |po |w (styczniu|lutym|marcu|kwietniu|maju|czerwcu|lipcu|sierpniu|wrzesniu|pazdzierniku|listopadzie|grudniu)|(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|wrzesnia|pazdziernika|listopada|grudnia)|w (20\d\d|weekend|swieta|wakacje|sylwestra)|20\d\d|niedlugo|wkrotce|szybko|kiedys|w najblizsz)/;

  function bezOgonkow(s) {
    return String(s).toLowerCase().replace(/[ąćęłńóśźż]/g, function (c) { return 'acelnoszz'['ąćęłńóśźż'.indexOf(c)]; });
  }
  function normuj(s) {
    return bezOgonkow(s).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // FNV-1a, 32 bity
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    // dodatkowe wymieszanie bitów, żeby małe zmiany pytania nie dawały podobnych wyników
    h ^= h >>> 16; h = Math.imul(h, 2246822507) >>> 0; h ^= h >>> 13; h = Math.imul(h, 3266489909) >>> 0; h ^= h >>> 16;
    return h >>> 0;
  }

  // Ocena pytania: co to za pytanie, czy wahadło może na nie odpowiedzieć i jak je ulepszyć.
  function ocen(tekst) {
    var surowe = String(tekst || '').replace(/\s+/g, ' ').trim();
    var n = normuj(surowe), slowa = n ? n.split(' ') : [];
    var o = { tekst: surowe, n: n, temat: 'ogolne', rodzaj: 'ok', uwaga: null, sprawdz: {} };
    if (!n) { o.rodzaj = 'puste'; return o; }
    if (KRYZYS.test(n)) { o.rodzaj = 'kryzys'; return o; }
    var bezCzy = n.replace(/^(a |i |no |hej |powiedz |wahadelko |wahadlo |prosze )+/, '');
    if (OTWARTE.test(bezCzy)) o.rodzaj = 'otwarte';
    else if (SMIERC.test(n)) o.rodzaj = 'smierc';
    else if (slowa.length < 2) o.rodzaj = 'krotkie';
    // wybór między dwiema możliwościami: „czy A czy B”, „A albo B”, „A lub B”
    var srodek = bezCzy.replace(/^czy /, '');
    o.wybor = / (czy|albo|lub) /.test(' ' + srodek + ' ');
    for (var i = 0; i < KLUCZE.length; i++) if (KLUCZE[i][1].test(' ' + n + ' ')) { o.temat = KLUCZE[i][0]; break; }
    if (o.temat === 'zdrowie') o.uwaga = CIAZA.test(' ' + n) ? UWAGA.ciaza : UWAGA.zdrowie;
    else if (UWAGA[o.temat]) o.uwaga = UWAGA[o.temat];
    o.sprawdz = {
      zamkniete: o.rodzaj !== 'otwarte' && (/^czy\b/.test(bezCzy) || /\?\s*$/.test(surowe)),
      jedna: !o.wybor,
      czas: CZAS.test(' ' + n + ' ')
    };
    return o;
  }

  // Poprawka dla pytania otwartego: proponuje dwie wersje zaczynające się od „Czy”.
  function propozycje(o) {
    var t = (o.temat in PRZYKLADY) ? PRZYKLADY[o.temat] : PRZYKLADY.ogolne;
    return t;
  }
  var PRZYKLADY = {
    ogolne: ['Czy to dobry moment, żeby zacząć?', 'Czy w tym miesiącu wydarzy się coś ważnego?'],
    milosc: ['Czy ta osoba coś do mnie czuje?', 'Czy będziemy razem w tym roku?'],
    kontakt: ['Czy odezwie się w tym tygodniu?', 'Czy warto napisać do tej osoby?'],
    praca: ['Czy dostanę tę pracę?', 'Czy warto zmienić pracę w tym roku?'],
    nauka: ['Czy zdam ten egzamin?', 'Czy dostanę się na wymarzone studia?'],
    pieniadze: ['Czy moja sytuacja finansowa poprawi się w ciągu trzech miesięcy?', 'Czy dostanę podwyżkę?'],
    zdrowie: ['Czy to dobry czas, żeby zadbać o siebie?', 'Czy uda mi się wrócić do formy?'],
    prawo: ['Czy sprawa skończy się po mojej myśli?', 'Czy warto pójść na ugodę?'],
    zmiana: ['Czy przeprowadzka to dobry pomysł?', 'Czy wyjazd się uda?']
  };

  // Odpowiedź: ta sama dla tego samego pytania tego samego dnia (i w tej samej przeglądarce, jeśli podano sól).
  function odpowiedz(tekst, dzien, sol) {
    var o = typeof tekst === 'string' ? ocen(tekst) : tekst;
    var h = hash(o.n + '|' + dzien + '|' + (sol || ''));
    var p = h % 100, poziom = 'nie';
    for (var i = 0; i < PROGI.length; i++) if (p < PROGI[i][0]) { poziom = PROGI[i][1]; break; }
    var rady = RADY[poziom];
    return {
      poziom: poziom, etykieta: ETYKIETA[poziom], ruch: RUCH[poziom],
      znaczenie: ZNACZENIE[o.temat][poziom], rada: rady[(h >>> 8) % rady.length],
      temat: o.temat, tematNazwa: TEMATY[o.temat].n, uwaga: o.uwaga, wybor: !!o.wybor, ocena: o
    };
  }

  // Dokąd zaprosić po odpowiedzi: pełny rozkład we Wróżce dopasowany do pytania.
  function zaproszenie(w) {
    if (w.wybor) return { id: 'drogi', n: 'Dwie drogi', d: 'Pięć kart: co przyniesie każda z dwóch możliwości.' };
    if (w.temat === 'milosc' || w.temat === 'kontakt') return { id: 'milosc', n: 'Rozkład miłosny', d: 'Pięć kart: co czujesz ty, co czuje druga osoba i dokąd to zmierza.' };
    if (w.poziom === 'nie' || w.poziom === 'rnie') return { id: 'rada', n: 'Sytuacja, przeszkoda, rada', d: 'Trzy karty: co stoi na drodze i co możesz z tym zrobić.' };
    if (w.poziom === 'moze') return { id: 'celtycki', n: 'Krzyż Celtycki', d: 'Dziesięć kart: pełny obraz sprawy, gdy odpowiedź jeszcze się waży.' };
    return { id: 'trzy', n: 'Trzy karty', d: 'Przeszłość, teraźniejszość i przyszłość: jak sprawa się rozwinie.' };
  }

  var API = { ocen: ocen, odpowiedz: odpowiedz, zaproszenie: zaproszenie, propozycje: propozycje, normuj: normuj, esc: esc, hash: hash,
    POZIOMY: POZIOMY, ETYKIETA: ETYKIETA, RUCH: RUCH, ZNACZENIE: ZNACZENIE, TEMATY: TEMATY, RADY: RADY, PRZYKLADY: PRZYKLADY };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.TN = API;
})(this);
