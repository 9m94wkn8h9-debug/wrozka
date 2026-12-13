// Pary znaków. P(znak1, znak2, [ogólnie, uczucia, namiętność, rozmowa, zaufanie], krótko, opis, miłość i bliskość,
// codzienność i kłótnie, przyjaźń i praca, 'mocne|strony|3', 'wyzwania|3', rada)
function P(a, b, sc, kr, op, mi, co, pr, plus, minus, rada) {
  Z.pary[a + '-' + b] = { a: a, b: b, sc: sc, kr: kr, op: op, mi: mi, co: co, pr: pr, plus: plus.split('|'), minus: minus.split('|'), rada: rada };
}

P('baran', 'baran', [74, 66, 92, 70, 68],
  'Dwa płomienie: dużo pasji, dużo rywalizacji.',
  'Dwa Barany rozumieją się bez tłumaczenia: oba chcą żyć szybko, mówić wprost i nie tracić czasu na podchody. Taki związek startuje z impetem, pełen przygód, sportu i spontanicznych decyzji. Kłopot zaczyna się, gdy oba chcą prowadzić naraz. Wtedy zwykła różnica zdań zamienia się w pojedynek o to, kto ma rację. Ta para jest szczęśliwa, gdy energię kieruje na wspólny cel, a nie przeciwko sobie.',
  'Namiętność jest tu ogromna i bezpośrednia. Iskrzy od pierwszego spotkania, a kłótnie często kończą się równie gorącym godzeniem. Brakuje czasem czułości w spokojne dni.',
  'Kłótnie są głośne i krótkie. Dobrze, że żadne nie chowa urazy, gorzej, że żadne nie lubi ustępować. Pomaga podział: każde ma swój obszar, w którym decyduje.',
  'Jako przyjaciele i współpracownicy działają błyskawicznie. Świetnie zaczynają projekty, gorzej je kończą, bo oba szybko się nudzą.',
  'wspólna energia i odwaga|szczerość bez gierek|szybkie godzenie się',
  'walka o przywództwo|niecierpliwość|brak czułości na co dzień',
  'Ustalcie, kto w czym decyduje, i ścigajcie się razem z kimś trzecim, a nie ze sobą nawzajem.');

P('baran', 'byk', [58, 56, 80, 50, 62],
  'Pośpiech spotyka cierpliwość: przyciąganie i tarcia.',
  'Baran żyje teraz i zaraz, Byk woli spokojnie, sprawdzone i na długo. Na początku to bardzo pociągające: Baran zachwyca się zmysłowym spokojem Byka, Byk energią Barana. Z czasem różnica tempa zaczyna uwierać. Baran czuje się hamowany, Byk poganiany. Ta para potrafi stworzyć dobry związek, jeśli Baran nauczy się cierpliwości, a Byk zgodzi się czasem na spontaniczność.',
  'W sypialni jest dobrze: Mars Barana i Wenus Byka to klasyczna para pożądania. Byk wnosi zmysłowość, Baran zapał. Trzeba tylko zgrać tempo.',
  'Baran chce zmieniać, Byk chce zostawić jak jest. Spory dotyczą pieniędzy, planów i tego, kto komu ustępuje. Byk długo milczy, a potem wybucha mocniej niż Baran.',
  'W pracy uzupełniają się dobrze: Baran rozpoczyna, Byk doprowadza do końca. W przyjaźni bywa różnie, bo mają inne pomysły na wolny czas.',
  'silne fizyczne przyciąganie|odwaga i wytrwałość razem|Byk daje Baranowi oparcie',
  'różne tempo życia|upór po obu stronach|spory o pieniądze i plany',
  'Dzielcie decyzje na szybkie (Baran) i długoterminowe (Byk). Każde z was ma rację, tylko w innej sprawie.');

