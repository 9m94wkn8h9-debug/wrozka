// Planety w znakach (krótko, do wyniku z datami urodzenia) i relacje planet dwóch osób.
// KS: Księżyc w znaku = czego potrzebuje emocjonalnie; WE: Wenus = jak kocha i co uważa za romantyczne; MA: Mars = jak zdobywa i co rozpala.
Z.KS = [
  'potrzebuje szybkich reakcji, szczerości i tego, żeby kłótnia kończyła się w kilka minut',
  'potrzebuje spokoju, przytulania i przewidywalności; źle znosi nagłe zmiany planów',
  'potrzebuje rozmowy o tym, co czuje, i lekkości; ciężką atmosferę rozładowuje żartem',
  'potrzebuje domu, czułości i zapewnień o miłości; bardzo przeżywa chłód',
  'potrzebuje uwagi, docenienia i ciepłych słów; gaśnie bez uwagi',
  'potrzebuje porządku, konkretnej pomocy i spokojnej rutyny; troskę okazuje czynami',
  'potrzebuje harmonii, uprzejmości i bycia we dwoje; kłótnie wytrącają z równowagi',
  'potrzebuje głębi, pełnej szczerości i lojalności; nie znosi półprawd',
  'potrzebuje swobody, optymizmu i wspólnych planów; źle się czuje w zamknięciu',
  'potrzebuje stabilności i szacunku; uczucia pokazuje odpowiedzialnością, nie słowami',
  'potrzebuje przestrzeni i przyjaźni; emocje woli najpierw przemyśleć',
  'potrzebuje czułości, wyrozumiałości i chwil ciszy; chłonie nastroje otoczenia'
];
Z.WE = [
  'kocha spontanicznie i odważnie, lubi zdobywać i dać się zdobyć',
  'kocha zmysłowo i wiernie: dotyk, dobra kolacja, prezent z myślą',
  'kocha rozmową, flirtem i humorem; uwodzi słowem',
  'kocha opiekuńczo, z sentymentem; romantyczny jest dla niego wspólny dom',
  'kocha hojnie i teatralnie; lubi wielkie gesty i podziw',
  'kocha dyskretnie i praktycznie; romantyzmem jest dla niego pomoc i uważność',
  'kocha elegancko i romantycznie; ceni piękno, takt i partnerstwo na równi',
  'kocha namiętnie i zaborczo; chce całej prawdy i całej bliskości',
  'kocha swobodnie i z entuzjazmem; romantyczna jest dla niego wspólna przygoda',
  'kocha poważnie i lojalnie; okazuje uczucie przez stałość i wspólne cele',
  'kocha po przyjacielsku i nietypowo; potrzebuje wolności w bliskości',
  'kocha marzycielsko i bezwarunkowo; szuka bratniej duszy'
];
Z.MA = [
  'działa wprost i szybko; rozpala go wyzwanie',
  'działa powoli, ale wytrwale; rozpala go zmysłowość i spokój',
  'działa słowem i pomysłem; rozpala go błyskotliwość',
  'działa ostrożnie, okrężną drogą; rozpala go poczucie bliskości',
  'działa z rozmachem i dumą; rozpala go podziw',
  'działa precyzyjnie i z namysłem; rozpala go zaufanie i dyskrecja',
  'działa z wdziękiem, unika konfrontacji; rozpala go elegancja i flirt',
  'działa intensywnie i strategicznie; rozpala go tajemnica i głębia',
  'działa spontanicznie i z humorem; rozpala go przygoda',
  'działa cierpliwie i z planem; rozpala go dojrzałość i pewność siebie',
  'działa niekonwencjonalnie; rozpala go oryginalność i swoboda',
  'działa intuicyjnie i miękko; rozpala go romantyzm i czułość'
];

