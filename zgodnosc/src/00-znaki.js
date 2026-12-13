// Zgodność w parze: dane. Wszystkie teksty autorskie (platform.expert).
// Znaki zodiaku: nazwa, slug, glif, daty, żywioł, jakość, władca, odmiana (dopełniacz, narzędnik, miejscownik),
// mi = jak kocha (strona znaku), daje = co wnosi do związku, potrz = czego potrzebuje od partnera.
var Z = { znaki: [], pary: {} };
function ZN(n, s, g, d, el, tr, wl, dop, nar, msc, mi, daje, potrz) {
  Z.znaki.push({ i: Z.znaki.length, n: n, s: s, g: g + '\uFE0E', d: d, el: el, tr: tr, wl: wl, dop: dop, nar: nar, msc: msc, mi: mi, daje: daje, potrz: potrz });
}

ZN('Baran', 'baran', '♈', '21 marca – 19 kwietnia', 'ogień', 'kardynalny', 'Mars', 'Barana', 'Baranem', 'Baranie',
  'Baran kocha szybko i otwarcie. Gdy ktoś mu się podoba, nie czeka na znak, tylko sam robi pierwszy krok. W związku ceni szczerość bez owijania w bawełnę, wspólne działanie i odrobinę rywalizacji, która podtrzymuje iskrę. Nudzi go rutyna i gra w podchody. Złości się szybko, ale równie szybko mu przechodzi i nie chowa urazy.',
  'odwagę, energię i inicjatywę', 'swobody, szczerości i partnera, który nie boi się jego temperamentu');
ZN('Byk', 'byk', '♉', '20 kwietnia – 20 maja', 'ziemia', 'stały', 'Wenus', 'Byka', 'Bykiem', 'Byku',
  'Byk kocha powoli i na długo. Zanim się zaangażuje, sprawdza, czy może komuś zaufać, a potem jest wierny i bardzo cierpliwy. Miłość okazuje przez dotyk, dobre jedzenie, prezenty i codzienną troskę. Potrzebuje spokoju i przewidywalności. Trudno go zmienić i trudno przekonać do pośpiechu, ale kto zdobędzie jego serce, ma w nim oparcie na lata.',
  'stabilność, czułość i poczucie bezpieczeństwa', 'wierności, spokoju i bliskości fizycznej');
ZN('Bliźnięta', 'bliznieta', '♊', '21 maja – 20 czerwca', 'powietrze', 'zmienny', 'Merkury', 'Bliźniąt', 'Bliźniętami', 'Bliźniętach',
  'Bliźnięta zakochują się w umyśle. Najpierw musi być rozmowa, żart i ciekawość, dopiero potem przychodzi uczucie. W związku potrzebują lekkości, nowych bodźców i partnera, z którym nigdy nie jest nudno. Źle znoszą zazdrość i ciężkie emocjonalne sceny. Bywają zmienne, ale gdy czują się wolne, chętnie zostają na dłużej.',
  'humor, ciekawość i świetną rozmowę', 'rozmowy, swobody i odrobiny nieprzewidywalności');
ZN('Rak', 'rak', '♋', '21 czerwca – 22 lipca', 'woda', 'kardynalny', 'Księżyc', 'Raka', 'Rakiem', 'Raku',
  'Rak kocha całym sercem i od razu myśli o wspólnym domu. Jest opiekuńczy, pamięta drobiazgi i dba o to, żeby bliscy czuli się otuleni. Pod twardą skorupą jest bardzo wrażliwy, więc chłodne słowo boli go długo. Potrzebuje czułości okazywanej na co dzień i pewności, że jest dla kogoś najważniejszy.',
  'troskę, ciepło i poczucie domu', 'czułości, lojalności i zapewnień, że jest kochany');
ZN('Lew', 'lew', '♌', '23 lipca – 22 sierpnia', 'ogień', 'stały', 'Słońce', 'Lwa', 'Lwem', 'Lwie',
  'Lew kocha hojnie, głośno i z rozmachem. Lubi romantyczne gesty, wspólne wyjścia i partnera, z którego może być dumny. Jest lojalny i bardzo opiekuńczy wobec swoich. Potrzebuje podziwu i docenienia, a obojętność rani go bardziej niż kłótnia. Gdy czuje się kochany, daje drugiej osobie dużo ciepła i pewności siebie.',
  'ciepło, hojność i radość życia', 'podziwu, docenienia i lojalności');