P('baran', 'bliznieta', [83, 72, 84, 90, 72],
  'Ogień i powietrze: zabawa, ruch i świetna rozmowa.',
  'To jedna z najweselszych par zodiaku. Baran daje Bliźniętom odwagę i działanie, Bliźnięta dają Baranowi pomysły, humor i lekkość. Razem nie znają nudy: spontaniczne wyjazdy, długie rozmowy, nowe hobby co miesiąc. Obie strony cenią wolność, więc nie duszą się nawzajem. Wyzwaniem jest głębia: w tym związku łatwo o zabawę, trudniej o rozmowę o uczuciach i o zobowiązaniach.',
  'Flirt jest tu sztuką. Bliźnięta rozpalają Barana słowem, Baran Bliźnięta zdecydowaniem. Namiętność rośnie, gdy jest w niej element zabawy i niespodzianki.',
  'Kłótnie są szybkie i często kończą się żartem. Bliźnięta umieją rozbroić złość Barana. Gorzej bywa z obowiązkami domowymi, bo oba znaki wolą robić coś ciekawszego.',
  'Jako przyjaciele są nierozłączni w przygodach. W pracy świetnie sprzedają, zaczynają i wymyślają, ale potrzebują kogoś do pilnowania szczegółów.',
  'humor i lekkość|wspólna ciekawość świata|wzajemna swoboda',
  'unikanie poważnych rozmów|niecierpliwość|chaos w codziennych sprawach',
  'Raz w tygodniu porozmawiajcie na serio, bez żartów. Reszta przyjdzie sama.');

P('baran', 'rak', [47, 52, 66, 42, 50],
  'Ogień i woda: opieka spotyka niezależność.',
  'Baran i Rak to dwa znaki kardynalne, czyli oba lubią decydować, tylko każdy o czym innym. Baran patrzy na świat zewnętrzny, Rak na dom i bliskich. Rak potrzebuje czułości i zapewnień, a Baran mówi wprost i bywa szorstki, nie zdając sobie z tego sprawy. Ta para może się wiele nauczyć: Baran opiekuńczości, Rak odwagi. Potrzeba jednak dużo uważności, bo łatwo tu o zranienie.',
  'Przyciąganie bywa silne, zwłaszcza na początku: Baran chce chronić, Rak lubi czuć się chroniony. Z czasem Rak potrzebuje więcej delikatności, niż Baran naturalnie daje.',
  'Baran wybucha i zapomina, Rak pamięta długo i zamyka się w sobie. Kłótnia trwa więc u Raka dużo dłużej. Pomaga szybkie, szczere „przepraszam” i przytulenie.',
  'W przyjaźni Rak bywa dla Barana bezpieczną przystanią. W pracy mają różne priorytety: Baran wynik, Rak atmosferę i ludzi.',
  'Baran daje Rakowi odwagę|Rak daje Baranowi dom|silna potrzeba ochrony bliskich',
  'różna wrażliwość|ostre słowa ranią|inne potrzeby co do czasu wolnego',
  'Baranie: mów łagodniej, niż myślisz, że trzeba. Raku: mów wprost, czego potrzebujesz, zamiast czekać.');

P('baran', 'lew', [93, 86, 96, 84, 88],
  'Dwa ognie, jedna scena: wielka namiętność i lojalność.',
  'To jedno z najbardziej gorących połączeń zodiaku. Baran podziwia pewność siebie i hojność Lwa, Lew uwielbia odwagę i zapał Barana. Oba znaki są szczere, pełne energii i lubią żyć głośno. Mają podobne poczucie humoru i podobny pomysł na życie: dużo przeżyć, mało nudy. Jedyne ryzyko to duma. Gdy obie strony chcą być w centrum, trzeba umieć oddać drugiej osobie scenę.',
  'Namiętność jest tu wielka i teatralna. Lew lubi być uwodzony, Baran lubi zdobywać, więc obie strony dostają to, czego chcą. Romantyczne gesty Lwa bardzo działają na Barana.',
  'Kłótnie są głośne, ale uczciwe. Baran musi pamiętać, że Lew nie znosi krytyki publicznie, a Lew, że Baran nie lubi, gdy ktoś mu rozkazuje.',
  'Jako przyjaciele są lojalni i hojni wobec siebie. W pracy Lew dobrze prowadzi, a Baran przebija się przez przeszkody. Razem mogą wiele.',
  'ta sama energia i humor|wzajemny podziw|lojalność i hojność',
  'duma i rywalizacja|walka o uwagę|wybuchowość',
  'Chwalcie się nawzajem częściej, niż wydaje się potrzebne. Ta para żyje z podziwu.');