// Relacje planet dwóch osób według odległości znaków. Klasy: kon (ten sam znak), har (trygon), wsp (sekstyl),
// kw (kwadrat), opp (opozycja), obc (znaki sąsiednie albo kwinkunks)
Z.KLASA = { 0: 'kon', 1: 'obc', 2: 'wsp', 3: 'kw', 4: 'har', 5: 'obc', 6: 'opp' };
Z.PKT = { kon: 84, har: 93, wsp: 85, kw: 46, opp: 70, obc: 56 };
Z.PR = {
  ks: { t: 'Uczucia', o: 'Księżyc i Księżyc',
    kon: 'Wasze Księżyce są w tym samym znaku. Macie podobne potrzeby emocjonalne i podobnie reagujecie na stres, więc czujecie się przy sobie jak w domu.',
    har: 'Wasze Księżyce są w tym samym żywiole. Emocjonalnie nadajecie na tych samych falach: łatwo się pocieszacie i rzadko się ranicie bez powodu.',
    wsp: 'Wasze Księżyce tworzą przyjazny sekstyl. Uczucia płyną spokojnie, a różnice w nastrojach raczej się uzupełniają, niż przeszkadzają.',
    kw: 'Wasze Księżyce są w kwadracie. W trudnych chwilach każde z was potrzebuje czegoś innego. Warto mówić wprost, czego potrzebujecie, zamiast czekać, aż druga osoba się domyśli.',
    opp: 'Wasze Księżyce są naprzeciw siebie. Przyciągacie się, bo każde z was ma to, czego brakuje drugiemu, ale bez cierpliwości łatwo o huśtawkę nastrojów.',
    obc: 'Wasze Księżyce mówią różnymi językami emocji. To nie przeszkoda, tylko zadanie: uczcie się nawzajem, jak wygląda troska po drugiej stronie.' },
  sk: { t: 'Słońce i Księżyc', o: 'Słońce jednej osoby i Księżyc drugiej',
    kon: 'Słońce jednej osoby stoi w znaku Księżyca drugiej. To klasyczny znak dobrej pary: jedno daje kierunek, drugie czuje się zrozumiane.',
    har: 'Słońce jednej osoby harmonizuje z Księżycem drugiej. Wola i uczucia się wspierają, więc łatwo podejmujecie wspólne decyzje.',
    wsp: 'Słońce jednej osoby wspiera Księżyc drugiej. Dobrze się czujecie w swoim towarzystwie i macie podobny rytm dnia.',
    kw: 'Słońce jednej osoby drażni Księżyc drugiej. Czasem jedno działa, gdy drugie potrzebuje odpocząć; warto umawiać się na wspólne tempo.',
    opp: 'Słońce jednej osoby jest naprzeciw Księżyca drugiej. Silne przyciąganie i poczucie dopełnienia, a czasem przeciąganie liny.',
    obc: 'Słońce i Księżyc są tu w dalekich znakach, więc wasze rytmy są różne. Pomaga wspólny rytuał: stała pora rozmowy albo spaceru.' },
  wm: { t: 'Przyciąganie', o: 'Wenus jednej osoby i Mars drugiej',
    kon: 'Wenus jednej osoby stoi w znaku Marsa drugiej. To jedno z najsilniejszych połączeń namiętności: chemia jest od pierwszego spojrzenia.',
    har: 'Wenus i Mars są w tym samym żywiole. Przyciąganie jest naturalne i spokojne, bez gierek, a czułość łatwo zamienia się w namiętność.',
    wsp: 'Wenus i Mars tworzą sekstyl. Flirt przychodzi łatwo, a bliskość rośnie razem z przyjaźnią.',
    kw: 'Wenus i Mars są w kwadracie. Iskrzy mocno, także w kłótniach. Ta para potrafi się godzić bardzo namiętnie.',
    opp: 'Wenus i Mars są naprzeciw siebie. Klasyczne przyciąganie przeciwieństw: dużo pożądania i fascynacji tym, co inne.',
    obc: 'Wenus i Mars są w dalekich znakach. Namiętność nie wybucha sama, rośnie z czasem, z zaufaniem i wspólnymi przeżyciami.' },
  me: { t: 'Rozmowa', o: 'Merkury i Merkury',
    kon: 'Wasze Merkury są w tym samym znaku: myślicie podobnie, kończycie za siebie zdania i rzadko się nie rozumiecie.',
    har: 'Wasze Merkury są w tym samym żywiole: rozmowa płynie łatwo, a wspólne decyzje zapadają bez długich dyskusji.',
    wsp: 'Wasze Merkury tworzą sekstyl: lubicie ze sobą rozmawiać i dobrze się uzupełniacie w pomysłach.',
    kw: 'Wasze Merkury są w kwadracie: myślicie innym tokiem, więc łatwo o nieporozumienia. Dopytujcie, zanim się obrazicie.',
    opp: 'Wasze Merkury są naprzeciw siebie: macie odmienne punkty widzenia, co daje ciekawe dyskusje, ale też spory o rację.',
    obc: 'Wasze Merkury są w dalekich znakach: inaczej mówicie i słuchacie. Pomaga prosty język i mówienie wprost.' }
};