ZN('Panna', 'panna', '♍', '23 sierpnia – 22 września', 'ziemia', 'zmienny', 'Merkury', 'Panny', 'Panną', 'Pannie',
  'Panna kocha czynami, nie słowami. Pamięta, co lubisz, naprawi, załatwi i dopilnuje. W uczuciach jest ostrożna, bo boi się rozczarowania, więc otwiera się stopniowo. Ceni porządek, rzetelność i rozmowy o konkretach. Bywa krytyczna, ale zwykle dlatego, że chce, żeby było lepiej, a nie żeby kogoś zranić.',
  'troskę w praktyce, rzetelność i rozsądek', 'spokoju, porządku i docenienia drobnych starań');
ZN('Waga', 'waga', '♎', '23 września – 22 października', 'powietrze', 'kardynalny', 'Wenus', 'Wagi', 'Wagą', 'Wadze',
  'Waga jest stworzona do bycia w parze. Kocha romantyzm, piękno, uprzejmość i wspólne chwile we dwoje. Potrafi słuchać i szukać kompromisu, ale nie znosi kłótni i ostrych słów. Czasem długo się waha, zanim powie, czego naprawdę chce. W dobrym związku rozkwita i daje partnerowi poczucie, że jest wyjątkowy.',
  'harmonię, takt i romantyzm', 'partnerstwa na równi, czułości i spokojnej atmosfery');
ZN('Skorpion', 'skorpion', '♏', '23 października – 21 listopada', 'woda', 'stały', 'Pluton i Mars', 'Skorpiona', 'Skorpionem', 'Skorpionie',
  'Skorpion kocha intensywnie albo wcale. Szuka głębi, całkowitego zaufania i więzi, która zmienia obie strony. Jest lojalny do końca, ale zdrady nie wybacza. Długo obserwuje, zanim się odsłoni, a potem chce wiedzieć o partnerze wszystko. Namiętność jest dla niego językiem miłości, a tajemnica dodaje mu sił.',
  'głębię, namiętność i lojalność', 'pełnego zaufania, szczerości i intensywności');
ZN('Strzelec', 'strzelec', '♐', '22 listopada – 21 grudnia', 'ogień', 'zmienny', 'Jowisz', 'Strzelca', 'Strzelcem', 'Strzelcu',
  'Strzelec kocha jak podróżnik: z entuzjazmem, poczuciem humoru i głową pełną planów. Potrzebuje partnera, który jest też przyjacielem i towarzyszem przygód. Mówi wprost, czasem za bardzo. Ucieka, gdy czuje się kontrolowany, ale zostaje tam, gdzie może być sobą i rosnąć razem z drugą osobą.',
  'optymizm, przygodę i szczerość', 'wolności, wspólnych planów i poczucia humoru');
ZN('Koziorożec', 'koziorozec', '♑', '22 grudnia – 19 stycznia', 'ziemia', 'kardynalny', 'Saturn', 'Koziorożca', 'Koziorożcem', 'Koziorożcu',
  'Koziorożec kocha poważnie i z myślą o przyszłości. Na początku bywa zdystansowany, bo zanim odda serce, chce mieć pewność. Uczucia okazuje przez obecność, odpowiedzialność i wspólne budowanie: domu, finansów, planów. Z wiekiem łagodnieje i staje się coraz czulszy. Jest jednym z najbardziej wiernych znaków.',
  'stabilność, wytrwałość i plan na przyszłość', 'szacunku, lojalności i wspólnego celu');