P('baran', 'panna', [50, 50, 58, 54, 60],
  'Spontaniczność spotyka precyzję: dużo nauki dla obu.',
  'Baran działa, zanim pomyśli, Panna myśli, zanim zadziała. Na początku Panna jest zafascynowana odwagą Barana, a Baran rzetelnością Panny. W codzienności te różnice szybko wychodzą na jaw. Panna zauważa każdy szczegół i chętnie poprawia, a Baran nie znosi uwag. Baran pogania, Panna planuje. Mimo to ta para może dobrze funkcjonować, jeśli Panna przestanie krytykować, a Baran zacznie doceniać jej troskę.',
  'Namiętność wymaga czasu. Baran chce od razu, Panna potrzebuje zaufania i spokoju. Gdy Panna się otworzy, potrafi zaskoczyć, ale Baran musi umieć poczekać.',
  'Spory dotyczą porządku, punktualności i sposobu robienia rzeczy. Panna mówi, jak powinno być, Baran robi po swojemu. Pomaga wyraźny podział obowiązków.',
  'W pracy mogą być świetnym duetem: Baran zaczyna i walczy, Panna dopracowuje. W przyjaźni bywają dla siebie zbyt różni.',
  'Panna porządkuje pomysły Barana|Baran dodaje Pannie odwagi|razem dużo załatwiają',
  'krytyka i niecierpliwość|inne tempo|różne podejście do ryzyka',
  'Panno, zamiast poprawiać, chwal. Baranie, zanim coś zrobisz, zapytaj o zdanie. To wystarczy na dużo.');

P('baran', 'waga', [72, 68, 88, 70, 64],
  'Przeciwieństwa, które się przyciągają: „ja” spotyka „my”.',
  'Baran i Waga leżą naprzeciw siebie w zodiaku, więc każde ma to, czego brakuje drugiemu. Baran myśli o sobie i działa, Waga myśli o parze i dyplomatycznie szuka kompromisu. Ta różnica bardzo przyciąga: Baran podziwia wdzięk Wagi, Waga odwagę Barana. Z czasem Waga może czuć, że Baran ją przytłacza, a Baran, że Waga za długo się waha. Gdy się dogadają, tworzą parę idealnie zbalansowaną.',
  'Chemia jest silna, to jedno z klasycznych par uwodzenia. Waga lubi romantyzm i elegancję, Baran zapał i bezpośredniość. Razem jest namiętnie i pięknie, jeśli Baran nie zapomni o czułości.',
  'Baran mówi wprost, Waga unika konfliktu. Gdy Waga przemilczy za dużo, później wybucha. Pomagają rozmowy na spokojnie, zanim emocje urosną.',
  'W pracy Waga negocjuje, a Baran wykonuje. W przyjaźni Waga uczy Barana taktu, Baran Wagę stanowczości.',
  'silne przyciąganie|uzupełnianie się|Waga łagodzi, Baran decyduje',
  'Waga unika sporów, Baran ich szuka|niecierpliwość wobec niezdecydowania|różna potrzeba harmonii',
  'Decydujcie razem, ale z terminem. Waga ma czas na zastanowienie, Baran dostaje odpowiedź.');

P('baran', 'skorpion', [55, 52, 94, 46, 44],
  'Dwa znaki Marsa: wulkan namiętności i walka o władzę.',
  'Oba znaki mają w sobie Marsa, więc to połączenie jest pełne intensywności. Baran walczy otwarcie, Skorpion strategicznie i po cichu. Fascynują się sobą od pierwszej chwili, bo oba są odważne, silne i nie znoszą nudy. Problem w tym, że Skorpion potrzebuje pełnej kontroli i głębi, a Baran wolności i prostoty. Gdy zbudują zaufanie, mogą stworzyć bardzo silny związek, ale zwykle nie jest on spokojny.',
  'Namiętność jest tu jedną z najsilniejszych w zodiaku. Seks bywa dla tej pary sposobem na rozwiązywanie napięć. Kłopot w tym, że namiętność nie zastąpi rozmowy.',
  'Baran wybucha, a Skorpion pamięta. Zazdrość Skorpiona i potrzeba swobody Barana łatwo się zderzają. Ta para musi mieć jasne zasady co do zaufania.',
  'W pracy mogą być bardzo skuteczni, jeśli mają wspólnego przeciwnika. W przyjaźni szanują swoją siłę, ale rzadko zwierzają się sobie do końca.',
  'ogromna namiętność|odwaga i determinacja|wzajemny szacunek dla siły',
  'zazdrość i kontrola|walka o władzę|różne podejście do zaufania',
  'Ustalcie na początku, co znaczy dla was wierność i wolność. Bez tego Mars w was obu zacznie walczyć.');

