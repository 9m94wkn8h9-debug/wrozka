// Wróżby andrzejkowe i sylwestrowe: wszystkie teksty i kształty (teksty autorskie).
// Działa w przeglądarce (window.WR) i w Node (require) do budowania stron.
(function (root) {
  'use strict';
  function gw(x, y, R, r, n) { var p = []; for (var i = 0; i < n * 2; i++) { var a = -Math.PI / 2 + i * Math.PI / n, d = i % 2 ? r : R; p.push(+(x + d * Math.cos(a)).toFixed(1), +(y + d * Math.sin(a)).toFixed(1)); } return p; }

  // Kształty z wosku. Figury rysowane w polu 0–100 z prostych elementów:
  // c koło [x,y,r] · e elipsa [x,y,rx,ry,obrót°] · p wielokąt [x,y,...] · l gruba kreska [x1,y1,x2,y2,grubość]
  // o pierścień [x,y,r,grubość] · w łamana [grubość,x,y,...] · s ścieżka SVG
  // n nazwa, b „Widzę: …” (biernik), k w skrócie, m miłość, p praca i pieniądze, r rada na nowy rok
  var KSZTALTY = [
    { id: 'serce', n: 'Serce', b: 'serce', f: [['s', 'M50 88C20 66 8 50 10 34C12 18 32 12 50 30C68 12 88 18 90 34C92 50 80 66 50 88Z']],
      k: 'Uczucie, które przychodzi albo dojrzewa.',
      m: 'Najczytelniejszy znak miłości. Kto jest sam, może spotkać kogoś, przy kim nie trzeba udawać. W związku serce zapowiada odnowienie bliskości, często po trudniejszym okresie.',
      p: 'Praca, którą lubisz, zacznie się bardziej opłacać. Dobry rok na zajęcie, w którym liczy się kontakt z ludźmi.',
      r: 'Mów częściej wprost, co czujesz. Na tym zbudujesz cały rok.' },
    { id: 'obraczka', n: 'Obrączka', b: 'obrączkę', f: [['o', 50, 56, 28, 11], ['e', 50, 22, 9, 7, 0]],
      k: 'Przyrzeczenie, trwały związek, umowa na lata.',
      m: 'Klasyczna andrzejkowa wróżba ślubu lub zaręczyn. W stałym związku oznacza decyzję, która was zwiąże mocniej: wspólny dom, wspólne plany, ważna rozmowa.',
      p: 'Podpiszesz coś na długo: umowę, kontrakt, współpracę. Warto przeczytać ją dwa razy, bo będzie z tobą długo.',
      r: 'Dotrzymuj małych obietnic. Z nich bierze się zaufanie do dużych.' },
    { id: 'lodz', n: 'Łódź', b: 'łódź', f: [['p', [8, 60, 92, 60, 78, 82, 22, 82]], ['l', 50, 14, 50, 62, 5], ['p', [53, 16, 53, 56, 82, 56]], ['p', [47, 22, 47, 56, 26, 56]]],
      k: 'Podróż, przeprowadzka, zmiana brzegu.',
      m: 'Ktoś może przypłynąć z daleka albo z innego środowiska niż twoje. W parze: wspólny wyjazd, który dużo zmieni.',
      p: 'Zmiana miejsca pracy lub praca w ruchu: wyjazdy, delegacje, kontakty z zagranicą. Pieniądze przyjdą z innego źródła niż dotąd.',
      r: 'Zaplanuj jedną dużą podróż już w styczniu, zanim rok cię zajmie.' },
    { id: 'ptak', n: 'Ptak', b: 'ptaka', f: [['e', 48, 56, 25, 12, -12], ['c', 74, 44, 9], ['p', [81, 41, 95, 45, 81, 49]], ['p', [36, 52, 18, 18, 62, 48]], ['p', [28, 58, 6, 48, 10, 68]]],
      k: 'Wiadomość, wolność, lekkość.',
      m: 'Dostaniesz wiadomość, na którą czekasz, albo ktoś odezwie się niespodziewanie. Miłość przyjdzie lekko, bez wielkich deklaracji.',
      p: 'Dobre wieści w sprawach zawodowych, odpowiedź na wysłane CV lub ofertę. Więcej swobody w tym, jak pracujesz.',
      r: 'Odpowiadaj szybko na dobre okazje. Ptak nie czeka długo na gałęzi.' },
    { id: 'klucz', n: 'Klucz', b: 'klucz', f: [['o', 24, 50, 15, 8], ['l', 38, 50, 92, 50, 8], ['l', 78, 50, 78, 66, 7], ['l', 90, 50, 90, 62, 7]],
      k: 'Rozwiązanie, nowy dom, otwarte drzwi.',
      m: 'Ktoś pozwoli ci wejść do swojego życia, a ty komuś do swojego. Klucz bywa też zapowiedzią wspólnego mieszkania.',
      p: 'Znajdziesz sposób na sprawę, która stała w miejscu. Możliwy nowy dom, mieszkanie albo dostęp do ważnych ludzi.',
      r: 'Zapytaj wprost o to, czego potrzebujesz. Często drzwi są otwarte, tylko nikt nie nacisnął klamki.' },
    { id: 'drzewo', n: 'Drzewo', b: 'drzewo', f: [['l', 50, 94, 50, 50, 11], ['c', 50, 36, 25], ['c', 30, 50, 15], ['c', 70, 50, 15]],
      k: 'Zdrowie, rodzina, wzrost powolny i pewny.',
      m: 'Związek, który się zakorzenia. Możliwe poznanie rodziny partnera albo powiększenie własnej.',
      p: 'Rok budowania na długo: oszczędności, nauka, awans po stażu. Efekty przyjdą stopniowo, za to zostaną.',
      r: 'Zadbaj o sen i ruch. Drzewo rośnie od korzeni.' },
    { id: 'dom', n: 'Dom', b: 'dom', f: [['p', [6, 52, 50, 14, 94, 52]], ['p', [22, 50, 78, 50, 78, 90, 22, 90]], ['p', [64, 14, 76, 14, 76, 40, 64, 30]], ['p', [44, 66, 56, 66, 56, 90, 44, 90]]],
      k: 'Stabilizacja, własny kąt, rodzina.',
      m: 'Spokojna, domowa miłość. Dla samotnych: ktoś, z kim chce się wracać do domu, a nie tylko wychodzić na miasto.',
      p: 'Sprawy mieszkaniowe ruszą: przeprowadzka, remont, kredyt albo wreszcie porządek w papierach. Możliwa praca z domu.',
      r: 'Zrób w domu jedną rzecz, którą odkładasz od dawna. Reszta roku pójdzie lżej.' },
    { id: 'gwiazda', n: 'Gwiazda', b: 'gwiazdę', f: [['p', gw(50, 54, 47, 19, 5)]],
      k: 'Spełnione marzenie, sukces, szczęście.',
      m: 'Zauroczenie, które może zmienić się w coś więcej. Ktoś będzie cię podziwiać, choć nie od razu to powie.',
      p: 'Wyróżnienie, nagroda, widoczny sukces. Twoja praca zostanie zauważona, także przez ludzi z zewnątrz.',
      r: 'Zapisz jedno duże marzenie i rób dla niego coś co tydzień.' },
    { id: 'ksiezyc', n: 'Księżyc', b: 'księżyc', f: [['s', 'M62 10A41 41 0 1 0 62 90A33 33 0 1 1 62 10Z']],
      k: 'Intuicja, tajemnica, zmiana nastroju.',
      m: 'W uczuciach będzie dużo niedopowiedzeń. Nie zgaduj: pytaj. Ktoś skrywa sympatię do ciebie.',
      p: 'Ufaj przeczuciu przy wyborze ludzi do współpracy. Unikaj decyzji finansowych w pośpiechu i po nocach.',
      r: 'Prowadź notatnik nastrojów lub snów. Zobaczysz, co naprawdę cię porusza.' },
    { id: 'kwiat', n: 'Kwiat', b: 'kwiat', f: [['c', 50, 14, 12], ['c', 71, 29, 12], ['c', 63, 54, 12], ['c', 37, 54, 12], ['c', 29, 29, 12], ['c', 50, 36, 9], ['l', 50, 60, 50, 96, 5], ['e', 64, 80, 12, 5, -30]],
      k: 'Radość, kobiecość, rozkwit.',
      m: 'Rozkwita uczucie: randki, kwiaty, czułość. W związku wraca romantyzm. Dla samotnych bardzo dobra wróżba na wiosnę.',
      p: 'Pomysł, który długo kiełkował, wreszcie się rozwinie. Dobry czas na prace twórcze, urodę i wszystko, co ma cieszyć oko.',
      r: 'Rób więcej rzeczy dla przyjemności. To nie strata czasu, tylko podlewanie.' },
    { id: 'ryba', n: 'Ryba', b: 'rybę', f: [['e', 44, 50, 32, 17, 0], ['p', [70, 50, 96, 30, 96, 70]], ['p', [36, 34, 52, 22, 56, 38]]],
      k: 'Dostatek, płodność, dobry połów.',
      m: 'Uczucie głębokie i ciche. W parze ryba bywa zapowiedzią dziecka albo wspólnego „gniazda”.',
      p: 'Jeden z najlepszych znaków na pieniądze: zarobek, premia, udana inwestycja. Złapiesz okazję, jeśli zarzucisz sieć.',
      r: 'Wysyłaj oferty, pytaj o podwyżkę, zgłaszaj się. Kto nie łowi, ten nie je.' },
    { id: 'kot', n: 'Kot', b: 'kota', f: [['e', 50, 68, 22, 22, 0], ['c', 50, 36, 15], ['p', [37, 30, 38, 10, 50, 24]], ['p', [63, 30, 62, 10, 50, 24]], ['w', 6, 70, 84, 86, 76, 88, 58]],
      k: 'Niezależność, spryt, ktoś chodzi własnymi ścieżkami.',
      m: 'Miłość na własnych warunkach. Ktoś będzie się zbliżał i oddalał, a ty zdecydujesz, ile miejsca mu dać.',
      p: 'Lepiej ci pójdzie praca samodzielna niż w dużym zespole. Uważaj na osobę, która przytakuje, a robi swoje.',
      r: 'Chroń swój czas. Nie musisz być dostępny dla wszystkich.' },
    { id: 'pies', n: 'Pies', b: 'psa', f: [['e', 48, 56, 26, 12, 0], ['c', 80, 40, 11], ['e', 90, 44, 8, 5, 0], ['e', 74, 34, 4, 10, 20], ['l', 30, 62, 28, 88, 7], ['l', 64, 62, 66, 88, 7], ['l', 24, 52, 12, 36, 5]],
      k: 'Wierny przyjaciel, lojalność, opieka.',
      m: 'Ktoś bardzo lojalny jest blisko. Możliwe, że miłość wyrośnie z przyjaźni.',
      p: 'Pomoże ci zaufana osoba, rekomendacja albo stary znajomy. Dobry rok na współpracę ze sprawdzonymi ludźmi.',
      r: 'Odezwij się do przyjaciela, z którym nie rozmawiasz od dawna.' },
    { id: 'kon', n: 'Koń', b: 'konia', f: [['s', 'M28 92L74 92L70 72C82 62 88 46 80 32C72 18 54 10 40 14L34 6L29 18C21 28 16 44 20 54L40 48C40 58 33 68 28 92Z']],
      k: 'Siła, pęd, szybkie zmiany.',
      m: 'Namiętność i tempo. Sprawy sercowe mogą potoczyć się szybciej, niż się spodziewasz.',
      p: 'Energia do pracy i odwaga do zmian. Dobry rok na samochód, kurs prawa jazdy, nowy kierunek kariery.',
      r: 'Ruszaj, zanim poczujesz się w pełni gotowy. Gotowość przyjdzie po drodze.' },
    { id: 'aniol', n: 'Anioł', b: 'anioła', f: [['c', 50, 20, 9], ['p', [50, 28, 26, 90, 74, 90]], ['e', 30, 46, 22, 10, -32], ['e', 70, 46, 22, 10, 32]],
      k: 'Opieka, pomoc z nieoczekiwanej strony.',
      m: 'Ktoś czuwa nad tobą bardziej, niż widać. W trudnej chwili przyjdzie wsparcie od bliskiej osoby.',
      p: 'Pomoc od mentora, darczyńcy albo przełożonego. Sprawa, która wyglądała źle, skończy się dobrze.',
      r: 'Bądź komuś aniołem: pomóż bez pytania o rewanż. Wróci w najmniej spodziewanym momencie.' },
    { id: 'jajko', n: 'Jajko', b: 'jajko', f: [['e', 50, 54, 27, 36, 0]],
      k: 'Początek, nowe życie, ukryty potencjał.',
      m: 'Coś się dopiero zaczyna i potrzebuje ciepła. Bywa też tradycyjną wróżbą powiększenia rodziny.',
      p: 'Pomysł, który teraz wygląda skromnie, ma w sobie dużą przyszłość. Nie oceniaj go za wcześnie.',
      r: 'Zacznij coś małego w styczniu i daj mu czas do wiosny.' },
    { id: 'korona', n: 'Korona', b: 'koronę', f: [['p', [12, 80, 12, 32, 31, 56, 50, 22, 69, 56, 88, 32, 88, 80]], ['c', 12, 30, 6], ['c', 50, 20, 6], ['c', 88, 30, 6]],
      k: 'Władza, uznanie, awans.',
      m: 'Będziesz traktowany jak ktoś wyjątkowy. Uważaj tylko, żeby duma nie przeszkodziła w czułości.',
      p: 'Awans, kierownicze stanowisko, własna firma. Ktoś odda ci decyzję w ważnej sprawie.',
      r: 'Przyjmij odpowiedzialność, która do ciebie przyjdzie. Jesteś gotowy bardziej, niż myślisz.' },
    { id: 'gory', n: 'Góry', b: 'góry', f: [['p', [2, 88, 34, 28, 50, 56, 68, 34, 98, 88]]],
      k: 'Wyzwanie, wysiłek, widok ze szczytu.',
      m: 'Związek przejdzie próbę, z której wyjdzie mocniejszy. Dla samotnych: ktoś ambitny, zdobywca.',
      p: 'Ambitny cel, który wymaga wysiłku. Nie wszystko przyjdzie łatwo, ale satysfakcja będzie duża.',
      r: 'Rozbij duży cel na etapy i świętuj każdy osiągnięty.' },
    { id: 'most', n: 'Most', b: 'most', f: [['s', 'M4 46L96 46L96 82L84 82C82 66 68 58 50 58C32 58 18 66 16 82L4 82Z']],
      k: 'Pojednanie, przejście, połączenie dwóch światów.',
      m: 'Zgoda po kłótni albo powrót kogoś z przeszłości. Most łączy też ludzi z różnych miejsc.',
      p: 'Etap przejściowy, który prowadzi do lepszego miejsca. Możesz zostać pośrednikiem między ludźmi lub firmami.',
      r: 'Napraw jedną zerwaną relację, jeśli to możliwe.' },
    { id: 'drabina', n: 'Drabina', b: 'drabinę', f: [['l', 32, 6, 32, 94, 7], ['l', 68, 6, 68, 94, 7], ['l', 32, 22, 68, 22, 6], ['l', 32, 42, 68, 42, 6], ['l', 32, 62, 68, 62, 6], ['l', 32, 82, 68, 82, 6]],
      k: 'Awans krok po kroku.',
      m: 'Relacja, która rozwija się etapami. Nie przeskakuj szczebli, a dojdziesz wyżej.',
      p: 'Awans, podwyżka, nowy poziom umiejętności. Każdy miesiąc doda ci jeden szczebel.',
      r: 'Ucz się czegoś nowego regularnie, choćby kwadrans dziennie.' },
    { id: 'but', n: 'But', b: 'but', f: [['s', 'M30 8L54 8L56 58L84 64C94 67 96 82 88 88L26 88Z']],
      k: 'Droga, wyjście, czyjś krok w twoją stronę.',
      m: 'Andrzejkowy znak, że ktoś zrobi krok w twoją stronę. Możliwe też wyjście z relacji, która już się wyczerpała.',
      p: 'Praca w terenie, częste wyjazdy, nowa droga zawodowa. Zrób pierwszy krok, nie czekaj na zaproszenie.',
      r: 'Chodź więcej, dosłownie. Najlepsze pomysły przyjdą w drodze.' },
    { id: 'kielich', n: 'Kielich', b: 'kielich', f: [['s', 'M22 12L78 12C78 42 64 54 50 54C36 54 22 42 22 12Z'], ['l', 50, 52, 50, 82, 6], ['e', 50, 86, 20, 6, 0]],
      k: 'Świętowanie, obfitość, toast.',
      m: 'Przed tobą okazja do świętowania: zaręczyny, wesele, rocznica. Dużo radości w towarzystwie.',
      p: 'Udany rok finansowo i towarzysko. Uważaj tylko, żeby świętowanie nie zjadło oszczędności.',
      r: 'Celebruj małe sukcesy. Wzmacniają bardziej niż wielkie plany.' },
    { id: 'dzwon', n: 'Dzwon', b: 'dzwon', f: [['s', 'M50 8C34 8 28 24 28 42C28 60 20 70 12 78L88 78C80 70 72 60 72 42C72 24 66 8 50 8Z'], ['c', 50, 87, 8]],
      k: 'Ważna wiadomość, uroczystość.',
      m: 'Dzwony weselne to stara wróżba. Możesz też usłyszeć ważne słowa od kogoś bliskiego.',
      p: 'Ogłoszenie, które dotyczy ciebie: wyniki, nominacja, decyzja. Twój głos będzie słyszany.',
      r: 'Ogłoś światu, czym się zajmujesz. Ludzie nie pomogą, jeśli nie wiedzą.' },
    { id: 'waz', n: 'Wąż', b: 'węża', f: [['w', 10, 12, 80, 30, 60, 50, 74, 70, 52, 86, 62], ['e', 88, 60, 9, 7, 0]],
      k: 'Mądrość, przemiana, ale i fałsz.',
      m: 'Uważaj na kogoś, kto mówi więcej, niż czuje. Albo na własną zazdrość. Wąż zrzuca skórę: stara relacja może się odmienić.',
      p: 'Przemiana zawodowa, nowa wiedza. Czytaj umowy dokładnie i nie ufaj zbyt pięknym obietnicom.',
      r: 'Zrzuć jeden stary nawyk, który ci już nie służy.' },
    { id: 'pajak', n: 'Pająk', b: 'pająka', f: [['c', 50, 56, 13], ['c', 50, 36, 8], ['l', 40, 48, 16, 30, 4], ['l', 40, 54, 10, 52, 4], ['l', 40, 60, 14, 76, 4], ['l', 42, 66, 24, 90, 4], ['l', 60, 48, 84, 30, 4], ['l', 60, 54, 90, 52, 4], ['l', 60, 60, 86, 76, 4], ['l', 58, 66, 76, 90, 4]],
      k: 'Cierpliwość, sieć kontaktów, pieniądze.',
      m: 'Ktoś cierpliwie zabiega o twoją uwagę. Nie lekceważ cichych gestów.',
      p: 'Według dawnych wierzeń pająk przynosi pieniądze. Zarobisz dzięki sieci kontaktów i cierpliwej pracy.',
      r: 'Pielęgnuj kontakty: jedna wiadomość tygodniowo do kogoś z branży.' },
    { id: 'motyl', n: 'Motyl', b: 'motyla', f: [['e', 27, 32, 21, 15, -35], ['e', 73, 32, 21, 15, 35], ['e', 31, 68, 15, 10, 35], ['e', 69, 68, 15, 10, -35], ['e', 50, 50, 4, 26, 0], ['l', 48, 26, 40, 10, 3], ['l', 52, 26, 60, 10, 3]],
      k: 'Przemiana, lekkość, krótkie zauroczenie.',
      m: 'Flirt, motyle w brzuchu, nowa znajomość. Ciesz się nią, nawet jeśli nie wiesz, dokąd prowadzi.',
      p: 'Zmiana wizerunku, nowa rola, praca kreatywna. Coś, co było poczwarką, rozwinie skrzydła.',
      r: 'Pozwól sobie na zmianę wyglądu albo stylu. Zmiana na zewnątrz ruszy coś w środku.' },
    { id: 'lisc', n: 'Liść', b: 'liść', f: [['s', 'M50 90C20 70 14 36 50 6C86 36 80 70 50 90Z'], ['l', 50, 86, 50, 98, 4]],
      k: 'Wieści, nadzieja, czas spokoju.',
      m: 'Rok spokojnego oddechu w uczuciach. Dawniej liść w andrzejki znaczył „jeszcze nie teraz”, co często oznacza: najpierw ty.',
      p: 'Drobne, ale regularne wpływy. Dobre wiadomości przyjdą pocztą lub mailem.',
      r: 'Zwolnij. Nie wszystko musi się wydarzyć w tym roku.' },
    { id: 'sakiewka', n: 'Sakiewka', b: 'sakiewkę', f: [['c', 50, 62, 27], ['p', [39, 40, 61, 40, 57, 30, 43, 30]], ['p', [34, 20, 66, 20, 58, 32, 42, 32]]],
      k: 'Pieniądze, oszczędności, zysk.',
      m: 'Ktoś zaradny i hojny. W parze: wspólne oszczędzanie na ważny cel.',
      p: 'Przypływ pieniędzy: podwyżka, zwrot, dodatkowe zlecenie, czasem wygrana. Ważne, żeby ich nie roztrwonić.',
      r: 'Odkładaj stałą kwotę co miesiąc, nawet małą. Sakiewka lubi regularność.' },
    { id: 'samolot', n: 'Samolot', b: 'samolot', f: [['e', 50, 50, 42, 7, 0], ['p', [44, 47, 28, 10, 40, 10, 62, 47]], ['p', [44, 53, 28, 90, 40, 90, 62, 53]], ['p', [12, 47, 4, 32, 14, 32, 24, 47]], ['p', [12, 53, 4, 68, 14, 68, 24, 53]]],
      k: 'Daleka podróż, szybka zmiana, wyjazd.',
      m: 'Związek na odległość, wakacyjna miłość albo ktoś z innego kraju.',
      p: 'Praca za granicą, wyjazd służbowy, szybki rozwój kariery. Rzeczy przyspieszą.',
      r: 'Odnów paszport. Okazja może przyjść nagle.' },
    { id: 'parasol', n: 'Parasol', b: 'parasol', f: [['s', 'M8 52C8 22 92 22 92 52Z'], ['l', 50, 40, 50, 84, 5], ['w', 5, 50, 84, 50, 90, 40, 90, 40, 84]],
      k: 'Ochrona, przezorność.',
      m: 'Ktoś osłoni cię przed burzą. Twoja troska też będzie komuś bardzo potrzebna.',
      p: 'Ubezpieczenie, poduszka finansowa, ostrożność. Rok, w którym przezorność się opłaci.',
      r: 'Zrób przegląd zdrowia i finansów na początku roku.' },
    { id: 'swieca', n: 'Świeca', b: 'świecę', f: [['p', [38, 42, 62, 42, 62, 92, 38, 92]], ['s', 'M50 8C58 20 60 28 56 34C54 38 46 38 44 34C40 28 42 20 50 8Z']],
      k: 'Światło, wiara, nadzieja.',
      m: 'Ciepło, które się nie wypala. Ktoś będzie dla ciebie światłem w ciemniejszym czasie.',
      p: 'Rozjaśni się sprawa, która była niejasna. Dobra wróżba dla nauczycieli, opiekunów i wszystkich, którzy prowadzą innych.',
      r: 'Zostaw w każdym dniu chwilę ciszy dla siebie.' },
    { id: 'jablko', n: 'Jabłko', b: 'jabłko', f: [['c', 40, 60, 25], ['c', 60, 60, 25], ['l', 50, 36, 55, 18, 5], ['e', 64, 22, 10, 5, -30]],
      k: 'Zdrowie, pokusa, owoc wysiłku.',
      m: 'Pokusa, której trudno się oprzeć. Sprawdź, czy to miłość, czy tylko apetyt.',
      p: 'Zbierzesz owoce pracy z ostatnich lat. Dobry rok na naukę i egzaminy.',
      r: 'Jedz więcej owoców i warzyw. Brzmi zwyczajnie, a działa.' },
    { id: 'grzyb', n: 'Grzyb', b: 'grzyba', f: [['s', 'M10 52C10 18 90 18 90 52Z'], ['p', [39, 50, 61, 50, 64, 90, 36, 90]]],
      k: 'Niespodzianka, szybki wzrost.',
      m: 'Uczucie wyrośnie jak grzyb po deszczu: szybko i w nieoczekiwanym miejscu.',
      p: 'Zyski pojawią się nagle. Uważaj jednak na okazje, które wyglądają zbyt dobrze: nie każdy grzyb jest jadalny.',
      r: 'Sprawdzaj, zanim zaufasz. Potem działaj szybko.' },
    { id: 'sowa', n: 'Sowa', b: 'sowę', f: [['e', 50, 60, 25, 31, 0], ['p', [28, 38, 28, 14, 44, 32]], ['p', [72, 38, 72, 14, 56, 32]]],
      k: 'Mądrość, nauka, nocne rozmowy.',
      m: 'Długie rozmowy do rana. Pokocha cię ktoś za to, jak myślisz.',
      p: 'Studia, kursy, certyfikaty. Mądra decyzja przyniesie zysk dopiero za kilka miesięcy.',
      r: 'Przeczytaj w tym roku książkę miesięcznie. Albo choćby jedną naprawdę dobrą.' },
    { id: 'kapelusz', n: 'Kapelusz', b: 'kapelusz', f: [['e', 50, 76, 48, 7, 0], ['p', [30, 76, 33, 26, 67, 26, 70, 76]], ['p', [30, 66, 70, 66, 70, 72, 30, 72]]],
      k: 'Nowa rola, elegancja, ukłon.',
      m: 'Ktoś elegancki i z klasą. Możliwe ważne przyjęcie lub uroczystość.',
      p: 'Nowe stanowisko albo nowa rola, w której musisz się odnaleźć. Ludzie zdejmą przed tobą kapelusz.',
      r: 'Dbaj o pierwsze wrażenie: ubiór, ton głosu, punktualność.' },
    { id: 'dlon', n: 'Dłoń', b: 'dłoń', f: [['e', 50, 70, 18, 20, 0], ['l', 36, 56, 28, 16, 10], ['l', 46, 50, 44, 4, 10], ['l', 56, 50, 60, 6, 10], ['l', 65, 56, 74, 20, 10], ['l', 34, 72, 10, 54, 10]],
      k: 'Pomoc, przyjaźń, wyciągnięta ręka.',
      m: 'Ktoś poprosi o twoją rękę, dosłownie albo w przenośni. Ważne będą gesty, nie słowa.',
      p: 'Współpraca, umowa przypieczętowana uściskiem dłoni. Praca rękami da więcej satysfakcji niż zwykle.',
      r: 'Pomagaj i pozwól sobie pomóc. Jedno i drugie jest siłą.' },
    { id: 'chmura', n: 'Chmura', b: 'chmurę', f: [['c', 30, 58, 17], ['c', 50, 46, 21], ['c', 70, 56, 18], ['e', 50, 66, 38, 12, 0]],
      k: 'Zmienność, marzenia, chwilowy smutek.',
      m: 'Bywa pochmurno, ale chmury przechodzą. Nie podejmuj decyzji sercowych w złym nastroju.',
      p: 'Niejasna sytuacja w pracy wyklaruje się do wiosny. Dobre pomysły rodzą się, gdy bujasz w obłokach.',
      r: 'Pozwól sobie na gorsze dni bez wyrzutów. Po nich przychodzi przejaśnienie.' },
    { id: 'kotwica', n: 'Kotwica', b: 'kotwicę', f: [['l', 50, 22, 50, 84, 7], ['o', 50, 14, 8, 5], ['l', 34, 32, 66, 32, 6], ['w', 7, 18, 62, 30, 80, 50, 88, 70, 80, 82, 62], ['p', [12, 66, 18, 54, 26, 64]], ['p', [88, 66, 82, 54, 74, 64]]],
      k: 'Stałość, bezpieczeństwo, przystań.',
      m: 'Ktoś, przy kim się uspokoisz. Związek z kotwicą przetrwa sztormy.',
      p: 'Stała praca, pewny kontrakt, bezpieczna przystań. Dobry rok, żeby osiąść, a nie skakać.',
      r: 'Wybierz jedno miejsce, jedną sprawę i jednego człowieka, na których naprawdę ci zależy.' },
    { id: 'choinka', n: 'Choinka', b: 'choinkę', f: [['p', [50, 6, 72, 38, 62, 38, 80, 62, 66, 62, 88, 86, 12, 86, 34, 62, 20, 62, 38, 38, 28, 38]], ['l', 50, 84, 50, 96, 9]],
      k: 'Rodzina, święta, nadzieja na lepsze.',
      m: 'Ciepło rodzinnych świąt. Możesz poznać kogoś przy rodzinnym stole lub dzięki bliskim.',
      p: 'Rok zakończy się lepiej, niż się zaczął. Premie i prezenty przyjdą bliżej grudnia.',
      r: 'Spędzaj więcej czasu z najbliższymi, nie tylko od święta.' },
    { id: 'zamek', n: 'Zamek', b: 'zamek', f: [['p', [10, 90, 10, 30, 20, 30, 20, 40, 30, 40, 30, 30, 40, 30, 40, 40, 60, 40, 60, 30, 70, 30, 70, 40, 80, 40, 80, 30, 90, 30, 90, 90, 60, 90, 60, 70, 40, 70, 40, 90]]],
      k: 'Bezpieczeństwo, ambicja, marzenia o wielkości.',
      m: 'Ktoś zbuduje dla ciebie bezpieczne miejsce. Albo ty dla kogoś. Uważaj tylko, żeby mury nie odgrodziły was od świata.',
      p: 'Duży projekt, który przyniesie stabilność na lata. Możliwy zakup nieruchomości.',
      r: 'Buduj solidnie, nawet jeśli wolniej.' }
  ];

  // Wróżba z kubków (andrzejki): co leży pod kubkiem
  // ikona: elementy jak w KSZTALTY, k krótko, t opis
  var KUBKI = [
    { id: 'obraczka', n: 'Obrączka', k: 'Ślub lub zaręczyny', ik: [['o', 50, 55, 24, 9]],
      t: 'Najbardziej wyczekiwana andrzejkowa wróżba: w ciągu roku wydarzy się coś, co zwiąże cię z ukochaną osobą na dłużej. Zaręczyny, ślub albo poważna rozmowa o wspólnej przyszłości.' },
    { id: 'serce', n: 'Serce', k: 'Nowa miłość', ik: [['s', 'M50 86C20 64 10 48 12 34C14 20 32 14 50 32C68 14 86 20 88 34C90 48 80 64 50 86Z']],
      t: 'Ktoś zabije ci serce szybciej. Jeśli już kochasz, uczucie odżyje jak na początku.' },
    { id: 'moneta', n: 'Moneta', k: 'Pieniądze', ik: [['o', 50, 50, 30, 8], ['c', 50, 50, 14]],
      t: 'Rok pod znakiem dostatku: podwyżka, dodatkowe zlecenie, zwrot długu. Pieniądze przyjdą, jeśli dasz im drzwi.' },
    { id: 'klucz', n: 'Klucz', k: 'Własny kąt', ik: [['o', 26, 50, 14, 7], ['l', 39, 50, 90, 50, 7], ['l', 78, 50, 78, 64, 6], ['l', 88, 50, 88, 62, 6]],
      t: 'Nowe mieszkanie, przeprowadzka albo miejsce, w którym wreszcie poczujesz się u siebie.' },
    { id: 'lisc', n: 'Listek', k: 'Rok dla siebie', ik: [['s', 'M50 90C20 70 14 36 50 8C86 36 80 70 50 90Z']],
      t: 'Dawniej listek znaczył „jeszcze rok w panieństwie”. Dziś czytamy go tak: to twój rok, wolny i lekki. Zrób w nim coś dla siebie, zanim zrobisz coś dla kogoś.' },
    { id: 'bilet', n: 'Bilet', k: 'Podróż', ik: [['p', [10, 30, 90, 30, 90, 44, 84, 50, 90, 56, 90, 70, 10, 70, 10, 56, 16, 50, 10, 44]]],
      t: 'Spakujesz walizkę. Wyjazd, który odmieni twoje plany, albo spotkanie w drodze, które zapamiętasz.' },
    { id: 'klos', n: 'Kłos', k: 'Owocna praca', ik: [['l', 50, 94, 50, 30, 4], ['e', 42, 66, 6, 11, -30], ['e', 58, 66, 6, 11, 30], ['e', 42, 48, 6, 11, -30], ['e', 58, 48, 6, 11, 30], ['e', 50, 22, 6, 12, 0]],
      t: 'Plon po ciężkiej pracy. To, co zasiałeś w ostatnich latach, zacznie rosnąć i przynosić korzyść.' },
    { id: 'swieca', n: 'Świeczka', k: 'Zdrowie i spokój', ik: [['p', [40, 44, 60, 44, 60, 92, 40, 92]], ['s', 'M50 10C58 22 60 30 56 36C54 40 46 40 44 36C40 30 42 22 50 10Z']],
      t: 'Spokojny, jasny rok. Dobre zdrowie, domowe ciepło i mniej nerwów niż w zeszłym.' },
    { id: 'list', n: 'List', k: 'Wiadomość z daleka', ik: [['p', [10, 26, 90, 26, 90, 76, 10, 76]]],
      t: 'Ktoś się odezwie po latach albo przyjdzie wiadomość, która zmieni plany. Sprawdzaj skrzynkę.' },
    { id: 'pusty', n: 'Pusty kubek', k: 'Wszystko w twoich rękach', ik: [],
      t: 'Nic nie leży pod kubkiem, więc nic nie jest przesądzone. Ten rok napiszesz sam, od pierwszej strony.' }
  ];

  // Noworoczny los (inspiracja: japońskie omikuji). Stopnie od najlepszego.
  var LOS_STOPNIE = [
    { n: 'Wielka pomyślność', s: 2, k: 'Rzadki los. Rok sprzyja śmiałym planom.' },
    { n: 'Pomyślność', s: 2, k: 'Dobry los. Większość spraw pójdzie po twojej myśli.' },
    { n: 'Mała pomyślność', s: 1, k: 'Dobry los dla cierpliwych. Szczęście przyjdzie w drobnych rzeczach.' },
    { n: 'Pomyślność w drodze', s: 1, k: 'Szczęście jest w drodze. Zacznie się później, ale przyjdzie.' },
    { n: 'Los niepewny', s: 0, k: 'Wszystko jest jeszcze możliwe. Wiele zależy od pierwszych tygodni roku.' },
    { n: 'Przestroga', s: 0, k: 'Los ostrzega, a nie wyrokuje. Uważność zamieni go w dobry rok.' }
  ];
  var LOS_WAGI = [8, 22, 24, 20, 16, 10];
  // dla każdej sprawy trzy poziomy: [0] przestroga, [1] umiarkowanie, [2] pomyślnie; po dwa warianty
  var LOS_SPRAWY = [
    ['Życzenie', [['Spełni się, jeśli zmienisz drogę, którą do niego idziesz.', 'Nie przyjdzie samo. Zapisz je i wróć do niego w marcu.'],
      ['Spełni się w połowie, a druga połowa zależy od ciebie.', 'Spełni się później, niż chcesz, ale w lepszej postaci.'],
      ['Spełni się. Nie zmieniaj go w ostatniej chwili.', 'Spełni się szybciej, niż myślisz. Bądź gotowy.']]],
    ['Miłość', [['Nie szukaj na siłę. Najpierw zadbaj o siebie.', 'Uważaj na słowa w złości. Trudno je potem cofnąć.'],
      ['Uczucie rośnie powoli. Nie poganiaj go.', 'Odpowiedź przyjdzie przez wspólnych znajomych.'],
      ['Osoba, o której myślisz, myśli też o tobie.', 'Spotkanie przyjdzie wiosną, w zwyczajnym miejscu.']]],
    ['Praca', [['Nie zmieniaj pracy przed latem. Najpierw zbierz siły.', 'Pilnuj terminów. Mały błąd może urosnąć.'],
      ['Wysiłek zostanie zauważony, choć nie od razu.', 'Lepiej ci pójdzie z kimś do pary niż w pojedynkę.'],
      ['Awans albo nowa propozycja. Przyjmij ją.', 'Twój pomysł zostanie przyjęty. Zgłoś go śmiało.']]],
    ['Pieniądze', [['Nie pożyczaj dużych kwot. Ani komuś, ani od kogoś.', 'Zakupy pod wpływem chwili będą kosztować więcej.'],
      ['Wpływy stałe, wydatki pod kontrolą.', 'Oszczędności rosną wolno, ale pewnie.'],
      ['Przyjdą pieniądze z nieoczekiwanego źródła.', 'Dobry rok na odkładanie i rozsądną inwestycję.']]],
    ['Podróż', [['Odłóż daleki wyjazd na drugą połowę roku.', 'Sprawdź dokumenty i bilety dwa razy.'],
      ['Bliskie wyjazdy udane, dalekie wymagają planu.', 'Najlepiej podróżować w towarzystwie.'],
      ['Podróż przyniesie szczęście. Jedź.', 'W drodze spotkasz kogoś ważnego.']]],
    ['Zdrowie', [['Nie lekceważ zmęczenia. Odpocznij, zanim ciało zmusi.', 'Zrób badania, które odkładasz.'],
      ['Dobre, jeśli zadbasz o sen.', 'Więcej ruchu na świeżym powietrzu doda sił.'],
      ['Silne. Dobry rok na nowy sport.', 'Wracają siły i dobry nastrój.']]],
    ['Zguba', [['Odnajdzie się, ale nie wróci tak jak dawniej.', 'Szukaj u kogoś, komu ją pożyczyłeś.'],
      ['Odnajdzie się w domu, w miejscu, w którym już szukałeś.', 'Wróci, gdy przestaniesz szukać.'],
      ['Odnajdzie się wkrótce.', 'Ktoś ją przyniesie.']]],
    ['Nauka', [['Odpuść jeden cel, żeby dokończyć drugi.', 'Ucz się wcześniej, nie w ostatnią noc.'],
      ['Postępy przyjdą po wytrwałości.', 'Dobry nauczyciel pojawi się w odpowiedniej chwili.'],
      ['Egzaminy pójdą dobrze.', 'Nowa umiejętność otworzy nowe drzwi.']]]
  ];
  var LOS_RADY = [
    'Zacznij od porządku: w szufladzie, w kalendarzu, w głowie.', 'Mów „tak” temu, co cię rozwija, i „nie” temu, co tylko zajmuje czas.',
    'Uśmiech kosztuje mniej niż kłótnia, a zwraca się szybciej.', 'Nie odkładaj na wiosnę tego, co możesz zrobić w styczniu.',
    'Słuchaj ludzi starszych od siebie. I młodszych.', 'Raz w tygodniu zrób coś pierwszy raz.',
    'Dbaj o to, co już masz, zanim zaczniesz gonić za nowym.', 'Szczęście lubi ludzi, którzy wstają wcześnie.',
    'Bądź cierpliwy z innymi tak, jak chciałbyś, żeby byli cierpliwi z tobą.', 'Dobre słowo na początku dnia zmienia cały dzień.'
  ];
  var LOS_KOLORY = ['złoty', 'bordowy', 'granatowy', 'srebrny', 'butelkowa zieleń', 'kremowy', 'miodowy', 'śliwkowy', 'turkusowy', 'szafirowy'];

  // 12 winogron o północy (zwyczaj hiszpański): wróżba na każdy miesiąc
  var MIESIACE = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
  var SLODKIE = [
    ['Odwaga', 'Zrobisz coś, na co długo brakowało ci śmiałości.'], ['Spotkanie', 'Poznasz kogoś, kto zostanie z tobą na dłużej.'],
    ['Pieniądze', 'Przyjdzie wpływ, na który nie liczysz.'], ['Spokój', 'Wreszcie odpoczniesz naprawdę, bez wyrzutów.'],
    ['Miłość', 'Czułość, randka albo ważne słowa.'], ['Podróż', 'Wyjazd, który zapamiętasz na lata.'],
    ['Sukces', 'Zakończysz sprawę, która ciągnęła się od dawna.'], ['Radość', 'Dużo śmiechu i dobrego towarzystwa.'],
    ['Zdrowie', 'Wracają siły, chce się wstawać rano.'], ['Wiadomość', 'Dostaniesz odpowiedź, na którą czekasz.'],
    ['Przyjaźń', 'Ktoś bliski pokaże, że możesz na niego liczyć.'], ['Pomysł', 'Wpadniesz na pomysł, który dużo zmieni.'],
    ['Nauka', 'Szybko nauczysz się czegoś nowego.'], ['Dom', 'Dobry czas na zmiany w domu i porządki.'],
    ['Szczęście', 'Drobne przypadki ułożą się na twoją korzyść.'], ['Uznanie', 'Ktoś głośno doceni twoją pracę.'],
    ['Lekkość', 'Sprawy, które ciążyły, staną się łatwiejsze.'], ['Prezent', 'Dostaniesz coś, co sprawi ci dużo radości.'],
    ['Pojednanie', 'Zgoda z kimś, z kim było ci nie po drodze.'], ['Rodzina', 'Ciepłe chwile w gronie najbliższych.'],
    ['Okazja', 'Pojawi się szansa. Rozpoznasz ją, bo przyjdzie cicho.'], ['Energia', 'Zrobisz więcej niż zwykle i bez zmęczenia.'],
    ['Twórczość', 'Coś stworzysz i będziesz z tego dumny.'], ['Wolność', 'Uwolnisz się od czegoś, co cię ograniczało.']
  ];
  var KWASNE = [
    ['Cierpliwość', 'Nie wszystko pójdzie od razu. Poczekaj z decyzjami.'], ['Uważność', 'Sprawdzaj dwa razy umowy i rachunki.'],
    ['Odpoczynek', 'Ciało poprosi o przerwę. Daj mu ją wcześniej.'], ['Rozmowa', 'Nieporozumienie wyjaśni się tylko wprost.'],
    ['Porządek', 'Bałagan w sprawach do załatwienia. Zrób listę.'], ['Oszczędność', 'Mniej wydawaj na rzeczy na chwilę.'],
    ['Granice', 'Ktoś będzie chciał więcej, niż możesz dać. Powiedz „nie”.'], ['Spokój', 'Nie daj się wciągnąć w cudzą kłótnię.'],
    ['Zdrowie', 'Wyśpij się i nie lekceważ przeziębienia.'], ['Plan B', 'Coś się przesunie. Miej drugie wyjście.'],
    ['Szczerość', 'Nie obiecuj, jeśli nie masz pewności.'], ['Wytrwałość', 'Trudniejszy miesiąc, który zahartuje cię na resztę roku.']
  ];

  // Wróżba z butami: o co wróżymy
  var BUTY_CEL = [
    { id: 'slub', n: 'Kto pierwszy stanie na ślubnym kobiercu', k: 'pierwszy stanie na ślubnym kobiercu', kf: 'pierwsza stanie na ślubnym kobiercu' },
    { id: 'milosc', n: 'Kto pierwszy spotka wielką miłość', k: 'pierwszy spotka wielką miłość', kf: 'pierwsza spotka wielką miłość' },
    { id: 'podroz', n: 'Kto pierwszy wyruszy w wielką podróż', k: 'pierwszy wyruszy w wielką podróż', kf: 'pierwsza wyruszy w wielką podróż' },
    { id: 'postan', n: 'Kto pierwszy spełni noworoczne postanowienie', k: 'pierwszy spełni postanowienie', kf: 'pierwsza spełni postanowienie' }
  ];

  // Spalone życzenie: pierwszy krok według tematu życzenia (rozpoznawany lokalnie, w przeglądarce)
  var ZYCZ_TEMATY = [
    { id: 'milosc', s: ['miło', 'kocha', 'związ', 'partner', 'chłop', 'dziewczy', 'mąż', 'męż', 'żon', 'ślub', 'randk', 'serc'], krok: 'W styczniu zrób jedną rzecz, która zbliża: zaproś kogoś na kawę, napisz pierwszy albo powiedz bliskiej osobie coś miłego bez okazji.' },
    { id: 'praca', s: ['prac', 'awans', 'szef', 'firm', 'kariera', 'zawod', 'biznes', 'klient', 'etat'], krok: 'Do końca stycznia zaktualizuj CV albo porozmawiaj z przełożonym o tym, czego chcesz. Życzenie zawodowe lubi, gdy ktoś o nim wie.' },
    { id: 'pieniadze', s: ['pieni', 'kas', 'zarob', 'oszczęd', 'dług', 'kredyt', 'bogat', 'wygr', 'zł', 'pensj', 'podwyż'], krok: 'Załóż osobne konto lub skarbonkę na to życzenie i wpłać pierwszą kwotę jeszcze w styczniu, choćby symboliczną.' },
    { id: 'zdrowie', s: ['zdrow', 'chor', 'schud', 'wag', 'sport', 'bieg', 'siłown', 'sen', 'ciąż', 'dziec'], krok: 'Umów jedną wizytę albo badanie, które odkładasz, i wybierz jeden mały nawyk na pierwszy tydzień roku.' },
    { id: 'podroz', s: ['podró', 'wyjaz', 'wakac', 'urlop', 'zwiedz', 'samolot', 'morz', 'gór'], krok: 'Wybierz termin i odłóż pierwsze pieniądze na wyjazd. Podróż z datą w kalendarzu zdarza się dwa razy częściej.' },
    { id: 'dom', s: ['dom', 'mieszk', 'przeprow', 'remont', 'działk', 'ogród'], krok: 'Spisz, czego potrzebujesz od nowego miejsca, i obejrzyj pierwsze oferty jeszcze zimą.' },
    { id: 'nauka', s: ['nauk', 'egzam', 'matur', 'studi', 'kurs', 'język', 'angiel', 'szkoł', 'zdać', 'zdam'], krok: 'Ustal stałą porę nauki, choćby 20 minut dziennie, i zacznij w pierwszy poniedziałek roku.' }
  ];
  var ZYCZ_OGOLNY = 'Zapisz w kalendarzu jedną konkretną rzecz, którą zrobisz dla tego życzenia w pierwszym tygodniu stycznia. Życzenie, które dostaje datę, zaczyna się spełniać.';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // figura → elementy SVG (do stron i ikon)
  function svg(f, kol) {
    kol = kol || 'currentColor';
    return f.map(function (e) {
      var t = e[0];
      if (t === 'c') return '<circle cx="' + e[1] + '" cy="' + e[2] + '" r="' + e[3] + '" fill="' + kol + '"/>';
      if (t === 'e') return '<ellipse cx="' + e[1] + '" cy="' + e[2] + '" rx="' + e[3] + '" ry="' + e[4] + '"' + (e[5] ? ' transform="rotate(' + e[5] + ' ' + e[1] + ' ' + e[2] + ')"' : '') + ' fill="' + kol + '"/>';
      if (t === 'p') return '<polygon points="' + e[1].join(' ') + '" fill="' + kol + '"/>';
      if (t === 'l') return '<line x1="' + e[1] + '" y1="' + e[2] + '" x2="' + e[3] + '" y2="' + e[4] + '" stroke="' + kol + '" stroke-width="' + e[5] + '" stroke-linecap="round"/>';
      if (t === 'o') return '<circle cx="' + e[1] + '" cy="' + e[2] + '" r="' + e[3] + '" fill="none" stroke="' + kol + '" stroke-width="' + e[4] + '"/>';
      if (t === 'w') return '<polyline points="' + e.slice(2).join(' ') + '" fill="none" stroke="' + kol + '" stroke-width="' + e[1] + '" stroke-linecap="round" stroke-linejoin="round"/>';
      if (t === 's') return '<path d="' + e[1] + '" fill="' + kol + '"/>';
      return '';
    }).join('');
  }

  var WR = { KSZTALTY: KSZTALTY, KUBKI: KUBKI, LOS_STOPNIE: LOS_STOPNIE, LOS_WAGI: LOS_WAGI, LOS_SPRAWY: LOS_SPRAWY, LOS_RADY: LOS_RADY, LOS_KOLORY: LOS_KOLORY,
    MIESIACE: MIESIACE, SLODKIE: SLODKIE, KWASNE: KWASNE, BUTY_CEL: BUTY_CEL, ZYCZ_TEMATY: ZYCZ_TEMATY, ZYCZ_OGOLNY: ZYCZ_OGOLNY, esc: esc, svg: svg };
  if (typeof module === 'object' && module.exports) module.exports = WR; else root.WR = WR;
})(this);