ZN('Wodnik', 'wodnik', '♒', '20 stycznia – 18 lutego', 'powietrze', 'stały', 'Uran i Saturn', 'Wodnika', 'Wodnikiem', 'Wodniku',
  'Wodnik kocha przez przyjaźń. Najpierw musi polubić twój umysł, poglądy i poczucie humoru. W związku potrzebuje przestrzeni i partnera, który nie próbuje go zmieniać. Nie lubi sentymentalnych scen, ale jest lojalny i zaskakująco oddany. Wnosi do związku świeże pomysły i dystans, który pomaga w trudnych chwilach.',
  'oryginalność, przyjaźń i świeże spojrzenie', 'przestrzeni, szacunku dla swojej odrębności i rozmów o ideach');
ZN('Ryby', 'ryby', '♓', '19 lutego – 20 marca', 'woda', 'zmienny', 'Neptun i Jowisz', 'Ryb', 'Rybami', 'Rybach',
  'Ryby kochają marzycielsko i bezwarunkowo. Wyczuwają nastroje partnera, zanim padnie słowo, i potrafią dać ogromną czułość. Szukają bratniej duszy i bajkowej bliskości, przez co łatwo je zranić albo rozczarować. Potrzebują partnera, który jest łagodny, ale też pomaga im stać mocno na ziemi.',
  'czułość, empatię i wyobraźnię', 'łagodności, zrozumienia i poczucia bezpieczeństwa');

// Żywioły w parze
Z.ZYW = {
  'ogień+ogień': 'Dwa ognie: dużo energii, spontaniczności i wspólnego entuzjazmu. Trzeba tylko uważać, żeby nie spłonąć w rywalizacji.',
  'ziemia+ziemia': 'Dwie ziemie: wspólne wartości, rozsądek i chęć budowania czegoś trwałego. Warto dbać, żeby obok obowiązków było miejsce na przyjemność.',
  'powietrze+powietrze': 'Dwa powietrza: lekkość, rozmowa i wspólna ciekawość świata. Czasem brakuje tu tylko ciepła okazywanego na co dzień.',
  'woda+woda': 'Dwie wody: głębokie zrozumienie bez słów i silna więź emocjonalna. Uważajcie, żeby nie zatonąć we wspólnych nastrojach.',
  'ogień+powietrze': 'Ogień i powietrze: powietrze podsyca ogień. Pomysły jednej osoby rozpalają energię drugiej, więc razem dużo się dzieje.',
  'ziemia+woda': 'Ziemia i woda: woda nawadnia ziemię, ziemia daje wodzie brzegi. To jedno z najbardziej opiekuńczych i stabilnych połączeń.',
  'ogień+ziemia': 'Ogień i ziemia: zapał spotyka cierpliwość. Ogień uczy ziemię odwagi, ziemia uczy ogień wytrwałości, ale tempo macie różne.',
  'ogień+woda': 'Ogień i woda: dużo emocji i przyciągania, ale też ryzyko, że ogień zgasi wodę albo woda go zaleje. Potrzeba delikatności.',
  'powietrze+ziemia': 'Powietrze i ziemia: głowa w chmurach i nogi na ziemi. Możecie się świetnie uzupełniać, jeśli nie będziecie się nawzajem zmieniać.',
  'powietrze+woda': 'Powietrze i woda: rozum spotyka uczucie. Jedna osoba chce rozmawiać, druga czuć, więc trzeba nauczyć się nawzajem swojego języka.'
};

// Relacja dwóch znaków wg odległości na kole: nazwa i krótki opis
Z.REL = {
  0: ['ten sam znak', 'Ten sam znak: rozumiecie się w lot, ale macie też te same słabe strony.'],
  1: ['sąsiednie znaki', 'Znaki sąsiednie: jesteście inni w sposób, który może być ciekawy, choć na początku trudno się zgrać.'],
  2: ['sekstyl', 'Sekstyl: przyjazne połączenie, w którym łatwo o rozmowę i wspólne plany.'],
  3: ['kwadrat', 'Kwadrat: napięcie i tarcia, ale też silna motywacja, żeby się rozwijać.'],
  4: ['trygon', 'Trygon: ten sam żywioł, czyli naturalna harmonia i podobne potrzeby.'],
  5: ['kwinkunks', 'Kwinkunks: dwa zupełnie różne światy, które wymagają dużo dopasowania.'],
  6: ['opozycja', 'Opozycja: przeciwieństwa, które się przyciągają i uzupełniają, ale też ścierają.']
};