P('baran', 'strzelec', [92, 84, 90, 88, 84],
  'Dwa ognie w podróży: przygoda, śmiech i wolność.',
  'Baran i Strzelec to para wiecznych podróżników. Oba kochają ruch, przygodę i szczerość, oba źle znoszą rutynę i kontrolę. Strzelec dodaje Baranowi szerszej perspektywy i humoru, Baran Strzelcowi determinacji. Razem dużo się śmieją i dużo przeżywają. To jeden z tych związków, w których partner jest też najlepszym przyjacielem. Ryzyko to brak stabilności, bo nikt nie chce pilnować rachunków.',
  'Namiętność jest spontaniczna i radosna. Ta para kocha się w przygodzie, w podróży, w nowych miejscach. Nie potrzebuje wielkich scen, wystarczy wspólna zabawa.',
  'Oba znaki mówią wprost, więc czasem za ostro. Na szczęście żadne nie chowa urazy. Gorzej z codziennymi sprawami: rachunki, terminy, porządek.',
  'Jako przyjaciele są nierozłączni. W pracy świetni w nowych projektach, podróżach służbowych i sprzedaży, słabsi w rutynie.',
  'wspólna miłość do wolności|humor i optymizm|przyjaźń w związku',
  'brak stabilności|zbyt ostre słowa|odkładanie obowiązków',
  'Zaplanujcie wspólną przygodę, a obok niej jeden nudny, wspólny obowiązek. Dzięki temu związek ma i skrzydła, i korzenie.');

P('baran', 'koziorozec', [48, 46, 68, 48, 62],
  'Dwie siły z planem: szacunek po walce.',
  'Baran i Koziorożec to dwa znaki kardynalne, które chcą prowadzić, ale robią to inaczej. Baran działa od razu, Koziorożec po namyśle i krok po kroku. Baran może uważać Koziorożca za zbyt poważnego, Koziorożec Barana za nieodpowiedzialnego. Gdy jednak zobaczą w sobie sojuszników, ta para potrafi dojść bardzo wysoko: energia Barana i strategia Koziorożca to mieszanka sukcesu.',
  'Namiętność potrzebuje czasu. Koziorożec dojrzewa w bliskości powoli, Baran chce od razu. Z czasem Koziorożec potrafi zaskoczyć zmysłowością, której Baran się nie spodziewał.',
  'Spory dotyczą tempa i ryzyka. Koziorożec chce planu, Baran chce działać. Oba są uparte. Pomaga uznanie, że każde ma rację w swojej dziedzinie.',
  'W pracy to jeden z najlepszych duetów: Baran otwiera drzwi, Koziorożec buduje firmę. W przyjaźni potrzebują wspólnego celu.',
  'ambicja i siła|uzupełniające się talenty w pracy|wzajemny szacunek',
  'walka o kierownicę|różne tempo|mało czułości na co dzień',
  'Traktujcie się jak wspólnicy w wielkim projekcie, a nie jak rywale. Wtedy wasza siła się sumuje.');

P('baran', 'wodnik', [82, 70, 82, 88, 76],
  'Odwaga i oryginalność: przyjaciele, którzy się kochają.',
  'Baran i Wodnik to bardzo żywe połączenie. Wodnik wnosi nietypowe pomysły i szerokie spojrzenie, Baran odwagę, żeby je zrealizować. Oba cenią niezależność i nie duszą się nawzajem. Łączy ich ciekawość, humor i chęć zmieniania świata. Czasem brakuje tu ciepła, bo Wodnik bywa zdystansowany, a Baran nie zawsze pamięta o czułości. Ale to związek, w którym nie ma miejsca na nudę.',
  'Przyciąganie rośnie z przyjaźni. Wodnika kręci odwaga i spontaniczność Barana, Barana nieprzewidywalność Wodnika. Eksperymenty są tu mile widziane.',
  'Kłótnie są głównie słowne: Baran gorący, Wodnik chłodny i logiczny. Złość Barana nie działa na Wodnika, a chłód Wodnika złości Barana jeszcze bardziej.',
  'Jako przyjaciele mają mnóstwo wspólnych pomysłów i znajomych. W pracy dobrze sprawdzają się w nowych, nietypowych projektach.',
  'wzajemna swoboda|humor i ciekawość|wspólne pomysły',
  'emocjonalny dystans|upór obu stron|różne sposoby kłócenia się',
  'Pamiętajcie o czułości, nie tylko o przygodzie. Krótkie „tęsknię” robi tu więcej, niż myślicie.');

P('baran', 'ryby', [57, 60, 74, 48, 56],
  'Rycerz i marzyciel: czułość, która potrzebuje ochrony.',
  'Baran i Ryby to sąsiednie znaki, ale z zupełnie innych światów. Baran jest bezpośredni i szybki, Ryby wrażliwe i intuicyjne. Ryby często widzą w Baranie bohatera, który je ochroni, a Baran w Rybach kogoś, kim chce się opiekować. Ta romantyczna dynamika może być piękna, dopóki Baran nie zrani Ryb zbyt ostrym słowem. Ryby potrzebują delikatności, a Baran musi się jej nauczyć.',
  'Namiętność bywa tu bardzo romantyczna. Ryby uwielbiają być zdobywane, Baran zdobywać. Ryby wnoszą czułość i wyobraźnię, Baran zapał.',
  'Baran mówi szybko i ostro, Ryby wycofują się i cierpią w ciszy. Baran może nawet nie wiedzieć, że coś jest nie tak. Ta para potrzebuje regularnego pytania: wszystko w porządku?',
  'W przyjaźni Ryby są dla Barana powiernikiem, Baran dla Ryb obrońcą. W pracy różnią się podejściem, ale wspólne projekty twórcze mogą się udać.',
  'romantyczna dynamika|Baran chroni, Ryby koją|wzajemne uzupełnianie',
  'różna wrażliwość|ostre słowa|Ryby unikają, Baran naciska',
  'Baranie, zwolnij w rozmowie i pytaj o uczucia. Rybo, mów o swoich granicach, zanim się wycofasz.');

P('byk', 'byk', [80, 82, 88, 66, 92],
  'Dwa Byki: spokój, wierność i bardzo wygodna kanapa.',
  'Dwa Byki budują razem przytulny, stabilny świat. Oba cenią wygodę, dobre jedzenie, piękne rzeczy i wierność. Rozumieją swoją potrzebę spokoju i nie zmuszają się nawzajem do zmian. To jeden z najtrwalszych związków zodiaku. Problem pojawia się, gdy oba się uprą, bo wtedy nikt nie ustąpi. Ryzykiem jest też zastój: tak im dobrze, że przestają się rozwijać.',
  'Zmysłowość jest tu na najwyższym poziomie. Wenus rządzi obojgiem, więc dotyk, czułość i przyjemność są dla nich naturalnym językiem miłości.',
  'Kłótnie są rzadkie, ale ciężkie. Gdy dwa Byki się uprą, cisza może trwać dniami. Najlepiej rozmawiać przy dobrym jedzeniu, wtedy łatwiej o kompromis.',
  'Jako przyjaciele są wobec siebie lojalni na całe życie. W pracy są niezawodni, choć potrzebują kogoś, kto wymusi zmiany.',
  'wierność i stabilność|zmysłowość|wspólne wartości',
  'upór po obu stronach|rutyna|opór wobec zmian',
  'Raz na jakiś czas zróbcie coś zupełnie nowego razem. Wasz spokój potrzebuje odrobiny świeżości.');

P('byk', 'bliznieta', [54, 50, 66, 56, 50],
  'Stałość i zmienność: ciekawość, która potrzebuje cierpliwości.',
  'Byk kocha rutynę i sprawdzone ścieżki, Bliźnięta zmiany i nowości. Byk mówi mało i konkretnie, Bliźnięta dużo i o wszystkim. Na początku to może być fascynujące: Byk jest zachwycony błyskotliwością Bliźniąt, Bliźnięta spokojem Byka. Z czasem Byk zaczyna czuć niepokój, gdy Bliźnięta zmieniają plany, a Bliźnięta nudzą się, gdy Byk nie chce wychodzić z domu.',
  'Byk potrzebuje dotyku i stałości, Bliźnięta słów i zabawy. Namiętność może być dobra, jeśli Bliźnięta dodadzą czułości, a Byk trochę fantazji.',
  'Byk źle znosi zmienność nastrojów i planów, Bliźnięta uważają Byka za upartego. Spory bywają o wolny czas i znajomych.',
  'W pracy mogą się uzupełniać: Bliźnięta mają pomysły, Byk je realizuje. W przyjaźni Bliźnięta rozśmieszają Byka, Byk uspokaja Bliźnięta.',
  'Byk daje Bliźniętom oparcie|Bliźnięta dodają Bykowi lekkości|różne talenty w pracy',
  'różne potrzeby co do zmian|niepokój Byka|nuda Bliźniąt',
  'Umówcie się na stały rytuał (dla Byka) i jedną niespodziankę w miesiącu (dla Bliźniąt).');

P('byk', 'rak', [92, 94, 84, 80, 94],
  'Dom pełen ciepła: jedna z najczulszych par zodiaku.',
  'Byk i Rak marzą o tym samym: bezpiecznym, przytulnym domu, w którym jest miejsce na rodzinę, dobre jedzenie i spokojne wieczory. Byk daje Rakowi stabilność i spokój, a Rak Bykowi czułość i opiekę. Oba znaki są lojalne i chcą związku na lata. To połączenie, w którym obie strony czują się kochane i bezpieczne. Wyzwaniem może być tylko zamknięcie się we własnym świecie.',
  'Bliskość jest tu ciepła i zmysłowa. Byk uspokaja wrażliwego Raka, Rak otacza Byka czułością. Ta para kocha się powoli, z uważnością i na długo.',
  'Kłótnie zdarzają się rzadko. Rak bywa humorzasty, ale Byk swoim spokojem go uspokaja. Gorzej, gdy Byk się uprze, a Rak się obrazi: wtedy obie strony czekają, aż druga zrobi pierwszy krok.',
  'W przyjaźni są wobec siebie lojalni i opiekuńczy. W pracy dobrze dbają o zasoby, ludzi i bezpieczeństwo firmy.',
  'wspólne marzenie o domu|lojalność i czułość|poczucie bezpieczeństwa',
  'zamykanie się na świat|upór i obrażanie się|niechęć do zmian',
  'Zapraszajcie czasem świat do siebie: przyjaciół, podróże, nowe miejsca. Wasz dom zyska na tym jeszcze więcej ciepła.');

P('byk', 'lew', [56, 58, 82, 52, 66],
  'Dwa uparte serca: luksus, duma i lojalność.',
  'Byk i Lew to dwa znaki stałe, czyli oba wiedzą, czego chcą, i trudno je od tego odwieść. Łączy ich zamiłowanie do piękna, wygody i dobrego życia. Lew kocha blask i wielkie gesty, Byk spokój i sprawdzone przyjemności. Lew może uważać Byka za zbyt domatorskiego, Byk Lwa za zbyt rozrzutnego. Mimo to oba znaki są wierne i jeśli się dogadają, związek jest solidny jak skała.',
  'Namiętność jest silna. Lew lubi być podziwiany, a Byk ma talent do zmysłowego okazywania uczuć. Razem tworzą parę, która lubi luksus także w miłości.',
  'Konflikty dotyczą pieniędzy i czasu wolnego. Lew chce wychodzić i błyszczeć, Byk zostać w domu. Oba są uparte i żadne nie lubi przyznać się do błędu.',
  'W pracy mogą się świetnie uzupełniać, jeśli każde ma swoją działkę. W przyjaźni łączy ich lojalność i zamiłowanie do przyjemności.',
  'wierność|zamiłowanie do piękna i przyjemności|siła charakteru',
  'upór|spory o pieniądze|różne pomysły na wolny czas',
  'Dziel czas po równo: wieczór dla Lwa w świecie, wieczór dla Byka w domu. I nigdy nie wygrywajcie sporu za wszelką cenę.');

P('byk', 'panna', [92, 86, 80, 88, 94],
  'Dwie ziemie: spokój, rozsądek i troska w każdym szczególe.',
  'Byk i Panna rozumieją się bez słów. Oba są praktyczne, rzetelne i doceniają spokojne, uporządkowane życie. Panna uwielbia stabilność Byka, Byk docenia troskę i staranność Panny. To związek, w którym rachunki są zapłacone, lodówka pełna, a plany na przyszłość konkretne. Wyzwaniem jest tylko krytycyzm Panny, który może urazić Byka, oraz to, że obie strony czasem zapominają o romantyzmie.',
  'Bliskość rośnie spokojnie. Byk pomaga Pannie się rozluźnić, a Panna okazuje się dużo bardziej zmysłowa, niż się wydaje. To związek czułości, nie fajerwerków.',
  'Kłótnie są rzadkie i rzeczowe. Panna wytyka szczegóły, Byk milczy i się obraża. Pomaga, gdy Panna mówi o potrzebach, a nie o błędach.',
  'W pracy to jeden z najlepszych duetów: rzetelny, skuteczny, bez dramatów. W przyjaźni potrafią przegadać wiele godzin przy kawie.',
  'wspólne wartości|stabilność i rozsądek|zaufanie',
  'krytycyzm Panny|rutyna|mało spontaniczności',
  'Dodajcie do kalendarza romantyzm jako obowiązek: randka raz w tygodniu. Wy akurat lubicie plany.');

P('byk', 'waga', [66, 68, 84, 64, 62],
  'Dwie twarze Wenus: piękno, czułość i różne tempo.',
  'Byk i Waga są rządzone przez Wenus, więc oba kochają piękno, sztukę, harmonię i przyjemności. Byk przeżywa je zmysłowo, Waga estetycznie i towarzysko. Łączy ich romantyzm i chęć spokojnego, ładnego życia. Różni podejście: Byk jest stały i domowy, Waga towarzyska i niezdecydowana. Byk może uważać Wagę za powierzchowną, Waga Byka za zbyt ciężkiego. Gdy się dopasują, tworzą bardzo romantyczną parę.',
  'Romantyzm jest tu na wysokim poziomie. Kolacje przy świecach, prezenty, czułość. Byk dodaje zmysłowości, Waga elegancji.',
  'Oba znaki unikają konfliktów, więc problemy narastają po cichu. Spory dotyczą wydatków i życia towarzyskiego. Waga chce wychodzić, Byk zostać.',
  'W pracy razem tworzą rzeczy piękne: design, wydarzenia, gastronomia. W przyjaźni łączy ich zamiłowanie do dobrego życia.',
  'romantyzm|zamiłowanie do piękna|unikanie kłótni dla spokoju',
  'zamiatanie problemów pod dywan|różne potrzeby towarzyskie|wydatki',
  'Mówcie o drobnych problemach od razu. Wasz spokój jest piękny, ale nie może być udawany.');

P('byk', 'skorpion', [75, 78, 96, 54, 70],
  'Naprzeciw siebie: najsilniejsze przyciąganie w zodiaku.',
  'Byk i Skorpion leżą naprzeciw siebie, co daje jedną z najsilniejszych chemii w zodiaku. Oba są lojalne, uparte, zmysłowe i chcą związku na zawsze. Byk daje Skorpionowi spokój i stabilność, Skorpion Bykowi głębię i intensywność. Kłopot pojawia się, gdy dwa uparte znaki stałe zaczynają walczyć o władzę. Wtedy zazdrość Skorpiona spotyka zaborczość Byka i robi się ciężko.',
  'Namiętność jest ogromna. To para, która potrafi spędzić cały weekend w łóżku. Byk wnosi zmysłowość, Skorpion intensywność. Seks jest tu ważnym spoiwem związku.',
  'Kłótnie są rzadkie, ale wielkie. Żadne nie ustępuje. Skorpion potrafi być mściwy, Byk nieprzejednany. Potrzeba dużo dojrzałości.',
  'W pracy mogą być nie do pokonania w finansach i biznesie. W przyjaźni bardzo lojalni, choć zazdrośni o innych przyjaciół.',
  'ogromne przyciąganie|lojalność|wspólna potrzeba stabilności',
  'upór i walka o władzę|zazdrość i zaborczość|ciche dni',
  'Ustąpcie czasem z miłości, a nie z przegranej. Ten związek jest silniejszy, gdy nikt nie musi wygrywać.');

P('byk', 'strzelec', [45, 48, 62, 50, 46],
  'Dom i świat: zupełnie inne mapy szczęścia.',
  'Byk chce domu, stabilności i sprawdzonych przyjemności. Strzelec chce podróży, nowości i wolności. Te dwa znaki mają różne pomysły na życie i różne tempo. Strzelec może uważać Byka za nudnego, Byk Strzelca za nieodpowiedzialnego. Mimo to łączy ich zamiłowanie do dobrego życia i przyjemności. Jeśli Byk zgodzi się czasem na przygodę, a Strzelec doceni spokój, mogą się nawzajem wiele nauczyć.',
  'Przyciąganie jest, ale różne: Byk szuka bliskości i stałości, Strzelec zabawy i nowości. Potrzeba dużo otwartości.',
  'Konflikty dotyczą pieniędzy, planów i wolności. Byk chce wiedzieć, Strzelec nie lubi deklaracji. Strzelec mówi wprost, czasem raniąc Byka.',
  'W przyjaźni mogą świetnie się bawić przy jedzeniu i podróżach. W pracy Strzelec ma wizję, Byk ją finansuje, ale się o nią kłócą.',
  'Strzelec poszerza horyzonty Byka|Byk daje Strzelcowi bezpieczną bazę|zamiłowanie do przyjemności',
  'różne pomysły na życie|niepokój Byka o przyszłość|potrzeba wolności Strzelca',
  'Planujcie podróże razem: Strzelec wybiera kierunek, Byk wygodny hotel. Tak wygląda wasz kompromis.');

P('byk', 'koziorozec', [94, 88, 84, 88, 96],
  'Dwie ziemie na całe życie: siła, wierność i wspólna przyszłość.',
  'Byk i Koziorożec to jedna z najsolidniejszych par zodiaku. Oba są praktyczne, lojalne i chcą budować coś trwałego: dom, rodzinę, majątek. Koziorożec docenia spokój i wierność Byka, Byk ambicję i odpowiedzialność Koziorożca. Ich związek dojrzewa z czasem jak dobre wino. Wyzwaniem jest tylko to, że oba mogą zapominać o przyjemności, skupiając się na obowiązkach i planach.',
  'Bliskość jest głęboka i zmysłowa. Byk pomaga Koziorożcowi się rozluźnić, a Koziorożec okazuje się pełen ukrytej namiętności. Z czasem jest tylko lepiej.',
  'Kłótnie są rzadkie i rzeczowe. Oba znaki potrafią się uprzeć, ale szybko wracają do wspólnego celu. Ten związek rzadko się rozpada.',
  'W pracy to duet nie do pokonania. W przyjaźni lojalni na całe życie, choć nie wylewni.',
  'wspólne wartości i cele|wierność|poczucie bezpieczeństwa',
  'praca przed przyjemnością|mało spontaniczności|upór',
  'Świętujcie sukcesy, nie tylko je planujcie. Zróbcie sobie przyjemność bez powodu.');

P('byk', 'wodnik', [44, 44, 60, 52, 48],
  'Tradycja i rewolucja: związek, który wymaga otwartej głowy.',
  'Byk i Wodnik to dwa znaki stałe, czyli oba są bardzo uparte, tylko w innych sprawach. Byk trzyma się tradycji, wygody i sprawdzonych rozwiązań. Wodnik kocha nowości, eksperymenty i wolność. Byk potrzebuje bliskości fizycznej i przewidywalności, Wodnik przestrzeni i swobody. Może ich połączyć fascynacja i wspólne cele, ale codzienność bywa wyzwaniem.',
  'Byk okazuje miłość dotykiem, Wodnik słowem i ideą. Byk może czuć się niedoceniany, Wodnik przytłoczony. Potrzeba nauki języka drugiej osoby.',
  'Konflikty są uparte. Byk mówi „zawsze tak robiliśmy”, Wodnik „to dlatego trzeba zmienić”. Żadne nie ustępuje.',
  'W pracy, jeśli się dogadają, łączą innowację z wytrwałością. W przyjaźni mogą się szanować za odwagę bycia sobą.',
  'Wodnik wnosi świeżość|Byk daje stabilność|oba wierne swoim wartościom',
  'upór po obu stronach|różna potrzeba bliskości|tradycja kontra zmiana',
  'Nie próbujcie się zmieniać. Zostawcie sobie nawzajem po jednym polu, w którym druga osoba ma pełną swobodę.');

P('byk', 'ryby', [88, 90, 86, 72, 84],
  'Ziemia i woda: czułość, sztuka i spokojna przystań.',
  'Byk i Ryby to bardzo czułe i romantyczne połączenie. Ryby marzą, Byk sprawia, że marzenia stają się rzeczywistością. Byk daje Rybom poczucie bezpieczeństwa i stały grunt, a Ryby Bykowi czułość, wyobraźnię i romantyzm. Oba znaki kochają sztukę, muzykę i piękno. Ta para potrafi stworzyć spokojny, ciepły dom. Wyzwaniem jest tylko to, że Ryby bywają nieuchwytne, a Byk potrzebuje konkretów.',
  'Romantyzm jest tu prawdziwy. Byk jest zmysłowy, Ryby czułe i wyobraźniowe. To jedna z najbardziej czułych par w zodiaku.',
  'Kłótnie są rzadkie. Ryby unikają konfliktów, Byk nie lubi kłótni. Problem, gdy Ryby zaczynają uciekać od problemów, a Byk nie umie ich przekonać do rozmowy.',
  'W przyjaźni mogą długo rozmawiać o sztuce i marzeniach. W pracy dobrze się sprawdzają w projektach twórczych.',
  'czułość i romantyzm|Byk daje bezpieczeństwo|zamiłowanie do sztuki',
  'Ryby uciekają od problemów|Byk potrzebuje konkretów|bierność obu stron',
  'Rybo, mów wprost o swoich potrzebach. Byku, pytaj z czułością. Wasza bliskość jest piękna, gdy jest też szczera.');
