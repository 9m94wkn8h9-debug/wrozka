// Sennik: dane. Plik składany przez zbuduj.mjs z src/dane/*.js. Nie edytuj dane.js ręcznie.
window.SENNIK = {
  kat: [
    ['sny', 'Sny typowe', 'Scenariusze, które śni prawie każdy'],
    ['zwierzeta', 'Zwierzęta', 'Od kota po wieloryba'],
    ['ludzie', 'Ludzie i relacje', 'Rodzina, miłość, obcy'],
    ['cialo', 'Ciało i zdrowie', 'Zęby, włosy, ciąża, krew'],
    ['dom', 'Dom i przedmioty', 'Drzwi, klucze, lustra, listy'],
    ['natura', 'Natura i pogoda', 'Ogień, burza, las, kwiaty'],
    ['woda', 'Woda', 'Morze, rzeka, powódź, kąpiel'],
    ['jedzenie', 'Jedzenie i picie', 'Chleb, jajka, słodycze'],
    ['miejsca', 'Miejsca', 'Cmentarz, szkoła, praca, miasto'],
    ['podroze', 'Podróże i pojazdy', 'Auto, pociąg, droga'],
    ['wydarzenia', 'Wydarzenia i uczucia', 'Ślub, pogrzeb, kłótnia, płacz'],
    ['pieniadze', 'Pieniądze', 'Złoto, monety, wygrana'],
    ['sacrum', 'Sacrum i tajemnica', 'Anioły, duchy, modlitwa'],
    ['ubrania', 'Ubrania i ozdoby', 'Suknia, buty, pierścionek'],
    ['kolory', 'Kolory i liczby', 'Co mówią barwy snu']
  ],
  hasla: []
};
function S(n, k, r, t, p, j, l, q, w) {
  var a = n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  window.SENNIK.hasla.push({
    id: a.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    n: n, k: k, r: r.split(','), t: t, p: p, j: j, l: l, q: q,
    w: w ? w.split(';').map(function (x) { return x.split('|'); }) : []
  });
}
// Szczegółowe znaczenia hasła w grupach (od najczęstszych do bardziej szczegółowych).
function W(id, grupa, s) {
  var h = window.SENNIK.hasla.filter(function (x) { return x.id === id; })[0];
  if (!h) throw new Error('W: nie ma hasła ' + id);
  if (!h.g) { h.g = []; h.w = []; }
  var lista = s.split(';').map(function (x) { return x.split('|'); });
  h.g.push([grupa, lista]);
  h.w = h.w.concat(lista.map(function (x) { return [x[0], x[1], grupa]; }));
}
function domknij() {
  window.SENNIK.hasla.forEach(function (h) { if (!h.g) h.g = h.w.length ? [['Najczęściej', h.w]] : []; });
}

// Sny typowe: najczęstsze scenariusze. Treści autorskie serwisu.
S('Spadanie','sny','spad,spadl,spadn,upad,upadl,upadn,leci w dol,przepasc,przepasci',
'W dawnych wierzeniach spadanie zapowiadało utratę pozycji albo kłopot, który przyjdzie nagle. Gdy śniący budził się, zanim uderzył o ziemię, mówiono, że zdąży się uchronić.',
'To jeden z najczęstszych snów na świecie. Zwykle pojawia się, gdy tracimy grunt pod nogami: w pracy, w związku, w poczuciu bezpieczeństwa. Ciało czasem samo wyzwala ten obraz przy zasypianiu.',
'Miękkie lądowanie albo lot zamiast upadku mówią, że umiesz puścić kontrolę i nic złego się nie dzieje.',
'Strach i szarpnięcie przy przebudzeniu pokazują, że coś wymyka ci się z rąk szybciej, niż jesteś w stanie to ogarnąć.',
'Gdzie w życiu trzymasz się kurczowo czegoś, co i tak się chwieje?',
'Spadanie z wysokiego budynku|obawa przed utratą stanowiska lub prestiżu;Spadanie w wodę|silne emocje, które przyjmą cię łagodniej, niż się spodziewasz;Ktoś inny spada|lęk o bliską osobę albo o sprawę, za którą odpowiadasz;Spadanie bez końca|długotrwała niepewność, brak oparcia');
S('Latanie','sny','latal,latam,latan,latac,latanie,lecial,lece,lecialem,lecialam,frun,fruwa,unosi,unosil,szybowa,polecial',
'Lot we śnie to w tradycji ludowej znak pomyślności: sprawy pójdą w górę, a przeszkody zostaną w dole. Lot nisko nad ziemią wróżył powolny, ale pewny awans.',
'Sen o lataniu łączy się z poczuciem wolności i sprawczości. Często przychodzi po sukcesie albo wtedy, gdy człowiek wyrywa się z ograniczeń.',
'Swobodny, radosny lot oznacza przypływ pewności siebie i dobry czas na śmiałe plany.',
'Lot z trudem, z obawą przed upadkiem lub z przeszkodami nad głową mówi o ambicjach, które rosną szybciej niż poczucie bezpieczeństwa.',
'Od czego chcesz się oderwać i dokąd lecisz, kiedy nikt cię nie zatrzymuje?',
'Lot nad miastem|szerszy ogląd sprawy, dystans do codzienności;Lot nad wodą|uczucia pod kontrolą, spokój;Nie można wystartować|coś blokuje twój rozwój;Lot z kimś za rękę|wspólny plan z bliską osobą');
S('Ucieczka i pościg','sny','ucieka,uciec,uciekl,uciekal,goni,gonil,gonit,poscig,scig,ściga,scigal',
'W sennikach ludowych ucieczka zapowiadała zmartwienie, przed którym nie da się uciec na długo. Udana ucieczka wróżyła jednak wyjście z opresji.',
'Pościg to obraz unikania. Goni nas zwykle to, czego nie chcemy zobaczyć: rozmowa, decyzja, emocja. Kto lub co goni, często podpowiada, o co chodzi.',
'Gdy udaje się uciec albo goniący przestaje być groźny, sprawa traci nad tobą władzę.',
'Gdy nogi stają się ciężkie, a pościg trwa, odkładany problem rośnie w ciszy.',
'Co by się stało, gdyby odwrócić się i spojrzeć temu w twarz?',
'Ściga cię nieznajomy|nieznana część ciebie domaga się uwagi;Ściga cię zwierzę|instynkty, gniew lub pragnienie, które tłumisz;Ty kogoś gonisz|pogoń za celem albo osobą, która się oddala;Nie możesz biec|bezradność wobec sytuacji');
S('Wypadające zęby','sny','zeby wypad,wypadaja zeby,wypadl zab,wypadly,ząb wypad,zab wypad,krusza sie',
'Najsłynniejszy motyw sennika. W tradycji ludowej wypadający ząb zapowiadał wieść o chorobie lub odejściu kogoś z rodziny; ząb bez krwi oznaczał dalszego krewnego, z krwią bliskiego.',
'Psychologia widzi tu lęk przed utratą wizerunku, starzeniem się, bezsilnością albo przed tym, co powiemy. Sen często wraca w okresach stresu i zmian.',
'Gdy po wypadnięciu zęba czujesz ulgę lub rośnie nowy, coś starego ustępuje miejsca nowemu.',
'Wstyd i panika przy wypadaniu zębów to znak, że martwisz się o to, jak cię widzą inni.',
'Czego się obawiasz, że stracisz w oczach innych?',
'Kruszące się zęby|wyczerpanie, nadmiar napięcia;Wypada jeden ząb|jedna konkretna strata lub zmiana;Wyrywanie zęba|świadome, choć bolesne rozstanie z czymś;Zęby w dłoni|chęć zachowania tego, co się kończy');
S('Nagość w miejscu publicznym','sny','nago,nagi,naga,nagos,bez ubrania,rozebran',
'Dawniej nagość we śnie wróżyła wstyd albo plotkę. Jeśli jednak nikt jej nie zauważał, sprawa miała przejść bez echa.',
'To sen o odsłonięciu: boimy się, że inni zobaczą nasze słabości lub nieprzygotowanie. Bywa też snem o autentyczności i potrzebie bycia sobą.',
'Nagość bez wstydu oznacza swobodę, szczerość i akceptację siebie.',
'Zawstydzenie i chęć ukrycia się mówią o lęku przed oceną i zdemaskowaniem.',
'Gdzie czujesz, że musisz udawać kogoś innego?',
'Nikt nie zwraca uwagi|twoje obawy są przesadzone;Wszyscy się śmieją|lęk przed kompromitacją;Szukasz ubrania|próba odzyskania kontroli nad wizerunkiem');
S('Egzamin','sny','egzamin,matur,sprawdzian,klasowk,kolokwi,test,zdawa,oblal,oblany',
'Sen o egzaminie, w dawnym rozumieniu, zapowiadał próbę, przed którą los postawi śniącego. Zdany egzamin wróżył uznanie.',
'Pojawia się nawet u ludzi, którzy dawno skończyli szkołę. Wraca, gdy czujemy się oceniani albo mamy wrażenie, że nie jesteśmy dość przygotowani.',
'Zdany egzamin albo spokój na sali oznacza, że masz w sobie gotowość na próbę, która cię czeka.',
'Pusta kartka, brak długopisu czy pomylona sala mówią o lęku przed oceną i perfekcjonizmie.',
'Kto dziś jest twoim egzaminatorem i czy na pewno ma prawo cię oceniać?',
'Spóźnienie na egzamin|obawa, że okazja ci ucieknie;Egzamin z nieznanego przedmiotu|zaskoczenie nowym wyzwaniem;Ściąganie|wątpliwość, czy wystarczysz sam sobie');
S('Spóźnienie','sny','spozni,spozn,spoznil,nie zdaz,nie zdazyl,uciekl mi,odjechal mi',
'Spóźnienie we śnie oznaczało w tradycji straconą okazję albo opóźnioną wiadomość.',
'Sen o pośpiechu i spóźnieniu wyraża presję czasu, przeciążenie obowiązkami lub poczucie, że życie biegnie obok nas.',
'Gdy mimo spóźnienia wszystko się udaje, masz więcej czasu, niż ci się wydaje.',
'Gdy pociąg odjeżdża ci sprzed nosa, boisz się, że coś ważnego przemija bezpowrotnie.',
'Na co naprawdę brakuje ci czasu, a na co tylko tak mówisz?',
'Spóźnienie na pociąg|obawa przed utratą szansy życiowej;Spóźnienie na ślub|wątpliwości co do zobowiązania;Zegar biegnie za szybko|przeciążenie i zmęczenie');
S('Zgubienie drogi','sny','zgubil,zgubi,zabladz,zablak,bladz,nie moge znalezc,nie mog trafic,labirynt',
'Błądzenie we śnie zapowiadało według ludowej mądrości zamęt w sprawach, a znalezienie drogi rychłe rozwiązanie.',
'Sen o zagubieniu odzwierciedla brak kierunku, niepewność decyzji albo przejście przez etap zmian, gdy stare mapy przestają działać.',
'Spokojne błądzenie po pięknych miejscach to ciekawość i otwartość na nowe ścieżki.',
'Panika i ślepe zaułki mówią o przytłoczeniu wyborami.',
'Którędy prowadziłaby twoja droga, gdyby nie trzeba było jej nikomu tłumaczyć?',
'Labirynt|złożona sytuacja wymagająca cierpliwości;Pytanie o drogę|gotowość do przyjęcia pomocy;Zgubiony w znanym mieście|codzienność przestała być oczywista');
S('Paraliż senny','sny','nie moge sie ruszyc,nie moglem sie ruszyc,nie moglam sie ruszyc,paraliz,sparalizow,przygniata,ktos siedzi na mnie',
'Dawniej uczucie przygniecenia przypisywano zmorze, nocnej istocie siadającej na piersi śpiącego. Na zmory pomagać miało przekręcenie poduszki i odmówienie modlitwy.',
'To zjawisko fizjologiczne: umysł budzi się, a ciało jeszcze śpi. Towarzyszą mu często obrazy i wrażenia obecności. Częściej zdarza się przy niewyspaniu i stresie.',
'Spokojne przeczekanie stanu oznacza, że umiesz zachować opanowanie w trudnej chwili.',
'Silny lęk i postać przy łóżku zwykle wiążą się z nadmiernym zmęczeniem. Warto zadbać o sen.',
'Czy ostatnio śpisz wystarczająco i regularnie?',
'Postać w pokoju|wyobraźnia wypełnia lęk obrazem;Próba krzyku|potrzeba wyrażenia czegoś, co tłumisz');
S('Sen powtarzający się','sny','znowu snil,znow snil,ciagle snie,powtarza sie,ten sam sen,kolejny raz',
'Według ludowych wierzeń sen, który powraca, jest ostrzeżeniem lub wiadomością, której śniący jeszcze nie przyjął.',
'Powtarzające się sny dotyczą zwykle nierozwiązanej sprawy. Gdy sprawa zostaje zamknięta, sen zwykle znika albo się zmienia.',
'Sen, który z każdym razem kończy się lepiej, pokazuje postęp w sprawie.',
'Sen, który wraca bez zmian, czeka, aż coś zrobisz inaczej na jawie.',
'Co powtarza się w twoim życiu tak samo uparcie jak ten sen?',
'Ten sam dom|sprawa rodzinna lub dotycząca tożsamości;Ten sam człowiek|niezamknięta relacja;Koszmar z dzieciństwa|stare lęki aktywowane przez nową sytuację');
S('Świadomy sen','sny','swiadomy sen,wiedzialem ze snie,wiedzialam ze snie,wiem ze snie,lucid',
'W dawnych opowieściach człowiek świadomy we śnie podróżował duszą. Uchodził za kogoś o szczególnym darze.',
'Sen świadomy to stan, w którym wiemy, że śnimy, i czasem możemy kierować akcją. Bywa ćwiczony celowo, np. przez prowadzenie dziennika snów.',
'Zabawa i swoboda w świadomym śnie dają poczucie sprawczości i świeżą energię.',
'Gdy pojawia się lęk, że nie da się obudzić, warto po prostu skupić się na oddechu.',
'Co by się wydarzyło, gdyby nic nie mogło pójść źle?',
'');
S('Koszmar','sny','koszmar,straszny sen,zly sen,przerazaj,potwor,potwora,potwory',
'Złe sny według tradycji trzeba było opowiedzieć przy bieżącej wodzie, żeby odpłynęły i się nie spełniły.',
'Koszmary to sposób, w jaki umysł przetwarza napięcie i trudne przeżycia. Nie są przepowiednią. Częste koszmary warto omówić ze specjalistą.',
'Gdy w koszmarze stawiasz czoła potworowi, odzyskujesz siłę w realnej sprawie.',
'Gdy koszmar kończy się przebudzeniem w strachu, ciało sygnalizuje przeciążenie.',
'Jak nazywa się ten potwór za dnia?',
'Potwór pod łóżkiem|ukryty niepokój w domu;Potwór o znajomej twarzy|konflikt z bliską osobą');

// Zwierzęta. Treści autorskie serwisu.
S('Kot','zwierzeta','kot,kotk,kocur,kocia,kociak,kociet,koci',
'W polskiej tradycji kot we śnie był zwierzęciem dwuznacznym: zapowiadał fałszywą osobę w otoczeniu albo plotkę. Kot przegoniony oznaczał pokonanie intrygi.',
'Kot to symbol niezależności, intuicji i kobiecej, zmysłowej strony natury. Bywa obrazem kogoś, kto chodzi własnymi drogami, czasem nas samych.',
'Łasy, mruczący kot to potrzeba odpoczynku, przyjemności i zaufania własnym przeczuciom.',
'Drapiący lub syczący kot ostrzega przed nieszczerością albo przed własną złością, którą chowasz za uprzejmością.',
'Komu ufasz, choć coś w tobie podpowiada ostrożność?',
'Czarny kot|przesąd, który w tobie straszy, albo ukryta intuicja;Biały kot|złudnie miła sytuacja, przyjrzyj się szczegółom;Kocięta|drobne sprawy wymagające czułości;Kot drapie|konflikt z kimś bliskim;Martwy kot|koniec zależności lub intrygi');
S('Pies','zwierzeta','pies,psa,psy,psem,psie,psow,psami,psiak,piesk,szczeni,szczenia,szczenie,owczar,kundel,kundl',
'Pies w sennikach to przyjaciel. Łagodny pies zapowiadał wiernego sprzymierzeńca, pies szczekający kłótnię, a gryzący zdradę od kogoś zaufanego.',
'Pies symbolizuje lojalność, przywiązanie i instynkt obronny. Bywa też obrazem naszych potrzeb bliskości i bycia potrzebnym.',
'Przyjazny pies to dobra przyjaźń, wsparcie i lojalność, na którą możesz liczyć.',
'Agresywny pies lub atak psa mówią o zawiedzionym zaufaniu albo o gniewie, który nie znalazł ujścia.',
'Komu dochowujesz wierności, a kto dochowuje jej tobie?',
'Pies gryzie|zdrada lub zranienie przez kogoś bliskiego;Szczeniak|nowa przyjaźń, świeże uczucie;Czarny pies|smutek lub lęk, który się do ciebie przyczepił;Własny pies, którego już nie ma|tęsknota i wdzięczność;Wściekły pies|niekontrolowana złość w otoczeniu');
S('Koń','zwierzeta','kon,konia,koni,koniem,konie,koniu,koniow,klacz,klaczy,zrebak,zrebi,rumak',
'Koń w tradycji ludowej to siła, praca i pomyślność. Biały koń wróżył szczęście i dobrą wiadomość, czarny smutną, a koń w galopie szybki obrót spraw.',
'Koń symbolizuje energię życiową, popęd i wolność. Jazda konno pokazuje, na ile panujemy nad własną siłą.',
'Jazda na spokojnym koniu to harmonia między rozumem a pragnieniami.',
'Ponoszący lub kopiący koń mówi o energii, która wymknęła się spod kontroli.',
'Kto trzyma lejce w twoim życiu?',
'Biały koń|dobra nowina, czysta intencja;Czarny koń|tajemnica, niespodziewany zwycięzca;Upadek z konia|utrata kontroli nad sprawą;Źrebak|młodzieńcza energia, nowy początek;Koń w galopie|szybkie zmiany');
S('Wąż','zwierzeta','waz,weza,weze,wezy,wezem,wezow,wezu,zmij,zmija,zmije,pyton,kobr,grzechotnik',
'W sennikach wąż to wróg i podstęp. Zabicie węża wróżyło zwycięstwo nad przeciwnikiem, a ukąszenie szkodę od fałszywej osoby.',
'Wąż należy do najstarszych symboli: przemiana (zrzuca skórę), uzdrowienie, energia życiowa i seksualność, ale też ukryty lęk.',
'Spokojny wąż lub wąż zrzucający skórę zapowiada odnowę i uzdrowienie.',
'Atakujący wąż oznacza zagrożenie, które czujesz, ale którego jeszcze nie nazwano, lub toksyczną relację.',
'Co w tobie chce zrzucić starą skórę?',
'Ukąszenie węża|zranienie słowem lub zdradą;Zabicie węża|pokonanie lęku lub przeciwnika;Wąż w domu|napięcie w rodzinie;Wiele węży|przytłaczające obawy;Wąż owinięty wokół ciała|relacja, która dusi');
S('Pająk','zwierzeta','pajak,pajaka,pajaki,pajakow,pajeczyn,pajecz,tarantul',
'Tradycja ludowa widziała w pająku zapowiedź pieniędzy lub listu, zwłaszcza gdy spuszczał się z sufitu. Zabicie pająka wróżyło stratę.',
'Pająk łączy się z cierpliwą pracą, tkaniem planów, ale też z poczuciem uwięzienia w sieci zależności lub z kontrolującą postacią.',
'Pająk tkający sieć zapowiada owocną, cierpliwą pracę.',
'Lęk przed pająkiem lub uwięzienie w pajęczynie mówi o sytuacji, która cię oplata.',
'W jaką sieć zależności się wplątujesz?',
'Pajęczyna|misterny plan lub pułapka;Duży pająk|silna, kontrolująca osoba;Pająk na ciele|natrętna myśl');
S('Mysz','zwierzeta','mysz,myszy,myszk,myszami',
'Myszy zapowiadały drobne straty, podjadanie zapasów i małych nieprzyjaciół.',
'Mysz to drobne zmartwienia, które gryzą po cichu, a także nieśmiałość i poczucie bycia niezauważonym.',
'Mała, sympatyczna mysz oznacza skromne, ale prawdziwe radości.',
'Wiele myszy w domu to drobiazgi, które urosły w zmartwienie.',
'Jakie drobiazgi podgryzają twój spokój?',
'');
S('Szczur','zwierzeta','szczur,szczura,szczury,szczurem,szczurow',
'Szczur w sennikach to nieprzyjaciel, zdrada i szkody materialne.',
'Szczur symbolizuje to, czym się brzydzimy, w sobie lub w otoczeniu: nieuczciwość, poczucie zagrożenia, ale też przetrwanie i spryt.',
'Oswojony szczur oznacza spryt i umiejętność radzenia sobie w trudnych warunkach.',
'Atakujące szczury mówią o poczuciu, że ktoś cię wykorzystuje lub obgaduje.',
'Komu nie ufasz i dlaczego?',
'Biały szczur|zaskakujący sojusznik;Szczur ucieka|nieuczciwy człowiek odejdzie');
S('Ryba','zwierzeta','ryb,rybk,karp,szczupak,pstrag,losos,sledz',
'Ryba w polskich sennikach to dostatek i często zapowiedź ciąży w rodzinie. Łowienie ryb wróżyło zyski, a martwa ryba rozczarowanie.',
'Ryby pływają w głębi, więc są symbolem treści nieświadomych: intuicji, emocji i pomysłów, które dopiero wypływają.',
'Złapana duża ryba to sukces, pomysł albo dobra wiadomość, często o dziecku.',
'Śnięta ryba lub ryba, która się wymyka, to zaprzepaszczona szansa.',
'Jaki pomysł pływa w tobie, czekając na złowienie?',
'Złota rybka|spełnienie życzenia;Łowienie ryb|cierpliwe zabieganie o cel;Ryba w akwarium|uczucia zamknięte w ciasnej przestrzeni;Jedzenie ryby|przyswojenie nowej wiedzy');
S('Ptak','zwierzeta','ptak,ptaki,ptaka,ptakow,ptaszek,ptaszk,ptasz',
'Ptaki przynoszą wiadomości. Ptak wlatujący do domu wróżył ważną nowinę, śpiewający radość.',
'Ptak oznacza myśli, marzenia i duchowe aspiracje. Ptak w klatce mówi o ograniczonej wolności.',
'Śpiewające ptaki to dobre wieści i lekkość ducha.',
'Ptak w klatce lub ranny ptak mówi o ograniczeniu lub zranionych marzeniach.',
'Jaka wiadomość chce do ciebie dolecieć?',
'Ptak w klatce|poczucie uwięzienia;Ptak wlatuje do domu|nowina;Gniazdo|dom, rodzina, bezpieczeństwo;Martwy ptak|porzucony plan');
S('Gołąb','zwierzeta','golab,golebi,golebie,golebia,golabek,golabk,golebica',
'Gołąb wróżył zgodę, list od ukochanej osoby i pomyślność w domu.',
'To symbol pokoju, czułości i pojednania, a także dobrej wiadomości.',
'Para gołębi zapowiada miłość i porozumienie.',
'Spłoszone gołębie mówią o kruchym spokoju.',
'Z kim chcesz zawrzeć pokój?',
'Biały gołąb|pojednanie, czysta intencja;Para gołębi|udany związek');
S('Kruk i wrona','zwierzeta','kruk,kruka,kruki,wron,gawron,kawka',
'Kruk i wrona zapowiadały w tradycji smutne wieści lub kłótnię, a ich krakanie nad domem nieszczęście.',
'Czarne ptaki to symbol tajemnicy, przemiany i mądrości ukrytej w cieniu. W wielu kulturach kruk jest posłańcem między światami.',
'Spokojny kruk to mądrość, którą przynosi trudne doświadczenie.',
'Krzyczące wrony mówią o obawach i plotkach wokół ciebie.',
'Jakiej prawdy wolisz nie słyszeć?',
'');
S('Sowa','zwierzeta','sow,sowa,sowy,puchacz,puszczyk',
'Sowa w dawnych wierzeniach była ptakiem złowróżbnym, wieszczącym chorobę.',
'Dziś sowa to przede wszystkim mądrość, intuicja i zdolność widzenia w ciemności, czyli rozumienia tego, co ukryte.',
'Sowa patrząca na ciebie spokojnie zachęca, by zaufać wiedzy, którą już masz.',
'Pohukiwanie sowy w ciemności mówi o niepokoju i bezsenności myśli.',
'Co już wiesz, choć udajesz, że nie?',
'');
S('Orzeł','zwierzeta','orzel,orla,orly,orlem,orlow',
'Orzeł wróżył zaszczyty, wysoką pozycję i powodzenie w ambitnych sprawach.',
'Orzeł symbolizuje siłę, przenikliwość i szerokie spojrzenie na sprawy.',
'Szybujący orzeł zapowiada wzlot i spełnienie ambicji.',
'Ranny orzeł mówi o urażonej dumie.',
'Na co patrzysz zbyt z bliska?',
'');
S('Bocian','zwierzeta','bocian,bociana,bociany',
'W Polsce bocian zwiastuje narodziny dziecka, szczęście domu i powrót wiosny.',
'Bocian to obraz rodzinnego ciepła, powrotów i nowego życia.',
'Bocian na dachu oznacza szczęście i spokój w domu.',
'Bocian odlatujący mówi o pożegnaniu z ważnym etapem.',
'Na co czekasz jak na wiosnę?',
'');
S('Kura i kogut','zwierzeta','kur,kura,kury,kurcz,kogut,kogucik,kokosz',
'Kury zapowiadały plotki sąsiedzkie, ale też drobny dostatek. Pianie koguta wróżyło ważną wiadomość lub pobudkę do działania.',
'Kura to opiekuńczość i codzienność domu, kogut pewność siebie, czasem zarozumialstwo.',
'Kura wysiadująca jaja oznacza cierpliwość, która się opłaci.',
'Kłótliwe ptactwo to zamieszanie i obmowa w otoczeniu.',
'Gdzie bierze cię gadanie innych?',
'Kogut pieje|czas się obudzić i działać;Kurczęta|drobne, nowe sprawy do pielęgnowania');
S('Krowa','zwierzeta','krow,krowa,krowy,cielak,ciel,ciele',
'Krowa to w tradycji wiejskiej dostatek, żywicielka domu. Krowa tłusta wróżyła dobre lata, chuda biedę.',
'Krowa symbolizuje macierzyństwo, cierpliwość i spokojne dostarczanie zasobów.',
'Dojenie krowy zapowiada korzyść z cierpliwej pracy.',
'Chuda lub chora krowa oznacza wyczerpanie zasobów, także sił.',
'Kto czerpie z twojej hojności i czy wystarcza dla ciebie?',
'');
S('Byk','zwierzeta','byk,byka,byki,bykiem,woly',
'Byk zapowiadał siłę i wpływowego człowieka; atakujący byk kłopot z kimś porywczym.',
'Byk to męska siła, upór, popęd i płodność.',
'Spokojny byk to siła pod kontrolą i stabilność.',
'Szarżujący byk oznacza gniew, swój lub cudzy.',
'Z kim się przepychasz na rogi?',
'');
S('Świnia','zwierzeta','swin,swinia,swinie,wieprz,prosiak,prosie,prosiat,maciora',
'W polskim senniku świnia wróży, o dziwo, pieniądze i dostatek. Tłuste świnie to dobre interesy.',
'Świnia może też obrazować łakomstwo, brak umiaru albo poczucie, że ktoś zachowuje się nieelegancko.',
'Świnie w zagrodzie zapowiadają zysk i obfitość.',
'Brudna świnia mówi o wstydzie lub nieczystych sprawach.',
'Czego masz w nadmiarze, a czego za mało?',
'');
S('Owca i baran','zwierzeta','owc,owca,owce,owieczk,baran,barana,jagni,jagnie',
'Owce wróżą spokój i dobrobyt, stado owiec zyski, a jagnię łagodne uczucie.',
'Owca to łagodność, ale też podążanie za tłumem. Baran upór.',
'Białe owce na pastwisku to spokój i dostatek.',
'Zagubiona owca mówi o poczuciu odosobnienia.',
'Czy idziesz swoją drogą, czy za stadem?',
'');
S('Koza','zwierzeta','koz,koza,kozy,kozioł,koziol,kozla,kozle',
'Koza w tradycji to drobny zysk i upór, kozioł przekora.',
'Koza symbolizuje niezależność, zwinność w trudnym terenie i przekorę.',
'Wspinająca się koza oznacza wytrwałe pięcie się w górę.',
'Bodzący kozioł to konflikt z kimś upartym.',
'Gdzie twój upór pomaga, a gdzie przeszkadza?',
'');
S('Wilk','zwierzeta','wilk,wilka,wilki,wilkiem,wilczur,wilcz',
'Wilk zapowiadał wroga i niebezpieczeństwo. Ucieczka przed wilkiem to ratunek z kłopotów.',
'Wilk to instynkt, samotność i siła watahy. Może być obrazem dzikiej, nieokiełznanej części nas.',
'Wilk spokojny lub przyjazny to zaufanie własnemu instynktowi.',
'Wilk atakujący mówi o zagrożeniu ze strony kogoś drapieżnego.',
'Czy słuchasz swojego instynktu?',
'Wataha|wspólnota lub presja grupy;Wycie wilka|samotność, tęsknota');
S('Niedźwiedź','zwierzeta','niedzwiedz,niedzwiedzi,niedzwiedzia,misiu,misia',
'Niedźwiedź wróżył potężnego przeciwnika lub opiekuna, zależnie od tego, czy atakował.',
'To symbol siły, opiekuńczości i potrzeby wycofania się, jak w zimowym śnie.',
'Spokojny niedźwiedź to potrzeba odpoczynku i regeneracji.',
'Atak niedźwiedzia mówi o przytłaczającej sile, z którą się mierzysz.',
'Czy potrzebujesz zimowego snu?',
'');
S('Lis','zwierzeta','lis,lisa,lisy,lisem,lisic,lisk',
'Lis w sennikach oznaczał przebiegłego człowieka i podstęp.',
'Lis to spryt, sprawność i umiejętność dostosowania się. Bywa obrazem naszej własnej przebiegłości.',
'Lis bawiący się to zręczność i lekkość w trudnej sprawie.',
'Lis kradnący to ktoś, kto chce cię przechytrzyć.',
'Gdzie potrzebujesz trochę sprytu?',
'');
S('Lew i tygrys','zwierzeta','lew,lwa,lwy,lwem,lwic,tygrys,tygrysa,tygrysy,lampart,pantera',
'Lew wróżył możnego protektora lub groźnego przeciwnika, tygrys niebezpieczeństwo.',
'Wielkie koty to duma, odwaga, władza i dziki temperament.',
'Lew spokojny u twego boku to odwaga i przywództwo.',
'Atakujący drapieżnik mówi o gniewie lub kimś, kto dominuje.',
'Gdzie potrzebujesz więcej odwagi?',
'');
S('Słoń','zwierzeta','slon,slonia,slonie,sloniem',
'Słoń to dobry znak: stałość, mądrość i wsparcie wpływowych ludzi.',
'Słoń symbolizuje pamięć, cierpliwość i siłę, która nie potrzebuje agresji.',
'Słoń zapowiada stabilizację i mądre decyzje.',
'Rozzłoszczony słoń to stłumiona złość, która może wybuchnąć.',
'Co pamiętasz, choć wolisz zapomnieć?',
'');
S('Małpa','zwierzeta','malp,malpa,malpy,malpk,szympans,goryl',
'Małpa wróżyła fałszywych przyjaciół i pochlebców.',
'Małpa to naśladownictwo, psota, ale też ciekawość i spontaniczność.',
'Wesoła małpa zachęca do zabawy i luzu.',
'Złośliwa małpa to ktoś, kto cię przedrzeźnia lub kopiuje.',
'Kogo naśladujesz zamiast być sobą?',
'');
S('Zając i królik','zwierzeta','zajac,zajaca,zajace,krolik,krolika,kroliki,krolicz',
'Zając zapowiadał podróż lub ucieczkę od kłopotu, czasem tchórzliwość. Królik płodność i rodzinne szczęście.',
'Oba zwierzęta symbolizują płodność, czujność i szybkość reakcji.',
'Króliki w trawie to obfitość i nowe pomysły.',
'Uciekający zając to lęk i unikanie.',
'Przed czym uciekasz zbyt szybko?',
'');
S('Jeż','zwierzeta','jez,jeza,jeze,jezem,jezow,jezyk w lesie',
'Jeż wróżył kłótliwego sąsiada lub kolce w drobnych sprawach.',
'Jeż to obrona przez dystans: miękki środek ukryty pod kolcami.',
'Przyjazny jeż oznacza, że ktoś szorstki okaże się dobry.',
'Kłujący jeż to drażliwość, twoja lub czyjaś.',
'Przed kim się najeżasz?',
'');
S('Motyl','zwierzeta','motyl,motyla,motyle,motylem,motylk,cma,cmy,cme',
'Motyl wróżył radość, lekkie uczucie i dobre wiadomości.',
'Motyl to klasyczny symbol przemiany i duszy. Poprzedza go etap gąsienicy i poczwarki.',
'Kolorowe motyle zapowiadają radosną zmianę.',
'Ćma w ciemności mówi o zauroczeniu, które może sparzyć.',
'Jaka przemiana się w tobie dokonuje?',
'');
S('Pszczoła i osa','zwierzeta','pszczol,pszczoly,pszczola,ul,ula,ule,os,osa,osy,szersz,trzmiel',
'Pszczoły zapowiadają pracowitość i zysk, ul dobrobyt. Użądlenie wróżyło przykrą wiadomość.',
'Pszczoła to współpraca i wytrwałość, osa drażliwość i złośliwe słowa.',
'Pracujące pszczoły to owocna praca zespołowa.',
'Użądlenie mówi o przykrym słowie lub zazdrości.',
'Kto cię ostatnio użądlił słowem?',
'Ul pełen miodu|dobrobyt z wytrwałej pracy;Rój|natłok spraw');
S('Owady i robaki','zwierzeta','robak,robaki,robakow,glist,larw,czerw,mucha,muchy,karaluch,karaluch,prusak,pchl,wesz,wszy,kleszcz,komar',
'W sennikach robaki to zgryzota albo, nieoczekiwanie, pieniądze. Wszy i pchły tradycyjnie wróżyły zysk.',
'Robaki i owady to zwykle drobne, uporczywe zmartwienia, poczucie zanieczyszczenia lub to, co nas podgryza od środka.',
'Owady znikające lub wymiatane to pozbycie się zmartwień.',
'Robaki na ciele lub w jedzeniu mówią o czymś, co cię niepokoi i czego się brzydzisz.',
'Co cię gryzie od środka?',
'Wszy we włosach|tradycyjnie pieniądze;Muchy|natrętne myśli lub ludzie;Karaluchy|problem, którego nie da się łatwo pozbyć;Kleszcz|ktoś, kto żeruje na twojej energii');
S('Żaba','zwierzeta','zaba,zaby,zabe,zabami,zabk,ropuch',
'Żaba wróżyła zmianę pogody i pochlebstwa. Rechot oznaczał plotki.',
'Żaba to przemiana (od kijanki), oczyszczenie i niespodziewana wartość w czymś niepozornym.',
'Żaba w czystym stawie to odnowa.',
'Ropucha mówi o czymś odpychającym, co jednak ma znaczenie.',
'Co niepozornego okaże się ważne?',
'');
S('Żółw','zwierzeta','zolw,zolwia,zolwie',
'Żółw zapowiadał powolny, lecz pewny postęp i długie życie.',
'Żółw to cierpliwość, ochrona i potrzeba schronienia się w skorupie.',
'Idący żółw to wytrwałość, która wygra.',
'Żółw schowany w skorupie mówi o wycofaniu.',
'Gdzie warto zwolnić?',
'');
S('Krokodyl','zwierzeta','krokodyl,aligator',
'Krokodyl wróżył obłudnego wroga.',
'Krokodyl symbolizuje ukryte niebezpieczeństwo i pierwotny lęk.',
'Krokodyl daleko na brzegu oznacza, że zagrożenie jest pod kontrolą.',
'Atak krokodyla to poczucie, że coś może cię nagle pochłonąć.',
'Co czai się tuż pod powierzchnią?',
'');
S('Delfin i wieloryb','zwierzeta','delfin,wieloryb,orka,rekin',
'Delfin zapowiadał pomoc w trudnej sprawie, rekin wroga.',
'Delfin to radość, inteligencja i przyjazne emocje; wieloryb głębia; rekin agresja i zagrożenie.',
'Pływanie z delfinami to radość i harmonia z uczuciami.',
'Rekin to wrogość, która krąży blisko.',
'Kto pomaga ci utrzymać się na powierzchni?',
'');
S('Łabędź','zwierzeta','labedz,labedzia,labedzie',
'Łabędź wróżył wierną miłość i szczęście małżeńskie.',
'Łabędź to elegancja, wierność i przemiana (brzydkie kaczątko).',
'Para łabędzi to trwałe uczucie.',
'Czarny łabędź mówi o niespodziewanym zdarzeniu.',
'Komu dochowujesz wierności?',
'');

// Ludzie i relacje. Treści autorskie serwisu.
S('Matka','ludzie','matk,mama,mamy,mame,mamie,mamo,mamu,mamus,mamusi,mateczk',
'Matka we śnie to w tradycji dobra wróżba: opieka, ostrzeżenie przed błędem albo wieść z domu rodzinnego.',
'Postać matki odnosi się do troski, bezpieczeństwa i wewnętrznego głosu, który nas ocenia lub wspiera. Bywa też obrazem relacji z własną mamą.',
'Uśmiechnięta matka to poczucie bezpieczeństwa i wsparcie w ważnej sprawie.',
'Gniewna lub smutna matka mówi o poczuciu winy albo niespełnionych oczekiwaniach.',
'Czyjej aprobaty wciąż szukasz?',
'Zmarła matka we śnie|tęsknota, czasem dobra rada lub błogosławieństwo;Kłótnia z matką|potrzeba niezależności;Matka chora|lęk o bliskich');
S('Ojciec','ludzie','ojciec,ojca,ojcu,ojcem,ojcze,tata,taty,tate,tacie,tatus',
'Ojciec we śnie zapowiadał radę, opiekę lub ważną decyzję w sprawach majątku.',
'Ojciec symbolizuje autorytet, zasady, ochronę i świat zewnętrzny. Sen o nim mówi o naszym stosunku do władzy i odpowiedzialności.',
'Rozmowa z ojcem to dojrzałość i pewność w podejmowaniu decyzji.',
'Surowy ojciec to wewnętrzny krytyk, który nie pozwala odetchnąć.',
'Czyimi zasadami żyjesz?',
'Zmarły ojciec|potrzeba wsparcia lub zamknięcie dawnej sprawy;Kłótnia z ojcem|bunt wobec autorytetu');
S('Dziecko','ludzie','dzieck,dziec,dzieci,dzieciak,dzieciat,dziecie,synek,coreczk,maluch',
'Dziecko we śnie to w tradycji radość, ale też troski. Zdrowe dziecko wróżyło pomyślność, płaczące kłopoty.',
'Dziecko symbolizuje nowy początek, niewinność i nasze wewnętrzne dziecko: potrzeby, które nie zostały zaspokojone.',
'Roześmiane dziecko zapowiada nowy, udany początek i radość.',
'Zagubione lub płaczące dziecko to zaniedbana potrzeba albo lęk o coś delikatnego.',
'Czego wciąż potrzebuje twoje wewnętrzne dziecko?',
'Własne dziecko w niebezpieczeństwie|naturalny lęk rodzica, nie przepowiednia;Cudze dziecko|nowy projekt lub obowiązek;Zgubione dziecko|utracona część siebie;Dziecko na rękach|troska o coś kruchego');
S('Niemowlę','ludzie','niemowl,noworod,bobas,dzidzi,bobask',
'Niemowlę zapowiadało nowe sprawy, czasem ciążę w otoczeniu.',
'Niemowlę to coś zupełnie nowego w twoim życiu: pomysł, uczucie albo etap, który wymaga stałej opieki.',
'Spokojne niemowlę to pomyślny początek.',
'Zapomniane niemowlę to coś ważnego, czego nie pielęgnujesz.',
'Co się w tobie dopiero narodziło?',
'');
S('Babcia i dziadek','ludzie','babci,babcia,babcie,babuni,dziadek,dziadk,dziadz,dziadziu,dziadkow',
'Dziadkowie we śnie przynoszą radę i ostrzeżenie. Zmarła babcia lub dziadek mieli przychodzić, by czuwać nad rodziną.',
'Dziadkowie to mądrość, tradycja, rodzinna historia i bezwarunkowa akceptacja.',
'Ciepłe spotkanie z dziadkami to poczucie zakorzenienia i wsparcia.',
'Smutni dziadkowie mówią o tęsknocie lub poczuciu, że coś z rodzinnej tradycji zostało zaniedbane.',
'Jaką radę dałaby ci teraz babcia lub dziadek?',
'');
S('Brat i siostra','ludzie','brat,brata,bracia,bratem,bracie,siostr,siostra,rodzenstw',
'Rodzeństwo we śnie to wieść od rodziny lub drobne nieporozumienie.',
'Brat lub siostra symbolizują relacje partnerskie, rywalizację i cechy, które dzielimy z bliskimi.',
'Zgoda z rodzeństwem to wsparcie i solidarność.',
'Kłótnia z rodzeństwem to stare rywalizacje lub urazy.',
'Z kim się porównujesz?',
'');
S('Były partner','ludzie','bylego,bylym,bylej,eks,ex,byly chlopak,byla dziewczyna,byly maz,byla zona,byly partner,byla partnerka,byly narzeczony,byla narzeczona,byla milosc',
'Dawne sennik mówią, że sen o dawnej miłości zapowiada powrót wspomnień lub wiadomość od kogoś z przeszłości.',
'Najczęściej taki sen nie dotyczy samej osoby, tylko emocji z tamtego czasu: tęsknoty, żalu albo cechy, którą wtedy w sobie mieliśmy.',
'Spokojna rozmowa z byłym partnerem oznacza pogodzenie się z przeszłością.',
'Ból, zdrada lub ponowne rozstanie we śnie mówią o niezamkniętej ranie.',
'Czego z tamtego czasu brakuje ci dziś, a co dobrze, że minęło?',
'Powrót do byłego|tęsknota za poczuciem, a niekoniecznie za osobą;Były z nową partnerką lub partnerem|pożegnanie;Kłótnia z byłym|niewypowiedziane słowa');
S('Partner i ukochana osoba','ludzie','maz,meza,mezem,mezu,zona,zony,zone,partner,partnerk,chlopak,dziewczyn,ukochan,narzeczon',
'Sen o ukochanej osobie wróżył według tradycji rychłe spotkanie lub rozmowę o przyszłości.',
'Sen o partnerze odzwierciedla stan związku: bliskość, potrzeby albo obawy, których nie mówimy głośno.',
'Czuły sen o partnerze to bliskość i zaufanie.',
'Partner, który odchodzi lub zdradza, to zwykle lęk przed utratą, a nie przepowiednia.',
'Czego chcesz powiedzieć bliskiej osobie?',
'Partner odchodzi|lęk przed odrzuceniem;Partner obcy|zmiana w związku;Ślub z partnerem|chęć głębszego zobowiązania');
S('Nieznajomy','ludzie','nieznajom,obcy,obca,obcego,obcym,nieznany mezczyzn,nieznana kobiet,tajemnicz',
'Obcy człowiek we śnie zapowiadał gościa, zmianę albo nowe znajomości.',
'Nieznajomy to często część nas samych, której jeszcze nie znamy: talent, pragnienie lub cecha.',
'Życzliwy nieznajomy to nowe możliwości i pomoc z niespodziewanej strony.',
'Groźny nieznajomy to lęk przed nieznanym albo wyparte emocje.',
'Jaką cechę widzisz w tej postaci, której sobie odmawiasz?',
'');
S('Przyjaciel','ludzie','przyjaci,przyjaciel,przyjaciol,przyjaciolk,kumpel,kolezank,kolega,znajom',
'Przyjaciel we śnie zapowiadał dobre wieści albo wsparcie; kłótnia z przyjacielem przestrzegała przed pochopnym słowem.',
'Przyjaciel symbolizuje cechy, które cenimy, i naszą potrzebę przynależności.',
'Wspólna zabawa to radość i dobre relacje.',
'Zdrada przyjaciela to obawa przed rozczarowaniem.',
'Za kim tęsknisz z dawnych lat?',
'');
S('Szef i praca','ludzie','szef,szefa,szefow,szefem,szefow,kierownik,prezes,przelozon,pracodawc',
'Przełożony we śnie zapowiadał zmiany w pracy, pochwałę lub nagłą decyzję.',
'Szef to autorytet, kontrola i ocena. Sen pokazuje, jak czujesz się w hierarchii.',
'Pochwała od szefa to wiara w siebie i uznanie.',
'Krzyczący szef to przeciążenie i lęk przed oceną.',
'Kto rządzi twoim czasem?',
'');
S('Nauczyciel i szkoła','ludzie','szkol,szkola,szkole,nauczyciel,nauczycielk,klasa,lekcj,uczen,uczni',
'Szkoła we śnie zapowiadała naukę przez doświadczenie, czasem trudną lekcję od życia.',
'Sen o szkole wraca, gdy czujemy się oceniani lub uczymy się czegoś nowego. Nauczyciel to głos autorytetu i mądrości.',
'Przyjazna szkoła to otwartość na naukę i rozwój.',
'Powrót do ławki z poczuciem wstydu to dawne kompleksy wywołane nową sytuacją.',
'Jakiej lekcji życie wciąż ci nie odpuszcza?',
'Powrót do szkoły jako dorosły|niedokończona sprawa z przeszłości;Nieprzygotowanie do lekcji|obawa przed oceną');
S('Lekarz','ludzie','lekarz,lekarza,doktor,doktora,pielegniark,dentyst',
'Lekarz we śnie zapowiadał według tradycji poprawę zdrowia lub pomoc w kłopocie.',
'Lekarz to potrzeba uzdrowienia, troski o siebie i fachowej rady.',
'Lekarz pomagający to uzdrowienie i znalezienie rozwiązania.',
'Niepokojąca diagnoza we śnie zwykle wyraża lęk, a nie stan zdrowia.',
'Co w tobie potrzebuje leczenia?',
'');
S('Policja','ludzie','polic,policjant,policja,radiowoz,mundurow,aresztow,zatrzyma',
'Policja we śnie wróżyła kłopoty urzędowe lub pilną sprawę do załatwienia.',
'Policja to porządek, kontrola i sumienie. Sen może dotyczyć poczucia winy lub potrzeby ochrony.',
'Pomoc policji to ochrona i porządek w sprawach.',
'Ucieczka przed policją to poczucie winy lub łamanie własnych zasad.',
'Jakie reguły ostatnio naginasz?',
'');
S('Złodziej','ludzie','zlodziej,zlodzieja,okrad,okradl,kradziez,kradn,ukradl,ukradli,wlamani,wlamal',
'Złodziej zapowiadał stratę albo nieuczciwego człowieka. Złapany złodziej oznaczał odzyskanie straty.',
'Złodziej to obraz czegoś, co nam odbiera energię, czas lub poczucie wartości.',
'Złapanie złodzieja to odzyskanie kontroli nad sprawą.',
'Kradzież we śnie to poczucie, że ktoś cię wykorzystuje.',
'Kto lub co kradnie twój czas?',
'Kradzież portfela|obawa o tożsamość i bezpieczeństwo;Włamanie do domu|naruszenie granic;Ty kradniesz|brak czegoś, co chcesz zdobyć');
S('Zmarły','ludzie','zmarl,zmarla,zmarly,zmarlego,zmarlej,nieboszczyk,nieboszcz,umarly,umarla',
'Według dawnych wierzeń zmarły przychodzi we śnie z wiadomością lub prośbą o pamięć i modlitwę. Zmarły uśmiechnięty wróżył pomyślność, zmarły proszący o coś zmianę pogody lub troskę.',
'Sny o zmarłych są częścią żałoby i przywiązania. Pozwalają domknąć rozmowę, pożegnać się lub poczuć obecność bliskiej osoby.',
'Spokojne, ciepłe spotkanie ze zmarłym to pocieszenie i pogodzenie się ze stratą.',
'Smutny zmarły lub poczucie niedokończonej sprawy mówią o żałobie, która potrzebuje czasu.',
'Co chcesz jeszcze powiedzieć tej osobie?',
'Zmarły coś daje|błogosławieństwo, dobra wróżba;Zmarły coś zabiera|ludowa przestroga, ostrożność w sprawach zdrowia;Rozmowa ze zmarłym|potrzeba pożegnania;Zmarły żyje we śnie|tęsknota');
S('Ksiądz','ludzie','ksiadz,ksiedz,kaplan,proboszcz,zakonnic,zakonnik,biskup,papiez',
'Ksiądz w ludowym senniku miewał znaczenie dwojakie: pociechę i radę albo zapowiedź uroczystości, w tym smutnej.',
'Postać duchownego to sumienie, potrzeba duchowego oparcia i sensu.',
'Błogosławieństwo to spokój sumienia.',
'Surowy duchowny to poczucie winy lub oceny.',
'Czego szuka twoja dusza?',
'');
S('Teściowa','ludzie','tesciow,tesciowa,tesciowej,tesc,tesciem',
'Teściowa we śnie, wedle ludowych żartów i sennika, zapowiadała drobne spory w rodzinie.',
'To obraz rodziny partnera, oczekiwań i granic między rodzinami.',
'Zgoda z teściową to harmonia w rodzinie.',
'Kłótnia z nią to potrzeba postawienia granic.',
'Gdzie przebiega granica między twoją rodziną a rodziną bliskiej osoby?',
'');
S('Znana osoba','ludzie','aktor,aktork,piosenkar,celebryt,gwiazd filmow,slawn,prezydent,krol,krolow,ksiezniczk,ksiaze',
'Spotkanie z kimś sławnym lub możnym zapowiadało zaszczyty i protekcję.',
'Sławna postać to cecha, którą podziwiamy, lub pragnienie uznania i bycia zauważonym.',
'Przyjazna rozmowa z gwiazdą to rosnąca pewność siebie.',
'Ignorowanie przez sławę to poczucie bycia niedocenionym.',
'Jaką cechę tej osoby chcesz mieć w sobie?',
'Król lub królowa|władza nad własnym życiem, autorytet;Księżniczka|marzenia, delikatność, potrzeba opieki');

// Ciało i zdrowie. Treści autorskie serwisu.
S('Zęby','cialo','zab,zeba,zebow,zeby,zebami,zebach,uzebieni,szczek',
'Zęby w polskim senniku mówią o rodzinie i zdrowiu bliskich. Zdrowe, białe zęby wróżyły pomyślność, a bolące lub chore kłopot w domu.',
'Zęby kojarzą się z siłą, wyglądem i sprawczością (gryziemy, bronimy się). Sen o zębach często pojawia się przy stresie i zaciskaniu szczęki w nocy.',
'Piękne zęby i szeroki uśmiech to pewność siebie i dobre zdrowie.',
'Ból zęba lub zęby chore mówią o napięciu, które trzymasz w sobie.',
'Co zaciskasz w zębach, zamiast to powiedzieć?',
'Ból zęba|drobny, ale uporczywy problem;Mycie zębów|dbanie o wizerunek;Złoty ząb|zysk, choć nie bez kosztu;Dentysta|potrzeba naprawy czegoś w życiu');
S('Włosy','cialo','wlos,wlosy,wlosow,wlosami,warkocz,fryzur,grzyw,loki,lokow',
'Włosy to w tradycji siła i zdrowie. Długie, gęste włosy wróżyły dostatek i powodzenie, wypadające straty.',
'Włosy symbolizują witalność, kobiecość lub męskość, a także myśli. Zmiana fryzury we śnie to zmiana wizerunku lub nastawienia.',
'Lśniące, piękne włosy to energia i atrakcyjność.',
'Wypadające włosy mówią o utracie siły lub lęku przed starzeniem się.',
'Jak chcesz, żeby inni cię widzieli?',
'Obcinanie włosów|odcięcie się od przeszłości, nowy etap;Wypadanie włosów|utrata energii, stres;Siwe włosy|mądrość lub lęk przed upływem czasu;Czesanie|porządkowanie myśli;Łysienie|obawa o atrakcyjność lub siłę');
S('Krew','cialo','krew,krwi,krwia,krwaw,krwawi,krwotok',
'Krew w ludowym senniku często oznaczała więzy rodzinne i krewnych, a także pieniądze. Krew na ubraniu zapowiadała kłopot.',
'Krew to siła życiowa, ale też zranienie i utrata energii. Sen może dotyczyć emocji, które "krwawią".',
'Krew, która przestaje płynąć, to gojenie się dawnej rany.',
'Dużo krwi i strach mówią o wyczerpaniu lub silnym zranieniu.',
'Co pozbawia cię siły?',
'Krew z nosa|drobny, przejściowy kłopot;Krew na rękach|poczucie winy;Krwawienie z rany|emocjonalne zranienie;Krew w wodzie|niepokój w uczuciach');
S('Ciąża','cialo','ciaz,ciaza,ciazy,ciaze,w ciazy,brzemienn,spodziewam sie dziecka,test ciazowy',
'W polskiej tradycji ciąża we śnie wróżyła dla kobiety dostatek i radość, dla mężczyzny nowe plany, a dla starszych osób nowinę w rodzinie.',
'Ciąża we śnie rzadko jest przepowiednią. To obraz czegoś, co w nas dojrzewa: idei, projektu, zmiany, która potrzebuje czasu.',
'Radosna ciąża to dojrzewanie dobrego planu i gotowość na nowe.',
'Ciąża z lękiem to obawa przed odpowiedzialnością lub zmianą.',
'Co w tobie rośnie i kiedy przyjdzie na świat?',
'Ciąża mężczyzny|twórczy pomysł, nowy projekt;Ciąża bliskiej osoby|zmiana w jej życiu lub w waszej relacji;Ciąża bliźniacza|podwójne wyzwanie lub korzyść;Nieplanowana ciąża|zaskakujący obrót spraw');
S('Poród','cialo','porod,porodu,rodzilam,rodzila,rodzenie,urodzil,urodzila,urodzen,narodzin,rodzenie',
'Narodziny dziecka we śnie to dobra wróżba: koniec kłopotów i początek lepszego czasu.',
'Poród to zakończenie długiego procesu i narodziny czegoś nowego. Ból porodu to wysiłek, który się opłaci.',
'Szczęśliwy poród to sukces po długim wysiłku.',
'Trudny poród mówi o zmianie, która przychodzi z oporem.',
'Co gotowe jest przyjść na świat?',
'');
S('Nogi i stopy','cialo','noga,nogi,nog,noge,nogami,stopa,stopy,stop,kolan,kostk,bose stopy,boso',
'Nogi to droga życiowa. Zdrowe nogi wróżyły podróż i powodzenie, złamana noga przeszkodę.',
'Nogi to stabilność, ruch naprzód i samodzielność.',
'Szybki, lekki krok to postęp i pewność celu.',
'Nogi jak z waty lub ranne mówią o lęku przed ruszeniem naprzód.',
'Dokąd chcesz zajść?',
'Bose stopy|bliskość z naturą, prostota;Złamana noga|zatrzymanie planów;Mycie nóg|pokora, oczyszczenie');
S('Ręce i dłonie','cialo','reka,rece,reki,reke,dlon,dlonie,dloni,palec,palce,palcow,paznok',
'Ręce wróżyły pracę i jej owoce; czyste ręce uczciwy zysk, brudne kłopot, a uścisk dłoni zgodę.',
'Ręce to działanie, dawanie i branie, kontakt z ludźmi. Sen o rękach mówi o tym, co robimy i co trzymamy.',
'Splecione dłonie to bliskość i współpraca.',
'Ranne lub związane ręce to poczucie bezsilności.',
'Co trzymasz, choć czas to puścić?',
'Mycie rąk|chęć zdjęcia odpowiedzialności;Obcięty palec|strata lub zerwanie;Długie paznokcie|ostrożność wobec ludzi');
S('Oczy','cialo','oko,oczy,oczu,oczami,wzrok,slepot,slepy,niewidom',
'Oczy we śnie to czujność i prawda. Piękne oczy wróżyły miłość, chore lub utracone wzrok oszustwo.',
'Oczy to percepcja, świadomość i to, czego nie chcemy widzieć.',
'Jasne spojrzenie to zrozumienie sytuacji.',
'Ślepota we śnie oznacza, że coś przed tobą umyka.',
'Czego nie chcesz zobaczyć?',
'');
S('Brzuch','cialo','brzuch,brzucha,brzuchu,zoladek,zoladk,pepek',
'Duży brzuch wróżył dostatek, ból brzucha niepokój w sprawach domowych.',
'Brzuch to przeczucia, trawienie wydarzeń i emocji.',
'Pełny, spokojny brzuch to poczucie sytości i bezpieczeństwa.',
'Ból brzucha mówi o czymś, czego nie możesz przetrawić.',
'Co ci leży na żołądku?',
'');
S('Choroba','cialo','chor,chora,chory,choroba,chorob,goraczk,szpital,szpitala,szpitalu',
'Sen o chorobie, wedle ludowej przekory, często wróżył zdrowie i pomyślność.',
'Choroba we śnie to zmęczenie, przeciążenie lub sygnał, że coś wymaga troski. Nie jest diagnozą.',
'Wyzdrowienie we śnie to koniec trudnego etapu.',
'Ciężka choroba to lęk o siebie lub bliskich i potrzeba odpoczynku.',
'Gdzie zaniedbujesz siebie?',
'Szpital|potrzeba opieki i regeneracji;Choroba bliskiej osoby|lęk o nią;Własna choroba|wyczerpanie');
S('Rana','cialo','rana,rany,ranny,ranna,zranion,skaleczen,skaleczy,blizn',
'Rana wróżyła stratę lub obrazę, a gojąca się rana zgodę po sporze.',
'Rana to zranienie emocjonalne, blizna to doświadczenie, które zostawiło ślad.',
'Gojąca się rana oznacza, że przeszłość przestaje boleć.',
'Krwawiąca rana mówi o świeżym, bolesnym przeżyciu.',
'Kto cię zranił i czy jest czas na gojenie?',
'');
S('Śmierć własna','cialo','umieram,umarlem,umarlam,moja smierc,zginalem,zginelam,wlasna smierc,wlasny pogrzeb',
'Według tradycji własna śmierć we śnie wróży długie życie i zmianę na lepsze.',
'To sen o końcu jakiegoś etapu, starej tożsamości lub nawyku. Śmierć we śnie niemal zawsze oznacza przemianę.',
'Spokojna śmierć we śnie zapowiada odnowę i nowy początek.',
'Lęk przed śmiercią we śnie to obawa przed zmianą, która i tak nadchodzi.',
'Co w tobie musi się skończyć, żeby coś mogło się zacząć?',
'');
S('Lustro i odbicie','cialo','lustr,lusterk,odbici,przegladam sie,przegladac sie',
'Lustro zapowiadało w tradycji fałszywego przyjaciela, a stłuczone lustro siedem lat kłopotów.',
'Lustro to samoświadomość. To, co widzisz w odbiciu, mówi, jak oceniasz siebie.',
'Ładne odbicie to akceptacja siebie.',
'Obce lub zniekształcone odbicie to kryzys tożsamości.',
'Kogo widzisz w lustrze, kiedy nikt nie patrzy?',
'Stłuczone lustro|rozbity obraz siebie;Brak odbicia|poczucie bycia niewidzialnym');
S('Pocałunek','cialo','pocalun,calow,calowa,calowal,calowala,calujemy,buziak',
'Pocałunek wróżył zgodę, uczucie, ale czasem zdradę, gdy całował ktoś niepożądany.',
'Pocałunek to bliskość, akceptacja i połączenie z drugą osobą lub z jakąś jej cechą.',
'Czuły pocałunek to tęsknota za bliskością i otwartość na miłość.',
'Niechciany pocałunek mówi o przekroczonych granicach.',
'Z kim lub z czym chcesz się połączyć?',
'');
S('Intymność','cialo','seks,kochal sie,kochala sie,kochalismy,zblizen,intymn,erotycz,namiętn,namietn',
'Sny erotyczne w ludowej interpretacji zapowiadały namiętność lub nowe uczucie.',
'Takie sny są naturalne. Mówią o pragnieniu bliskości, akceptacji albo o cechach osoby, z którą śnimy, a nie zawsze o niej samej.',
'Ciepła, bezpieczna intymność to potrzeba bliskości.',
'Sen z poczuciem winy pokazuje konflikt między pragnieniem a zasadami.',
'Jaką cechę tej osoby chcesz mieć bliżej siebie?',
'');

// Dom i przedmioty. Treści autorskie serwisu.
S('Dom','dom','dom,domu,domem,domy,domow,domek,domk,mieszkani,chata,chatk',
'Dom we śnie to rodzina i bezpieczeństwo. Nowy dom wróżył zmianę losu na lepsze, walący się dom kłopot w rodzinie.',
'Dom symbolizuje nas samych: pokoje to różne części osobowości, piwnica to nieświadomość, strych wspomnienia.',
'Jasny, przytulny dom oznacza spokój ducha i harmonię w rodzinie.',
'Zniszczony dom mówi o poczuciu zagrożenia lub zaniedbaniu siebie.',
'Który pokój swojej duszy od dawna stoi zamknięty?',
'Nowy dom|nowy etap, inna wersja ciebie;Dom z dzieciństwa|wspomnienia, korzenie;Nieznane pokoje w domu|odkrywanie nowych możliwości;Remont|praca nad sobą;Przeprowadzka|duża zmiana życiowa');
S('Drzwi','dom','drzwi,drzwiami,furtk,brama,bramy,brame,wejscie,klamk',
'Otwarte drzwi zapowiadały nową szansę, zamknięte przeszkodę, a pukanie do drzwi wizytę lub wieść.',
'Drzwi to przejście między etapami, okazja i decyzja.',
'Otwierające się drzwi to nowa szansa.',
'Zamknięte lub zatrzaśnięte drzwi mówią o odrzuceniu lub barierze.',
'Za którymi drzwiami chcesz zajrzeć?',
'Pukanie do drzwi|wiadomość lub odwiedziny;Drzwi bez klamki|sytuacja bez wyjścia;Wiele drzwi|wybór');
S('Okno','dom','okno,okna,oknie,okien,oknem,szyba,szyby',
'Okno zapowiadało widoki na przyszłość; czyste dobre, brudne lub stłuczone niepewne.',
'Okno to perspektywa i sposób patrzenia na świat.',
'Szerokie okno z widokiem to jasna wizja przyszłości.',
'Stłuczona szyba to naruszone poczucie bezpieczeństwa.',
'Przez jakie okno patrzysz na swoje życie?',
'');
S('Klucz','dom','klucz,klucza,klucze,kluczem,kluczyk',
'Klucz zapowiadał rozwiązanie kłopotu, nowe mieszkanie lub tajemnicę.',
'Klucz to dostęp, rozwiązanie i odpowiedzialność.',
'Znaleziony klucz to rozwiązanie problemu.',
'Zgubiony klucz to poczucie, że nie masz dostępu do czegoś ważnego.',
'Jaki problem czeka na klucz?',
'');
S('Schody','dom','schod,schody,schodach,stopni,schodami',
'Wchodzenie po schodach wróżyło awans, schodzenie stratę.',
'Schody to postęp, rozwój albo zejście w głąb siebie.',
'Wchodzenie w górę to rozwój i ambicje.',
'Niekończące się schody to wysiłek bez widocznego efektu.',
'Na którym stopniu jesteś?',
'');
S('Winda','dom','wind,winda,windy,windzie',
'Winda zapowiadała szybkie zmiany pozycji, w górę lub w dół.',
'Winda to szybka zmiana statusu, nastroju lub sytuacji poza naszą kontrolą.',
'Winda w górę to awans.',
'Zacięta lub spadająca winda to utrata kontroli.',
'Komu oddajesz stery?',
'');
S('Łóżko','dom','lozk,lozko,lozku,posciel,kolder,poduszk',
'Łóżko wróżyło spokój lub chorobę, zależnie od stanu pościeli.',
'Łóżko to odpoczynek, intymność i potrzeba schronienia.',
'Czysta pościel to spokój i odpoczynek.',
'Łóżko pełne ludzi to brak prywatności.',
'Czy pozwalasz sobie na odpoczynek?',
'');
S('Toaleta i łazienka','dom','toalet,lazienk,ubikacj,kibel,sedes,wanna,wanny,prysznic',
'Łazienka to oczyszczenie z kłopotów. Kąpiel w czystej wodzie wróżyła zdrowie.',
'Szukanie toalety to potrzeba wyrażenia emocji lub prywatności, której brakuje.',
'Czysta łazienka to oczyszczenie i ulga.',
'Brudna toaleta lub brak drzwi to wstyd i brak granic.',
'Czego chcesz się pozbyć?',
'Szukanie toalety|brak czasu i miejsca dla siebie;Kąpiel|oczyszczenie, odprężenie');
S('Odchody','dom','kupa,kupe,kupy,kupka,kupke,kal,kalu,gowno,gowna,odchod,nawoz,lajn',
'Ludowy sennik zgodnie twierdzi: odchody we śnie to pieniądze, i to tym większe, im bardziej się w nich ubrudzisz.',
'Psychologicznie to sprawy, których chcemy się pozbyć, lub wstyd. Ale też nawóz: z tego, co wydaje się brudne, coś wyrośnie.',
'Wedle tradycji czeka cię zysk.',
'Wstyd i brud mówią o sytuacji, która cię krępuje.',
'Co z tego, czego się wstydzisz, może przynieść korzyść?',
'Wdepnięcie|niespodziewany zysk;Ubrudzenie się|większe pieniądze');
S('Piwnica i strych','dom','piwnic,strych,poddasz,lochu,loch',
'Piwnica wróżyła ukryte sprawy, strych dawne wspomnienia.',
'Piwnica to nieświadomość i ukryte lęki, strych wspomnienia i rodzinne historie.',
'Odkrywanie skarbów na strychu to odzyskanie dawnych talentów.',
'Ciemna, wilgotna piwnica to lęki zepchnięte na dno.',
'Co trzymasz zamknięte na dole?',
'');
S('Kuchnia','dom','kuchni,kuchnia,kuchenk,gotow,gotuje,gotowal,piekarnik,garnk,garnek',
'Kuchnia zapowiadała gości i krzątaninę. Gotowanie wróżyło udane przedsięwzięcie.',
'Kuchnia to serce domu, troska i przemiana surowego w gotowe.',
'Gotowanie dla bliskich to troska i wspólnota.',
'Przypalone jedzenie to pośpiech i zaniedbanie.',
'Co dla siebie gotujesz w życiu?',
'');
S('Telefon','dom','telefon,komork,smartfon,dzwonil,dzwonila,zadzwoni,dzwoni,sms',
'W nowszych sennikach telefon zapowiada wiadomość, często od osoby, o której myślisz.',
'Telefon to komunikacja i kontakt; awaria telefonu to bariera w porozumieniu.',
'Udana rozmowa to porozumienie i dobre wieści.',
'Nie można się dodzwonić to poczucie odcięcia.',
'Do kogo chcesz zadzwonić?',
'Zgubiony telefon|lęk przed utratą kontaktu;Rozbity ekran|zakłócone porozumienie;Telefon od zmarłego|tęsknota');
S('List','dom','list,listy,listu,listem,koperta,koperc,listonosz,poczta,poczty',
'List zapowiadał nowinę, zamknięty tajemnicę, a list z czarną obwódką smutną wieść.',
'List to wiadomość z nieświadomości lub od kogoś bliskiego.',
'Wesoły list to dobre wieści.',
'Nieotwarty list to sprawa, którą odkładasz.',
'Jaki list chcesz napisać?',
'');
S('Książka','dom','ksiazk,ksiazka,ksiega,ksieg,biblioteka,bibliotec',
'Książka wróżyła mądrość i naukę, otwarta księga odkrycie tajemnicy.',
'Książka to wiedza, historia życia i zapis doświadczeń.',
'Czytanie z przyjemnością to rozwój.',
'Niezrozumiała książka to poczucie zagubienia.',
'Czego teraz chcesz się nauczyć?',
'');
S('Zegar','dom','zegar,zegara,zegarek,zegark',
'Zegar zapowiadał ważny moment, zatrzymany zegar koniec pewnej sprawy.',
'Zegar to upływ czasu, presja terminów i cykle życia.',
'Zegar wybijający godzinę to właściwy moment na decyzję.',
'Zatrzymany zegar to zastój lub lęk przed starzeniem.',
'Na co czekasz, zamiast zacząć?',
'');
S('Świeca','dom','swiec,swieca,swieczk,znicz,plomyk',
'Zapalona świeca to nadzieja i modlitwa, zgaszona smutek.',
'Świeca to światło w ciemności, wiara i duchowość.',
'Jasny płomień świecy to nadzieja.',
'Zgasła świeca to wyczerpanie.',
'Co daje ci światło w ciemności?',
'');
S('Nóż i broń','dom','noz,noza,noze,nozem,sztylet,miecz,pistolet,karabin,bron,strzal,strzela,strzelil,strzelanin',
'Nóż wróżył kłótnię i zerwanie, broń konflikt lub obronę swoich racji.',
'Ostre narzędzia i broń to agresja, granice i siła. Bywa to złość, której nie wyrażasz.',
'Nóż w kuchni, użyty do pracy, to zdecydowanie.',
'Atak nożem lub strzelanina to silny konflikt lub poczucie zagrożenia.',
'Co chcesz przeciąć raz na zawsze?',
'Ktoś cię dźga|zdrada;Strzelanina|gwałtowna zmiana;Trzymasz broń|potrzeba obrony');
S('Prezent','dom','prezent,podarun,dostalem,dostalam,upomin',
'Prezent zapowiadał niespodziankę lub nowe uczucie.',
'Prezent to uznanie, wdzięczność i talenty, które dostaliśmy.',
'Radosny prezent to docenienie.',
'Niechciany prezent to zobowiązanie, którego nie chcesz.',
'Jaki dar w sobie nosisz?',
'');

// Natura i pogoda. Treści autorskie serwisu.
S('Ogień','natura','ogien,ognia,ogniem,ogniu,plomien,plomieni,ognisk,pozar,pozaru,pali sie,palil sie,plonie,plonal,splonal',
'Ogień w polskim senniku ma dwie twarze: jasny ogień w piecu to ciepło domu i miłość, pożar to kłótnia, gwałtowne zdarzenie lub namiętność, która wymyka się spod kontroli.',
'Ogień to energia, pasja, gniew i przemiana. Spala to, co stare, by zrobić miejsce na nowe.',
'Ciepłe ognisko to bliskość, pasja i twórcza energia.',
'Niszczący pożar to gniew lub namiętność, nad którą trudno zapanować.',
'Co w tobie płonie i czy cię ogrzewa, czy spala?',
'Pożar domu|silne emocje w rodzinie lub przemiana życia;Gaszenie ognia|tłumienie emocji lub opanowanie kryzysu;Ognisko|wspólnota, rozmowa;Poparzenie|nauczka po pochopnym działaniu');
S('Deszcz','natura','deszcz,deszczu,pada,padalo,ulew,mzawk,kropl',
'Deszcz w tradycji rolniczej to błogosławieństwo i urodzaj, zwłaszcza ciepły. Ulewa zapowiadała łzy lub nagłe zmartwienie.',
'Deszcz to oczyszczenie, ulga i smutek, który wreszcie spływa.',
'Ciepły deszcz to oczyszczenie i nowy wzrost.',
'Zimna ulewa to przygnębienie i nadmiar emocji.',
'Jakie łzy czekają, żeby popłynąć?',
'Moknięcie|poddanie się emocjom;Deszcz ze słońcem|radość po smutku;Burza z deszczem|gwałtowna, ale oczyszczająca zmiana');
S('Burza i piorun','natura','burz,burza,burze,piorun,pioruna,grzmot,blyskawic,grom',
'Burza wróżyła kłótnię lub gwałtowną zmianę, piorun nagłą wiadomość, czasem łaskę losu.',
'Burza to napięcie, które musi się rozładować. Piorun to olśnienie lub szok.',
'Burza oglądana z bezpiecznego miejsca to oczyszczenie atmosfery.',
'Burza nad głową to konflikt lub kryzys, który narasta.',
'Jakie napięcie musi się wreszcie rozładować?',
'Piorun uderza w dom|nagła zmiana w życiu rodzinnym;Piorun uderza w ciebie|olśnienie lub szok');
S('Śnieg','natura','snieg,sniegu,sniezn,snieżk,zamiec,zaspa,zasp,balwan',
'Śnieg zapowiadał w tradycji zysk i pomyślność, szczególnie biały i świeży. Topniejący śnieg koniec trudności.',
'Śnieg to cisza, czystość, ale też chłód uczuć i zamrożenie spraw.',
'Świeży, biały śnieg to nowy, czysty początek.',
'Zamieć lub zasypanie śniegiem to emocjonalny chłód i izolacja.',
'Co w tobie zamarzło?',
'Lepienie bałwana|radość dziecka w tobie;Topniejący śnieg|odwilż w relacji');
S('Lód','natura','lod,lodu,lodem,lodow,lodowat,lodowiec,szron,zamarz',
'Lód zapowiadał przeszkody i ostrożność; chodzenie po lodzie ryzyko.',
'Lód to zamrożone emocje, chłód i ryzyko.',
'Jazda na łyżwach to umiejętne poruszanie się w trudnej sytuacji.',
'Pękający lód pod stopami to niepewny grunt.',
'Gdzie chodzisz po cienkim lodzie?',
'');
S('Słońce','natura','slonc,slonce,sloneczn,swit,wschod slonca,zachod slonca',
'Słońce to szczęście, zdrowie i powodzenie. Wschód słońca zapowiadał dobre wieści, zachód koniec sprawy.',
'Słońce to świadomość, energia, radość i jasność umysłu.',
'Jasne słońce to optymizm i powodzenie.',
'Zaćmienie lub zachodzące słońce to koniec etapu lub spadek energii.',
'Co cię rozświetla?',
'Wschód słońca|nowy początek;Zachód słońca|zamknięcie;Zaćmienie|chwilowe zaciemnienie spraw');
S('Księżyc','natura','ksiezyc,ksiezyca,ksiezycem,pelnia,pelni,ksiezycow',
'Księżyc wróżył miłość i tajemnicę. Pełnia zapowiadała spełnienie, sierp nowy początek.',
'Księżyc to intuicja, emocje, cykle i kobieca strona natury.',
'Jasna pełnia to spełnienie i intuicja w rozkwicie.',
'Krwawy lub zasłonięty księżyc to niepokój i ukryte uczucia.',
'Czy słuchasz swojej intuicji?',
'');
S('Gwiazdy','natura','gwiazd,gwiazda,gwiazdy,gwiazdk,spadajaca gwiazda,niebo,niebie,nieba',
'Gwiazdy wróżą szczęście i spełnienie życzeń, spadająca gwiazda nagły dar.',
'Gwiazdy to nadzieja, marzenia i poczucie przeznaczenia.',
'Rozgwieżdżone niebo to nadzieja i inspiracja.',
'Zachmurzone niebo to brak kierunku.',
'Jakie masz życzenie?',
'');
S('Tęcza','natura','tecz,tecza,tecze,teczy',
'Tęcza to w każdej tradycji znak przymierza i szczęścia po trudnym czasie.',
'Tęcza to nadzieja, pojednanie i piękno po burzy.',
'Tęcza zapowiada pomyślność i pogodzenie się.',
'Znikająca tęcza to ulotna nadzieja.',
'Co dobrego przyszło do ciebie po burzy?',
'');
S('Wiatr','natura','wiatr,wiatru,wichur,wichr,huragan,tornad,traba powietrz,wieje,wialo',
'Wiatr zapowiadał zmiany i plotki; wichura kłopot, łagodny wietrzyk dobrą wiadomość.',
'Wiatr to zmiana, myśli i siły, których nie widać.',
'Łagodny wiatr to orzeźwienie i nowe pomysły.',
'Huragan to chaos i poczucie bezsilności.',
'Jakie zmiany niesie ci wiatr?',
'');
S('Trzęsienie ziemi','natura','trzesieni,trzesie sie ziemia,wstrzas,zawali,zawalil,runal',
'Trzęsienie ziemi wróżyło wielkie zmiany i zachwianie dotychczasowego porządku.',
'To sen o rozpadzie fundamentów: pewności, związku, pracy.',
'Przetrwanie trzęsienia to odporność i gotowość na nowe.',
'Zawalony świat to poczucie, że wszystko się sypie.',
'Na jakich fundamentach stoisz?',
'');
S('Drzewo','natura','drzew,drzewo,drzewa,dab,debu,brzoz,wierzb,sosn,swierk,lipa,lipy,choink,galaz,galezi,korzen',
'Zielone drzewo wróży zdrowie i długie życie, owocujące zyski, ścięte stratę.',
'Drzewo to rozwój, rodzina (drzewo genealogiczne), korzenie i życie wewnętrzne.',
'Wysokie, zielone drzewo to siła i rozwój.',
'Uschnięte lub ścięte drzewo to wyczerpanie lub utrata oparcia.',
'Gdzie są twoje korzenie?',
'Wspinanie na drzewo|ambicja;Korzenie|rodzina i przeszłość;Choinka|rodzinne święto, nadzieja');
S('Las','natura','las,lasu,lesie,lasy,puszcz,bor,gaj,zagajnik',
'Las to w tradycji miejsce tajemnicy; zgubienie się w lesie oznaczało kłopot, przejście przez las wyjście z opresji.',
'Las to nieświadomość, dzikie emocje i wyprawa w głąb siebie.',
'Słoneczny las to odpoczynek i bliskość natury.',
'Ciemny las to zagubienie i lęk przed nieznanym.',
'Czego szukasz w głębi lasu?',
'');
S('Kwiaty','natura','kwiat,kwiaty,kwiatow,kwiatk,bukiet,roz,roza,roze,tulipan,lilia,stokrot,fiolk,mak,maki,slonecznik',
'Kwiaty wróżą radość, uczucie i dobre wieści; zwiędłe kwiaty rozczarowanie.',
'Kwiaty to piękno, rozkwit, uczucia i ulotność.',
'Bukiet kwiatów to miłość i docenienie.',
'Zwiędłe kwiaty to przemijające uczucia.',
'Co w tobie rozkwita?',
'Czerwona róża|miłość i namiętność;Biała róża|czyste uczucie;Lilia|niewinność, czasem smutek;Mak|sen, zapomnienie;Słonecznik|radość, wierność');
S('Góry','natura','gor,gora,gory,gorach,szczyt,szczytu,wierzcholek,skal,skala,urwisk',
'Góra wróży trudności, ale wejście na szczyt sukces i zaszczyty.',
'Góra to cel, wyzwanie i perspektywa z wysoka.',
'Zdobyty szczyt to spełnienie ambicji.',
'Upadek z góry lub nieprzebyta góra to przeszkoda, która przerasta.',
'Na jaką górę się wspinasz?',
'');
S('Trawa i łąka','natura','traw,trawa,trawie,lak,laka,lace,pole,pola,polu,zboz,zboze',
'Zielona trawa to dostatek i zdrowie, łąka spokój, a dojrzałe zboże urodzaj.',
'Łąka to odpoczynek, prostota i przestrzeń dla siebie.',
'Kwitnąca łąka to szczęście i lekkość.',
'Wyschnięta trawa to zmęczenie.',
'Gdzie odpoczywasz?',
'');
S('Owoce','natura','owoc,owoce,owocow,jablk,jablko,gruszk,grusz,sliwk,wisni,czeresni,truskaw,malin,winogron,cytryn,pomarancz,banan,arbuz',
'Owoce wróżą korzyść i owocne przedsięwzięcia. Dojrzałe szczęście, zgniłe stratę, kwaśne przykrość.',
'Owoce to plony naszej pracy, przyjemność i zmysłowość.',
'Słodkie, dojrzałe owoce to nagroda za trud.',
'Zgniłe owoce to zmarnowana szansa.',
'Jakie owoce przynosi twoja praca?',
'Jabłko|pokusa, wiedza, zdrowie;Truskawki|miłość i przyjemność;Wiśnie i czereśnie|radość, flirt;Cytryna|zazdrość, kwas w relacji;Winogrona|obfitość, świętowanie');
S('Grzyby','natura','grzyb,grzyby,grzybow,grzybk,borowik,muchomor,kurk',
'Zbieranie grzybów wróży zysk i znalezisko, muchomor fałszywego przyjaciela.',
'Grzyby to rzeczy, które rosną w ukryciu i nagle się pojawiają.',
'Pełen kosz grzybów to obfitość i szczęście.',
'Trujące grzyby to coś pozornie dobrego, co może zaszkodzić.',
'Co dojrzewa w tobie po cichu?',
'');
S('Kamień','natura','kamien,kamieni,kamienia,glaz,glazy,skal,zwir',
'Kamień zapowiadał przeszkodę lub ciężar, a kamień szlachetny cenny dar.',
'Kamień to trwałość, ciężar i to, czego nie da się łatwo zmienić.',
'Ładny kamień to coś cennego, co wpadło ci w ręce.',
'Kamień w bucie lub na sercu to ciężar.',
'Jaki kamień nosisz?',
'');
S('Błoto','natura','blot,bloto,blocie,bagno,bagna,brud,brudn,mul',
'Błoto wróżyło kłopoty i obmowę, ale wyjście z błota wyjście z opresji.',
'Błoto to grzęźnięcie w sprawach, poczucie, że coś nas oblepia.',
'Wyjście z błota to oczyszczenie.',
'Grzęźnięcie w bagnie to stagnacja.',
'W czym utknęła twoja sprawa?',
'');
S('Piasek i pustynia','natura','piasek,piasku,piaskiem,pustyn,wydm',
'Piasek wróżył niepewność, pustynia samotność.',
'Piasek to upływ czasu (klepsydra) i niestabilny grunt; pustynia wewnętrzna pustka lub próba.',
'Ciepły piasek na plaży to odpoczynek.',
'Pustynia bez końca to osamotnienie.',
'Czego ci brakuje do życia jak wody na pustyni?',
'');

// Woda. Treści autorskie serwisu.
S('Woda','woda','woda,wody,wode,wodzie,woda,wodny,wodna',
'Czysta woda w polskim senniku to zdrowie, spokój i pomyślność, mętna kłopot i choroba. Woda rozlana zapowiadała łzy.',
'Woda to emocje i nieświadomość. Jej stan mówi o stanie naszych uczuć: spokojna, wzburzona, mętna, przejrzysta.',
'Czysta, spokojna woda to harmonia uczuć i dobre zdrowie.',
'Mętna lub wzburzona woda mówi o niepokoju i chaosie emocji.',
'Jaka woda płynie teraz w tobie?',
'Picie wody|zaspokojenie potrzeby, odnowa;Woda w domu|emocje zalewające życie rodzinne;Wodospad|uwolnienie uczuć;Chodzenie po wodzie|wiara w siebie');
S('Morze i ocean','woda','morz,morze,morzu,ocean,oceanu,fal,fale,falach,plaz,plaza',
'Spokojne morze wróży pomyślną podróż i spokój, wzburzone przeciwności.',
'Morze to bezmiar uczuć, nieświadomość i wolność.',
'Spokojne morze to wewnętrzny spokój i otwartość.',
'Wielka fala lub sztorm to emocje, które grożą zalaniem.',
'Co się kryje w twojej głębi?',
'Wielka fala, tsunami|przytłaczająca zmiana lub emocja;Plaża|odpoczynek, granica świadomości');
S('Rzeka','woda','rzek,rzeka,rzece,strumien,strumyk,potok',
'Rzeka czysta wróży powodzenie, przeprawa przez rzekę pokonanie trudności.',
'Rzeka to bieg życia i czasu, przejście z jednego brzegu na drugi.',
'Płynięcie z prądem to zaufanie życiu.',
'Wezbrana rzeka to zmiany, które porywają.',
'Płyniesz z nurtem czy pod prąd?',
'Przeprawa przez rzekę|zmiana etapu;Most nad rzeką|pomoc w przejściu');
S('Jezioro i staw','woda','jezior,jezioro,staw,stawu,stawie,sadzawk',
'Jezioro wróżyło spokój i dostatek, jeśli było czyste.',
'Jezioro to spokojne, głębokie uczucia i refleksja.',
'Czyste jezioro to spokój ducha.',
'Ciemne jezioro to ukryte emocje.',
'Jak często zaglądasz w głąb siebie?',
'');
S('Powódź','woda','powodz,powodzi,zalew,zalal,zalalo,zalany,potop',
'Powódź wróżyła kłopoty i straty, ale ludowa tradycja widziała w niej też obfitość.',
'Powódź to emocje, które przelewają się przez brzegi i nie da się ich już kontrolować.',
'Opadająca woda to koniec trudnego okresu.',
'Zalany dom to przytłoczenie uczuciami lub obowiązkami.',
'Co przelewa się przez brzegi?',
'');
S('Tonięcie','woda','ton,tone,tonie,tonal,tonela,topil,topi,utonal,utonela,utopil,toniecie,podtop',
'Tonięcie wróżyło kłopot, ratunek zaś wyjście z niego. Uratowanie kogoś tonącego to dobry uczynek, który wróci.',
'Tonięcie to przytłoczenie emocjami, pracą lub sytuacją, w której brak powietrza.',
'Uratowanie się z wody to siła, by wyjść z trudności.',
'Tonięcie bez ratunku mówi o wyczerpaniu i potrzebie pomocy.',
'Co cię przytłacza i kogo możesz poprosić o pomoc?',
'Ratujesz kogoś|troska o bliskich;Ktoś tonie|lęk o drugą osobę');
S('Pływanie','woda','plyw,plywa,plywal,plywala,plywanie,basen,basenu,nurkow,nurkowa',
'Pływanie w czystej wodzie wróży pomyślność i zdrowie.',
'Pływanie to umiejętność radzenia sobie z emocjami. Nurkowanie to zgłębianie siebie.',
'Swobodne pływanie to emocjonalna równowaga.',
'Pływanie z trudem to wysiłek, by utrzymać się na powierzchni.',
'Jak radzisz sobie z falami uczuć?',
'Basen|emocje w bezpiecznym, kontrolowanym miejscu;Nurkowanie|zaglądanie w głąb siebie');
S('Kąpiel','woda','kapiel,kapal,kapala,kapie sie,kapalem,kapalam,myje sie,mycie',
'Kąpiel w czystej wodzie wróży zdrowie, w brudnej chorobę lub plotki.',
'Kąpiel to oczyszczenie, odprężenie i zmycie starego.',
'Kąpiel w ciepłej wodzie to ulga i odnowa.',
'Kąpiel w brudnej wodzie to poczucie, że nie można się oczyścić.',
'Co chcesz z siebie zmyć?',
'');
S('Most','woda','most,mostu,moscie,mostem,kladk',
'Most zapowiadał przejście przez trudność i pojednanie.',
'Most to połączenie dwóch światów, zmiana i porozumienie.',
'Przejście przez most to udane przejście do nowego.',
'Zawalony most to zerwana relacja lub niemożliwy powrót.',
'Kogo lub co chcesz połączyć?',
'');
S('Statek i łódź','woda','statek,statku,statki,lodz,lodka,lodki,lodce,jacht,kajak,prom,okret,zaglowk',
'Statek zapowiadał podróż i nowe sprawy, rozbity statek nieudane przedsięwzięcie.',
'Statek to droga przez emocje i życie, łódź samodzielność w burzliwych czasach.',
'Spokojny rejs to dobra passa.',
'Tonący statek to zagrożony plan.',
'Kto steruje twoją łodzią?',
'');

// Jedzenie i picie. Treści autorskie serwisu.
S('Jedzenie','jedzenie','jedz,jadl,jadla,jedzeni,jem,uczta,uczt,obiad,obiadu,kolacj,sniadani,posil',
'Obfite jedzenie wróży dostatek, jedzenie w samotności troski, a wspólna uczta zgodę i świętowanie.',
'Jedzenie to zaspokajanie potrzeb, nie tylko fizycznych: miłości, uwagi, wiedzy.',
'Smaczny posiłek z bliskimi to poczucie wspólnoty i sytości.',
'Głód lub zepsute jedzenie to niedosyt w życiu emocjonalnym.',
'Czego naprawdę łakniesz?',
'Głód|niezaspokojona potrzeba;Przejedzenie|nadmiar wrażeń lub obowiązków;Uczta|świętowanie sukcesu');
S('Chleb','jedzenie','chleb,chleba,chlebem,bochen,bochenk,bulk,bulka,bulki,piecz chleb,pieczywo',
'Chleb to w polskiej tradycji świętość i dostatek. Świeży chleb wróży pomyślność, czerstwy biedę.',
'Chleb to podstawowe potrzeby, praca i dzielenie się z innymi.',
'Świeży chleb to bezpieczeństwo i dostatek.',
'Spleśniały chleb to obawa o byt.',
'Czym dzielisz się z innymi?',
'');
S('Mięso','jedzenie','mies,mieso,miesa,miesem,kielbas,szynk,kotlet,schab,wedlin',
'Surowe mięso wróżyło chorobę lub kłopot, gotowane dostatek.',
'Mięso to siła, instynkt i materialne potrzeby.',
'Smaczne mięso na stole to dostatek i energia.',
'Surowe, krwiste mięso to surowe emocje lub konflikt.',
'Czego potrzebuje twoje ciało?',
'');
S('Jajka','jedzenie','jaj,jajk,jajko,jajka,jajek,jajecz,wydmuszk,pisank',
'Jajka zapowiadają zysk i nowe możliwości; stłuczone jajko zawiedzioną nadzieję.',
'Jajko to potencjał, płodność i coś, co dopiero się wykluje.',
'Całe jajka to obietnica nowych początków.',
'Stłuczone jajka to krucha nadzieja, która się rozbiła.',
'Co czeka na wyklucie?',
'Pisanki|radość, święto, odrodzenie;Zgniłe jajko|zepsuta sprawa');
S('Ciasto i słodycze','jedzenie','ciast,ciasto,tort,tortu,ciastk,cukier,cukierk,czekolad,slodycz,lody,lodow,paczk,paczek,piernik',
'Słodycze wróżą radość i przyjemne chwile, ale też pochlebstwa.',
'Słodycze to przyjemność, nagroda i potrzeba czułości.',
'Tort to świętowanie i spełnienie.',
'Objadanie się słodyczami to szukanie pocieszenia.',
'Czym siebie nagradzasz?',
'Tort urodzinowy|nowy rok życia, docenienie;Czekolada|potrzeba przyjemności;Pieczenie ciasta|troska o bliskich');
S('Alkohol','jedzenie','alkohol,wodk,wodka,piwo,piwa,wino,winem,winko,szampan,pijan,upil,upila,drink',
'Picie wina wróży radość i towarzystwo, pijaństwo wstyd i kłopot.',
'Alkohol to rozluźnienie, ucieczka, świętowanie lub utrata kontroli.',
'Toast z bliskimi to świętowanie.',
'Pijaństwo to ucieczka od problemu.',
'Od czego chcesz odpocząć?',
'');
S('Mleko','jedzenie','mlek,mleko,mleka,mlekiem,smietan,maslo,masla,serek,twarog',
'Mleko wróży zdrowie i dostatek w domu; rozlane mleko drobną stratę.',
'Mleko to troska, macierzyństwo i odżywianie.',
'Picie mleka to opieka i spokój.',
'Kwaśne mleko to rozczarowanie.',
'Kto się o ciebie troszczy?',
'');
S('Kawa i herbata','jedzenie','kaw,kawa,kawy,kawe,kawiar,herbat',
'Kawa zapowiadała rozmowę i plotki, herbata spokojny wieczór.',
'To rytuał, rozmowa i chwila dla siebie.',
'Wspólna kawa to dobra rozmowa.',
'Wylana kawa to zakłócony spokój.',
'Z kim chcesz porozmawiać?',
'');
S('Warzywa','jedzenie','warzyw,ziemniak,kartofl,marchew,marchewk,kapust,cebul,czosn,ogork,pomidor,buraki,burak,fasol,groch',
'Warzywa wróżą zdrowie i owoce pracy. Cebula to łzy, czosnek ochronę przed złem.',
'Warzywa to proste, codzienne potrzeby i wzrost.',
'Zbieranie warzyw to zbieranie plonów pracy.',
'Zgniłe warzywa to zaniedbanie zdrowia.',
'O co dbasz na co dzień?',
'Cebula|łzy, ale i odsłanianie kolejnych warstw;Czosnek|ochrona;Ziemniaki|prosty dostatek');

// Miejsca. Treści autorskie serwisu.
S('Cmentarz','miejsca','cmentarz,cmentarza,cmentarzu,grob,grobu,groby,grobie,nagrob',
'Cmentarz we śnie wróżył, przekornie, długie życie i spokój. Grób bliskiej osoby to wspomnienie i potrzeba modlitwy.',
'Cmentarz to miejsce zakończeń, pamięci i przeszłości, którą zostawiamy.',
'Spokojny spacer po cmentarzu to pogodzenie się z przeszłością.',
'Lęk na cmentarzu to obawa przed przemijaniem.',
'Co chcesz pochować i pożegnać?',
'Własny grób|koniec starego etapu;Świeży grób|niedawna strata;Zapalanie zniczy|pamięć, wdzięczność');
S('Kościół','miejsca','kosciol,kosciola,kosciele,swiatyni,kaplic,katedr,cerkiew,cerkwi',
'Kościół to w tradycji pocieszenie i dobra nowina; wejście do kościoła spokój sumienia.',
'Kościół to sacrum, duchowe poszukiwania, sumienie i wspólnota.',
'Jasny kościół to spokój i nadzieja.',
'Zamknięty kościół to poczucie odrzucenia lub zagubienie duchowe.',
'Gdzie szukasz sensu?',
'');
S('Sklep i zakupy','miejsca','sklep,sklepu,sklepie,zakup,zakupy,kupowa,kupowal,kupowala,targ,targu,bazar,galeri handlow,market',
'Zakupy wróżą wydatki lub drobne przyjemności; pusty sklep niedostatek.',
'Sklep to wybór i wartości: na co nas stać i czego pragniemy.',
'Udane zakupy to spełnione pragnienia.',
'Brak pieniędzy przy kasie to poczucie niedostatku lub braku wartości.',
'Czego teraz szukasz?',
'');
S('Hotel','miejsca','hotel,hotelu,motel,pensjonat,schronisk',
'Hotel zapowiadał podróż i zmianę miejsca.',
'Hotel to tymczasowość, przejściowy etap życia.',
'Luksusowy hotel to odpoczynek i nagroda.',
'Brak pokoju w hotelu to poczucie, że nigdzie nie pasujesz.',
'Gdzie czujesz się jak u siebie?',
'');
S('Więzienie','miejsca','wiezieni,wiezien,cela,celi,krat,kraty,areszt,zamknie',
'Więzienie wróżyło kłopoty, ale wyjście z więzienia uwolnienie od nich.',
'Więzienie to ograniczenie, poczucie winy lub sytuacja bez wyjścia.',
'Uwolnienie z więzienia to odzyskanie wolności.',
'Bycie uwięzionym to poczucie zniewolenia przez obowiązki lub relację.',
'Co cię więzi?',
'');
S('Miasto i ulica','miejsca','miast,miasto,miescie,ulic,ulica,ulice,ulicy,rynek,rynku,plac,placu',
'Ruchliwe miasto zapowiadało zgiełk spraw, puste samotność.',
'Miasto to życie społeczne, ulice to drogi wyboru.',
'Spacer po pięknym mieście to otwartość na ludzi.',
'Puste, obce miasto to wyobcowanie.',
'Jak czujesz się wśród ludzi?',
'');
S('Wieś i ogród','miejsca','wies,wsi,ogrod,ogrodu,ogrodzie,dzialk,sad,sadu,gospodarstw,stodol',
'Wieś i ogród wróżą spokój i dostatek, zadbany ogród szczęście w rodzinie.',
'Ogród to życie wewnętrzne, które uprawiamy.',
'Kwitnący ogród to rozwój i szczęście.',
'Zarośnięty ogród to zaniedbane sprawy.',
'Co w sobie uprawiasz?',
'');
S('Labirynt i korytarz','miejsca','korytarz,korytarza,tunel,tunelu',
'Długi korytarz wróżył oczekiwanie, tunel przejście przez trudny czas.',
'Korytarz i tunel to przejście, okres przejściowy, czekanie na nowe.',
'Światło na końcu tunelu to nadzieja.',
'Ciemny tunel bez końca to lęk i niepewność.',
'Dokąd prowadzi twój korytarz?',
'');
S('Praca i biuro','miejsca','prac,praca,pracy,prace,biur,biuro,firm,firmie,zwolni,zwolnil,zwolnion,wyrzucili z pracy',
'Sen o pracy zapowiadał zmiany w sprawach zawodowych, zwolnienie często coś przeciwnego.',
'Sny o pracy wyrażają ambicje, stres i poczucie wartości zawodowej.',
'Sukces w pracy to rosnąca pewność siebie.',
'Zwolnienie we śnie to lęk przed oceną i utratą bezpieczeństwa.',
'Czy twoja praca wyraża to, kim jesteś?',
'Nowa praca|nowe możliwości;Zwolnienie|obawa, a nie przepowiednia;Spóźnienie do pracy|przeciążenie');
S('Dom rodzinny','miejsca','dom rodzinn,dom dziecinst,stary dom,rodzinny dom,dom babci',
'Powrót do domu rodzinnego wróżył wieści od rodziny lub potrzebę odwiedzin.',
'To sen o korzeniach, bezpieczeństwie dzieciństwa i tożsamości.',
'Ciepły dom rodzinny to poczucie zakorzenienia.',
'Zniszczony dom dzieciństwa to rany z przeszłości.',
'Czego z tamtego domu ci brakuje?',
'');

// Podróże i pojazdy. Treści autorskie serwisu.
S('Samochód','podroze','samochod,auto,auta,autem,aucie,jechal,jechala,kierown,prowadzi auto,prowadzilem,prowadzilam',
'Samochód w nowszych sennikach to droga życiowa i tempo spraw. Prowadzenie auta oznacza samodzielność.',
'Samochód to kontrola nad kierunkiem życia. Ważne, kto prowadzi i czy hamulce działają.',
'Pewna jazda to kontrola i postęp.',
'Brak hamulców lub prowadzenie z tylnego siedzenia to utrata kontroli.',
'Kto prowadzi twoje życie?',
'Brak hamulców|pęd, którego nie da się zatrzymać;Kradzież auta|utrata niezależności;Nowe auto|nowy etap;Jazda jako pasażer|oddanie decyzji innym');
S('Wypadek','podroze','wypadek,wypadki,wypadku,zderzen,kraks,stluczk,rozbil,rozbila',
'Wypadek wróżył przeszkodę w planach i ostrzegał przed pośpiechem.',
'Wypadek to zderzenie interesów lub obawa przed nagłą zmianą.',
'Wyjście z wypadku bez szwanku to szczęście i ochrona.',
'Wypadek bliskiej osoby to lęk o nią.',
'Gdzie pędzisz zbyt szybko?',
'');
S('Pociąg','podroze','pociag,pociagu,pociagiem,dworzec,dworca,peron,peronie,tory,torach,metro',
'Pociąg zapowiadał podróż lub zmianę; ucieczka pociągu straconą okazję.',
'Pociąg to droga wyznaczona przez innych, kolej życia i rytm.',
'Wygodna podróż pociągiem to płynny bieg spraw.',
'Spóźnienie na pociąg to lęk przed utratą okazji.',
'Czy jedziesz swoim pociągiem?',
'');
S('Samolot','podroze','samolot,samolotu,samolotem,lotnisk,lot samolot,katastrof lotnicz,odlot',
'Samolot zapowiadał podróż, awans lub szybkie zmiany.',
'Samolot to ambicje, dystans i przejście na wyższy poziom.',
'Spokojny lot to sukces i wzlot.',
'Katastrofa samolotu to lęk przed porażką ambitnych planów.',
'Jak wysoko chcesz polecieć?',
'');
S('Autobus','podroze','autobus,autobusu,autobusem,tramwaj,przystanek,przystank',
'Autobus wróżył wspólne sprawy i towarzystwo w drodze.',
'Autobus to podążanie z innymi, wspólny cel.',
'Wygodna jazda to dobra współpraca.',
'Odjeżdżający autobus to stracona okazja.',
'Z kim jedziesz w drogę?',
'');
S('Rower','podroze','rower,roweru,rowerem,rowerz',
'Rower wróżył niezależność i wysiłek, który się opłaci.',
'Rower to równowaga i wysiłek we własnym tempie.',
'Lekka jazda to harmonia.',
'Upadek z roweru to utrata równowagi.',
'Czy utrzymujesz równowagę?',
'');
S('Droga','podroze','drog,droga,drodze,droge,sciezk,szos,autostrad,skrzyzowan,rozdroz',
'Prosta droga wróżyła powodzenie, kręta trudności, a rozdroże decyzję.',
'Droga to ścieżka życiowa i wybory, jakich dokonujemy.',
'Jasna, prosta droga to pewność kierunku.',
'Ślepa uliczka to poczucie utknięcia.',
'Którędy chcesz iść dalej?',
'Rozdroże|ważny wybór;Kręta droga|złożona sytuacja;Droga pod górę|wysiłek, który prowadzi do celu');
S('Podróż','podroze','podroz,podrozy,podroze,podrozow,wyjazd,wyjechal,wycieczk,wakacj,urlop,urlopie',
'Podróż zapowiada zmianę, nowe znajomości i powodzenie.',
'Podróż to zmiana, rozwój i poszukiwanie.',
'Przyjemna podróż to otwartość na nowe.',
'Zgubiony bagaż lub opóźnienie to obawa przed zmianą.',
'Dokąd tęsknisz?',
'');
S('Walizka i bagaż','podroze','walizk,bagaz,bagazu,plecak,torba,torby,torbe,torebk',
'Walizka wróżyła podróż, zgubiona walizka zamęt.',
'Bagaż to emocjonalny ciężar, który nosimy, i tożsamość.',
'Spakowana walizka to gotowość do zmian.',
'Zbyt ciężki bagaż to przeszłość, która ciąży.',
'Co możesz już zostawić?',
'');

// Wydarzenia i uczucia. Treści autorskie serwisu.
S('Ślub','wydarzenia','slub,slubu,slubie,slubn,wesel,wesele,weselu,pan mlod,panna mlod,ozenil,wyszla za maz,oswiadczyn,zareczyn',
'Ślub w polskim senniku ma przewrotną naturę: cudzy ślub wróżył radość i dobre wieści, własny, zwłaszcza w bieli, bywał odczytywany jako zapowiedź ważnej zmiany, a według starszych wierzeń nawet smutku.',
'Ślub to symbol połączenia: dwóch osób, ale też dwóch stron osobowości lub decyzji, którą chcemy na stałe przypieczętować.',
'Radosny ślub to gotowość na zobowiązanie i harmonia.',
'Ślub z niewłaściwą osobą lub ucieczka sprzed ołtarza to wątpliwości przed ważną decyzją.',
'Z czym chcesz związać się na dłużej?',
'Suknia ślubna|nowa rola, oczekiwania wobec siebie;Ślub z byłym|tęsknota za dawną wersją siebie;Ślub z nieznajomym|połączenie z nową częścią siebie;Zaręczyny|obietnica, początek zobowiązania;Wesele|świętowanie, ludowo także plotki');
S('Pogrzeb','wydarzenia','pogrzeb,pogrzebu,pogrzebie,trumn,trumna,trumnie,kondukt,zalob,stypa,stypy',
'Pogrzeb we śnie, wbrew pozorom, wróżył w tradycji długie życie, zakończenie zmartwień, a czasem ślub w rodzinie.',
'Pogrzeb to pożegnanie, koniec etapu i przestrzeń na żałobę po czymś, co się skończyło.',
'Spokojny pogrzeb to zamknięcie trudnego rozdziału.',
'Własny pogrzeb lub pochówek żywcem to lęk przed zapomnieniem lub zduszeniem.',
'Co musisz pożegnać?',
'Pusta trumna|lęk bez podstaw;Pogrzeb nieznajomego|koniec starego nawyku;Pogrzeb bliskiej osoby|zmiana w relacji, nie przepowiednia');
S('Śmierć','wydarzenia','smierc,smierci,umarl,umarla,umiera,umieral,zginal,zginela,zabil,zabila,zabojstw,morderstw,morderc,zabity',
'Śmierć we śnie według ludowego sennika to zapowiedź zmiany i długiego życia osoby, która umiera we śnie.',
'Śmierć to symbol końca i przemiany. Prawie nigdy nie dotyczy dosłownie śmierci, tylko zamknięcia jakiegoś rozdziału.',
'Spokojna śmierć we śnie to odnowa i zakończenie trudnego etapu.',
'Gwałtowna śmierć lub morderstwo to silny konflikt, złość lub lęk przed nagłą zmianą.',
'Co w twoim życiu dobiega końca?',
'Śmierć bliskiej osoby|zmiana w waszej relacji lub lęk o nią;Morderstwo|gwałtowne odcięcie się od czegoś;Ktoś cię zabija|czujesz się stłamszony');
S('Zdrada','wydarzenia','zdrad,zdradz,zdradzil,zdradzila,romans,kochank,niewiern',
'Sen o zdradzie, według ludowej przekory, wróżył zgodę i wierność w związku.',
'Zdrada we śnie zwykle wyraża lęk przed odrzuceniem, niepewność lub poczucie, że partner poświęca uwagę czemuś innemu (np. pracy).',
'Gdy po śnie czujesz spokój, to zwykle tylko echo dawnych obaw.',
'Silny ból i zazdrość to potrzeba rozmowy o bliskości.',
'Czego potrzebujesz, żeby czuć się bezpiecznie w związku?',
'Ty zdradzasz|poczucie winy lub tęsknota za nową energią;Partner zdradza|lęk przed utratą;Zdrada przyjaciela|zawód');
S('Kłótnia','wydarzenia','klotni,klotnia,klocil,klocila,klocimy,awantur,krzycz,krzyk,krzyczal,sprzecz',
'Kłótnia we śnie wróżyła, przewrotnie, pojednanie na jawie.',
'Kłótnia to niewypowiedziane pretensje lub wewnętrzny konflikt.',
'Rozwiązana kłótnia to dojrzałe porozumienie.',
'Wściekłość i krzyk to tłumiona złość.',
'Co chcesz komuś powiedzieć wprost?',
'');
S('Bójka','wydarzenia','bojk,bojka,bil,bila,bije,bicie,uderzyl,uderzyla,walk,walka,walczyl,walczyla,szarpan',
'Bójka wróżyła sprzeczkę, a wygrana walka zwycięstwo w sprawie.',
'Walka to obrona granic lub konflikt wartości.',
'Wygrana walka to siła i pewność.',
'Bycie bitym to poczucie bezbronności.',
'O co naprawdę walczysz?',
'');
S('Płacz','wydarzenia','placz,placze,plakal,plakala,lzy,lzami,szloch',
'Płacz we śnie wróżył radość na jawie: łzy przynoszą pocieszenie.',
'Płacz to uwolnienie emocji, które na jawie są tłumione.',
'Płacz z ulgą to oczyszczenie i spokój.',
'Rozpaczliwy płacz to smutek, który potrzebuje uwagi.',
'Za czym tęsknisz?',
'');
S('Śmiech i radość','wydarzenia','smiech,smial,smiala,smieje,smieja,rados,radosn,szczesliw',
'Śmiech we śnie wróżył, przekornie, drobne łzy lub przesadę, a radość szczęście.',
'Śmiech to ulga, lekkość, ale też maskowanie napięcia.',
'Szczery śmiech to lekkość i radość.',
'Wyśmiewanie to obawa przed oceną.',
'Kiedy ostatnio śmiech doprowadził cię do łez?',
'');
S('Taniec','wydarzenia','taniec,tanca,tancz,tanczy,tanczyl,tanczyla,tanczylismy,bal,balu,dyskotek,dyskotec',
'Taniec wróżył radość i powodzenie w miłości.',
'Taniec to harmonia, ekspresja i współgranie z innymi.',
'Lekki taniec to harmonia i radość życia.',
'Potykanie się w tańcu to brak zgrania z kimś.',
'Z kim chcesz tańczyć w rytm życia?',
'');
S('Wojna','wydarzenia','wojn,wojna,wojny,wojsk,zolnierz,zolnierz,bomb,bomba,wybuch,eksploz,czolg',
'Wojna wróżyła kłopoty i niepokój, zakończona wojna pokój.',
'Wojna to wewnętrzny konflikt lub lęk wywołany wiadomościami ze świata.',
'Koniec wojny to wewnętrzny pokój.',
'Ucieczka przed wojną to poczucie zagrożenia i bezsilności.',
'Jaki konflikt toczysz w sobie?',
'Wybuch|nagłe uwolnienie emocji;Żołnierz|dyscyplina, obrona;Bombardowanie|przytłoczenie');
S('Rozwód i rozstanie','wydarzenia','rozwod,rozwiod,rozstan,rozstal,rozstala,zerwal,zerwala,zerwanie,odszedl,odeszla,porzuc',
'Rozstanie we śnie wróżyło według tradycji pogodzenie, a czasem nieoczekiwaną wiadomość.',
'Rozstanie to lęk przed utratą lub potrzeba odcięcia się od czegoś.',
'Spokojne rozstanie to gotowość do zamknięcia rozdziału.',
'Bolesne rozstanie to lęk przed odrzuceniem.',
'Od czego potrzebujesz się uwolnić?',
'');
S('Urodziny i święta','wydarzenia','urodzin,imienin,swiet,swieta,wigili,wielkanoc,boze narodzen,sylwest,impreza,impre,przyjeci',
'Święta i przyjęcia wróżą radość i spotkania, ale przy przesadzie także wydatki.',
'Świętowanie to wspólnota, docenienie i potrzeba celebracji.',
'Radosne święta to rodzinna harmonia.',
'Nieudane przyjęcie to rozczarowanie oczekiwaniami.',
'Co w twoim życiu zasługuje na celebrację?',
'Wigilia|rodzina, pojednanie;Własne urodziny|nowy etap;Nikt nie przyszedł|lęk przed samotnością');
S('Przeprowadzka','wydarzenia','przeprowadz,przeprowadzk,przeprowadzil,przeprowadzil,wyprowadz,nowe mieszkanie',
'Przeprowadzka wróżyła zmianę losu.',
'Przeprowadzka to zmiana życia, tożsamości lub etapu.',
'Radosna przeprowadzka to gotowość na nowe.',
'Chaotyczna przeprowadzka to lęk przed zmianą.',
'Co chcesz zabrać ze sobą w nowe?',
'');
S('Zgubienie rzeczy','wydarzenia','zgubil,zgubila,zgubion,zgub,stracil,stracila,szukam,szukal,szukala,nie moge znalezc',
'Zgubienie rzeczy wróżyło drobną stratę, znalezienie odzyskanie.',
'Zgubienie to lęk przed stratą lub poczucie, że coś w nas się zgubiło.',
'Odnalezienie rzeczy to odzyskanie spokoju.',
'Gorączkowe szukanie to niepokój.',
'Czego naprawdę szukasz?',
'Zgubiony portfel|tożsamość, bezpieczeństwo;Zgubione dziecko|troska;Zgubiona obrączka|wątpliwości co do związku');

// Pieniądze i praca. Treści autorskie serwisu.
S('Pieniądze','pieniadze','pieniadz,pieniadze,pieniedzy,pieniedz,kasa,kasy,kase,banknot,gotowk,forsa,forsy,zlotych,euro,dolar',
'Ludowy sennik mówi przewrotnie: znalezione pieniądze to wydatki, papierowe pieniądze zysk, a monety drobne kłopoty. Dawanie pieniędzy wróży hojność losu.',
'Pieniądze to poczucie wartości, bezpieczeństwo i energia, którą wymieniamy ze światem.',
'Pieniądze w dłoni z radością to rosnąca pewność siebie i powodzenie.',
'Brak pieniędzy lub ich utrata to obawa o bezpieczeństwo lub poczucie, że brakuje ci poczucia własnej wartości.',
'Na ile cenisz siebie we własnych oczach?',
'Znalezienie pieniędzy|niespodziewana szansa;Zgubienie pieniędzy|lęk przed stratą;Liczenie pieniędzy|kontrola, ostrożność;Pożyczanie|zależność lub zaufanie');
S('Monety','pieniadze','monet,moneta,monety,grosz,groszy,bilon',
'Monety wróżyły drobne zmartwienia i plotki, złote monety zysk.',
'Monety to drobne sprawy, które się sumują, i wartość czasem niedoceniana.',
'Błyszczące monety to drobne radości.',
'Rozsypane monety to rozproszenie i drobne straty.',
'Co drobnego składa się na coś dużego?',
'');
S('Złoto','pieniadze','zlot,zloto,zlota,zlote,zlotem,zlotych sztab,sztab',
'Złoto wróżyło bogactwo, ale też zazdrość. Znalezienie złota zysk, zgubienie stratę.',
'Złoto to najwyższa wartość, sukces i coś, co w sobie cenimy.',
'Złoto w rękach to uznanie i sukces.',
'Fałszywe złoto to rozczarowanie.',
'Co jest twoim złotem?',
'');
S('Portfel','pieniadze','portfel,portfela,portmonetk,sakiewk',
'Pełny portfel wróżył dostatek, pusty lub zgubiony kłopot.',
'Portfel to tożsamość, bezpieczeństwo i zasoby.',
'Pełen portfel to poczucie bezpieczeństwa.',
'Kradzież portfela to naruszenie tożsamości.',
'Co cię zabezpiecza?',
'');
S('Wygrana i loteria','pieniadze','wygr,wygral,wygrala,wygrana,wygrane,lotto,totolot,loteri,los na loterii,kumulacj,zdrapk,kasyno',
'Wygrana we śnie wróżyła ostrożność, bo łatwy zysk na jawie bywa złudny, ale też wiarę w szczęście.',
'Wygrana to marzenie o zmianie losu bez wysiłku lub potrzeba uznania.',
'Radość z wygranej to optymizm i otwartość na szczęście.',
'Przegrana to lęk przed ryzykiem.',
'Na co stawiasz, gdy nie ma w tobie strachu?',
'');
S('Bank i dług','pieniadze','bank,banku,bankiem,kredyt,dlug,dlugu,dlugi,pozycz,pozyczk,rachunk,rachunek,komornik',
'Bank zapowiadał troskę o finanse, dług ostrożność w wydatkach.',
'Dług to zobowiązania, także emocjonalne, i poczucie winy.',
'Spłacony dług to ulga.',
'Rosnący dług to przytłaczające zobowiązania.',
'Komu coś zawdzięczasz, a kto zawdzięcza coś tobie?',
'');

// Sacrum i tajemnica. Treści autorskie serwisu.
S('Anioł','sacrum','aniol,aniola,anioly,aniolem,aniolek,aniolk,skrzydl',
'Anioł we śnie to w tradycji opieka i dobra nowina, często od kogoś bliskiego, kto odszedł.',
'Anioł to wewnętrzny przewodnik, poczucie ochrony i nadziei.',
'Anioł obok ciebie to ochrona i spokój.',
'Anioł zasmucony to wyrzut sumienia.',
'Kto czuwa nad tobą?',
'');
S('Diabeł','sacrum','diabel,diabla,diably,diablem,szatan,demon,demona,demony,bies,czart',
'Diabeł we śnie ostrzegał przed pokusą i nieuczciwym człowiekiem; przegnany diabeł wróżył zwycięstwo nad złem.',
'Diabeł to cień: pokusa, wstyd, ukryte pragnienia lub wewnętrzny krytyk.',
'Pokonanie diabła to siła charakteru.',
'Rozmowa z diabłem to wewnętrzna walka z pokusą.',
'Jakiej pokusie ulegasz?',
'');
S('Bóg i modlitwa','sacrum','bog,boga,bogu,bogiem,jezus,chrystus,maryj,matka boska,modl,modlitw,modlil,modlila,rozaniec',
'Modlitwa we śnie to pocieszenie i spełnienie prośby, widzenie świętej postaci łaska i ochrona.',
'Sen o sacrum to potrzeba sensu, przebaczenia i duchowego oparcia.',
'Spokojna modlitwa to ukojenie.',
'Modlitwa w rozpaczy to bezradność.',
'O co się modlisz w sercu?',
'');
S('Krzyż','sacrum','krzyz,krzyza,krzyzyk,krucyfiks',
'Krzyż wróżył próbę, ale też opiekę; noszenie krzyża ciężar.',
'Krzyż to cierpienie, wiara i skrzyżowanie dróg.',
'Krzyż w świetle to wiara i nadzieja.',
'Ciężki krzyż to brzemię.',
'Jaki krzyż dźwigasz?',
'');
S('Duch','sacrum','duch,ducha,duchy,zjaw,zjawa,widm,straszy,nawiedz',
'Duch we śnie to wiadomość z przeszłości albo prośba o pamięć.',
'Duch to wspomnienie, które nie daje spokoju, lub niedokończona sprawa.',
'Przyjazny duch to pocieszenie.',
'Straszący duch to lęk przed przeszłością.',
'Co z przeszłości wciąż cię nawiedza?',
'');
S('Czarownica i magia','sacrum','czarow,wiedzm,wrozk,wrozb,magi,czary,zaklec,urok,klatw',
'Czarownica wróżyła plotki lub zawiść, wróżka nowinę o przyszłości.',
'Magia to moc przemiany i wpływ, jaki mamy lub chcielibyśmy mieć.',
'Dobra magia to wiara we własne możliwości.',
'Klątwa lub urok to poczucie, że los ci nie sprzyja.',
'Jaką moc w sobie odkrywasz?',
'');

// Ubrania i ozdoby. Treści autorskie serwisu.
S('Ubranie','ubrania','ubrani,ubranie,ubran,ubral,ubrala,ubieral,ubierala,stroj,ciuch,koszul,spodni,kurtk,plaszcz,swetr',
'Nowe ubranie wróżyło zmianę i radość, podarte biedę lub wstyd.',
'Ubranie to wizerunek, rola społeczna i to, jak chcemy być widziani.',
'Nowe, piękne ubranie to nowa rola i pewność siebie.',
'Nieodpowiedni strój to lęk przed oceną.',
'Jaką rolę teraz grasz?',
'Przebieranie się|zmiana wizerunku;Podarte ubranie|zranione poczucie wartości;Za ciasne ubranie|rola, z której już wyrastasz');
S('Suknia i sukienka','ubrania','sukni,suknia,sukienk,sukienka,suknie',
'Suknia ślubna wróżyła zmiany w życiu, czasem nie tak oczywiste jak ślub; balowa sukienka radość.',
'Suknia to kobiecość, piękno i rola, jaką chcemy przyjąć.',
'Piękna suknia to radość i poczucie atrakcyjności.',
'Zniszczona suknia to rozczarowanie.',
'W jakiej roli chcesz wystąpić?',
'Suknia ślubna|ważna decyzja lub nowa rola;Czarna suknia|elegancja lub żałoba;Czerwona sukienka|namiętność');
S('Buty','ubrania','but,buty,butow,butami,bucik,szpilk,kozak,kalosz,trampk,klapk',
'Buty wróżą podróż; nowe buty nową drogę, zgubione lub dziurawe kłopot.',
'Buty to droga życiowa, stabilność i rola, w jakiej idziemy przez życie.',
'Nowe, wygodne buty to dobry kierunek.',
'Zgubione lub za ciasne buty to dyskomfort w obecnej sytuacji.',
'W czyich butach chodzisz?',
'');
S('Pierścionek i obrączka','ubrania','pierscion,pierscien,pierscionk,obraczk,obraczka',
'Pierścionek wróżył zaręczyny i uczucie, zgubiona obrączka kłótnię.',
'Pierścionek to zobowiązanie, wierność i jedność.',
'Otrzymanie pierścionka to obietnica i bliskość.',
'Pęknięta lub zgubiona obrączka to obawa o związek.',
'Jakie zobowiązanie nosisz w sercu?',
'');
S('Biżuteria','ubrania','bizuteri,naszyjnik,kolczyk,bransolet,korale,perla,perly,perel,diament,brylant,klejnot',
'Biżuteria wróżyła zaszczyty i zysk, perły według tradycji łzy.',
'Klejnoty to cenne cechy i talenty, to, co w nas wartościowe.',
'Lśniące klejnoty to poczucie własnej wartości.',
'Zgubiona biżuteria to utracona okazja.',
'Jaki skarb w sobie nosisz?',
'Perły|łzy lub mądrość z doświadczenia;Diament|niezniszczalna wartość');
S('Kapelusz i nakrycie głowy','ubrania','kapelusz,czapk,chust,welon,korona,korony',
'Kapelusz zapowiadał uznanie, korona zaszczyty, welon tajemnicę lub ślub.',
'Nakrycie głowy to rola, myśli i autorytet.',
'Korona na głowie to sukces i pewność siebie.',
'Zgubiony kapelusz to utrata pozycji.',
'Jaką rolę nosisz na głowie?',
'');
S('Torebka','ubrania','torebk,torebka,torebce,kopertowk',
'Torebka wróżyła sekrety i drobne sprawy osobiste.',
'Torebka to prywatność, tożsamość i to, co nosimy ze sobą.',
'Pełna torebka to przygotowanie.',
'Zgubiona torebka to obawa o tożsamość.',
'Co nosisz zawsze przy sobie?',
'');

// Kolory i liczby. Treści autorskie serwisu.
S('Kolor biały','kolory','bial,bialy,biala,biale,bialego,bielu,biel',
'Biel to czystość, niewinność i dobre wieści, choć w ludowej tradycji bywała też kolorem żałoby.',
'Biały to nowy początek, czysta karta i spokój.',
'Jasna biel to oczyszczenie.',
'Biel zimna i pusta to brak uczuć.',
'Od czego chcesz zacząć od nowa?',
'');
S('Kolor czarny','kolory','czarn,czarny,czarna,czarne,czern',
'Czerń wróżyła smutek i tajemnicę, czasem żałobę.',
'Czerń to nieznane, cień, ale też elegancja i siła.',
'Czerń elegancka to pewność siebie.',
'Czerń przytłaczająca to smutek.',
'Czego nie chcesz zobaczyć w świetle?',
'');
S('Kolor czerwony','kolory','czerwon,czerwien,karmazyn,purpur',
'Czerwień to miłość, namiętność i gniew; czerwona róża uczucie.',
'Czerwony to energia, pożądanie, odwaga i ostrzeżenie.',
'Czerwień ciepła to namiętność.',
'Czerwień krzykliwa to złość.',
'Co cię rozpala?',
'');
S('Kolor zielony','kolory','zielon,zielen',
'Zieleń wróży nadzieję, zdrowie i pomyślny rozwój.',
'Zielony to wzrost, natura i odnowa.',
'Soczysta zieleń to nadzieja i rozwój.',
'Zieleń zgniła to zazdrość.',
'Co w tobie rośnie?',
'');
S('Kolor niebieski','kolory','niebiesk,blekit,blekitn,granatow,turkus',
'Błękit wróży spokój i dobre wieści.',
'Niebieski to spokój, prawda, komunikacja i duchowość.',
'Błękitne niebo to spokój.',
'Ciemny granat to smutek.',
'Gdzie szukasz spokoju?',
'');
S('Kolor żółty','kolory','zolt,zolty,zolta,zolte,zloci',
'Żółty to radość, ale w ludowej tradycji też zazdrość i choroba.',
'Żółty to energia słońca, optymizm i intelekt.',
'Słoneczna żółć to radość.',
'Zgniła żółć to zazdrość.',
'Co daje ci energię?',
'');
S('Liczby','kolory','liczb,liczba,cyfr,numer,numery',
'Liczby we śnie od zawsze uważano za wskazówkę, a w ludowych sennikach za numery na szczęście.',
'Liczba ze snu to często data, wiek, ilość albo coś, co liczymy na jawie.',
'Szczęśliwa liczba to dobry omen.',
'Liczby, które się mieszają, to chaos myśli.',
'Co ta liczba ci przypomina?',
'');

// Szczegółowe znaczenia: sny typowe. Kolejność: od najczęstszych do bardziej szczegółowych.
W('spadanie','Najczęściej','Spadanie w przepaść|nagła utrata kontroli nad ważną sprawą;Spadanie bez końca|długotrwała niepewność, brak oparcia;Szarpnięcie i przebudzenie|zmęczenie ciała, napięcie dnia;Spadanie z łóżka|lęk przed utratą bezpieczeństwa w domu');
W('spadanie','Skąd spadasz','Z wysokiego budynku|obawa o stanowisko lub prestiż;Z drabiny|zbyt szybki awans, chwiejne podstawy;Ze schodów|cofnięcie się w sprawach, drobna porażka;Z dachu|ryzyko, podejmowane bez zabezpieczenia;Z góry lub skały|ambicje przerastają siły;Z mostu|niepewność w okresie przejściowym;Z konia|utrata kontroli nad własną energią;Z samolotu|zawiedzione wielkie plany');
W('spadanie','Gdzie lądujesz','Miękkie lądowanie|sprawa skończy się lepiej, niż się boisz;Lądowanie w wodzie|uczucia przyjmą cię łagodnie;Upadek na ziemię z bólem|bolesna lekcja, która cię wzmocni;Spadanie w ciemność|lęk przed nieznanym;Upadek zamienia się w lot|kryzys zmieni się w szansę');
W('spadanie','Kto spada','Spada dziecko|troska o kogoś bezbronnego;Spada partner|obawa o związek;Ktoś cię popycha|czujesz, że ktoś działa na twoją szkodę;Ratujesz spadającego|chcesz kogoś ochronić przed błędem');
W('latanie','Najczęściej','Lot wysoko nad ziemią|duże ambicje i przypływ odwagi;Lot nisko nad ziemią|powolny, ale pewny postęp;Unoszenie się w powietrzu|lekkość, odpoczynek od trosk;Nie można wystartować|coś blokuje twój rozwój');
W('latanie','Jak lecisz','Lot jak ptak, z rękami|wolność i radość życia;Lot z trudem|wysiłek wbrew przeciwnościom;Lot bez kontroli|sprawy wymykają się z rąk;Lot z kimś za rękę|wspólny plan z bliską osobą;Lot i nagły upadek|ostrożnie z nadmiernym optymizmem');
W('latanie','Nad czym','Nad miastem|szerszy ogląd spraw codziennych;Nad wodą lub morzem|uczucia pod kontrolą;Nad lasem|odkrywanie głębi siebie;Nad domem rodzinnym|tęsknota lub spojrzenie na rodzinę z dystansu;W kosmos lub do gwiazd|wielkie marzenia');
W('ucieczka-i-poscig','Najczęściej','Ucieczka przed kimś|unikasz rozmowy lub decyzji;Nogi jak z waty|bezradność wobec problemu;Udana ucieczka|sprawa przestanie cię gnębić;Ukrywanie się|potrzeba odpoczynku od presji');
W('ucieczka-i-poscig','Kto goni','Goni cię nieznajomy|nieznana część ciebie domaga się uwagi;Goni cię zwierzę|tłumione instynkty lub złość;Goni cię policja|poczucie winy;Goni cię potwór|lęk, któremu nadajesz zbyt wielką moc;Goni cię ktoś bliski|konflikt w rodzinie lub związku;Goni cię były partner|przeszłość, której nie zamknięto');
W('ucieczka-i-poscig','Jak się kończy','Ktoś cię dogania|sprawa, której nie unikniesz;Odwracasz się i stajesz do walki|odzyskujesz siłę;Ty kogoś gonisz|pogoń za celem albo osobą, która się oddala;Uciekasz z kimś|wspólna troska z bliskim');
W('wypadajace-zeby','Najczęściej','Wypada jeden ząb|jedna konkretna strata lub zmiana;Wypadają wszystkie zęby|wielkie przeciążenie, lęk o wizerunek;Ząb wypada bez krwi|ludowo: wieść o dalszym krewnym;Ząb wypada z krwią|ludowo: troska o kogoś bliskiego');
W('wypadajace-zeby','Jak wypadają','Kruszące się zęby|wyczerpanie i napięcie;Zęby w dłoni|chęć zachowania tego, co się kończy;Wypluwanie zębów|słowa, których żałujesz;Ząb chwiejący się|niepewna sytuacja, decyzja w zawieszeniu;Wyrywanie zęba|świadome, bolesne rozstanie');
W('wypadajace-zeby','Które zęby','Przednie zęby|obawa o wygląd i ocenę innych;Trzonowce|troska o podstawy bytu;Mleczny ząb|koniec etapu, dojrzewanie;Odrasta nowy ząb|odnowa po stracie');
W('nagosc-w-miejscu-publicznym','Najczęściej','Nikt nie zwraca uwagi|obawy są przesadzone;Wszyscy patrzą|lęk przed oceną;Wszyscy się śmieją|obawa przed kompromitacją;Szukasz ubrania|próba odzyskania kontroli nad wizerunkiem');
W('nagosc-w-miejscu-publicznym','Gdzie','W pracy|poczucie nieprzygotowania zawodowego;W szkole|stare kompleksy;Na ulicy|otwartość, która cię przeraża;Na plaży bez wstydu|swoboda i akceptacja siebie;W kościele|poczucie winy lub szczerość wobec siebie');
W('egzamin','Najczęściej','Egzamin zdany|uznanie i gotowość na próbę;Egzamin oblany|perfekcjonizm i lęk przed oceną;Pusta kartka|obawa, że czegoś nie umiesz;Spóźnienie na egzamin|obawa, że okazja ucieknie');
W('egzamin','Szczegóły','Matura jako dorosły|niedokończona sprawa z przeszłości;Egzamin z nieznanego przedmiotu|zaskoczenie nowym wyzwaniem;Brak długopisu|brak narzędzi do działania;Ściąganie|wątpliwość, czy wystarczysz sam sobie;Egzamin na prawo jazdy|chęć samodzielności;Pomylona sala|zagubienie w kierunku');
W('spoznienie','Najczęściej','Spóźnienie na pociąg lub autobus|obawa przed utratą szansy;Spóźnienie do pracy|przeciążenie obowiązkami;Spóźnienie na ślub|wątpliwości co do zobowiązania;Spóźnienie na samolot|odkładane marzenie');
W('spoznienie','Szczegóły','Zegar biegnie za szybko|zmęczenie, życie w pędzie;Nie można się ubrać|przeszkody we własnych nawykach;Ktoś cię zatrzymuje|inni zabierają ci czas;Zdążasz w ostatniej chwili|poradzisz sobie mimo stresu');
W('zgubienie-drogi','Najczęściej','Błądzenie po obcym mieście|nowy etap bez mapy;Zgubienie w znanym miejscu|codzienność przestała być oczywista;Pytanie o drogę|gotowość do przyjęcia pomocy;Labirynt|złożona sytuacja wymagająca cierpliwości');
W('zgubienie-drogi','Szczegóły','Zgubienie w lesie|zagubienie w uczuciach;Ślepy zaułek|decyzja prowadząca donikąd;Znalezienie drogi do domu|powrót do siebie;Mapa, która nie działa|stare sposoby zawodzą');
W('paraliz-senny','Najczęściej','Nie można się ruszyć|ciało jeszcze śpi, umysł już czuwa;Nie można krzyczeć|tłumione słowa;Ucisk na piersi|ludowo: zmora, dziś zmęczenie;Postać przy łóżku|lęk przybiera kształt');
W('sen-powtarzajacy-sie','Najczęściej','Ten sam dom|sprawa rodzinna lub tożsamość;Ten sam człowiek|niezamknięta relacja;Ten sam koszmar|nierozwiązany lęk;Sen kończy się coraz lepiej|postęp w sprawie');
W('swiadomy-sen','Najczęściej','Latanie w świadomym śnie|poczucie wolności;Zmienianie snu|sprawczość na jawie;Nie można się obudzić|zmęczenie, warto skupić się na oddechu');
W('koszmar','Najczęściej','Potwór|lęk, któremu nadajesz zbyt wielką moc;Potwór o znajomej twarzy|konflikt z bliską osobą;Potwór pod łóżkiem|ukryty niepokój w domu;Pokonanie potwora|odzyskanie siły;Koszmar z dzieciństwa|stare lęki wróciły przy nowej sytuacji;Krzyk przy przebudzeniu|silne napięcie');

// Szczegółowe znaczenia: zwierzęta.
W('kot','Najczęściej','Kot łasi się do ciebie|ktoś zabiega o twoje względy, sprawdź intencje;Kot drapie|kłótnia z kimś bliskim lub obmowa;Kot syczy|ukryta złość, twoja lub cudza;Kot ucieka|intryga sama się rozwieje;Kot mruczy na kolanach|potrzeba czułości i odpoczynku');
W('kot','Jaki był','Czarny kot|przesąd, który w tobie straszy, albo silna intuicja;Biały kot|złudnie miła sytuacja, przyjrzyj się szczegółom;Rudy kot|figlarna, zmysłowa energia, flirt;Szary kot|sprawa niejasna, trudno ją rozgryźć;Pręgowany kot|zmienny nastrój kogoś w otoczeniu;Chudy kot|zaniedbana potrzeba, także twoja;Gruby kot|wygoda, która rozleniwia;Ranny kot|zraniona kobieca strona lub krzywda bliskiej osoby');
W('kot','Ile i skąd','Kocięta|drobne sprawy wymagające czułości;Wiele kotów|wiele drobnych intryg lub plotek;Kot w domu|sprawa rodzinna, czasem nieszczera osoba blisko;Obcy kot w domu|ktoś nowy wchodzi w twoje sprawy;Własny kot|troska o bezpieczeństwo bliskich');
W('kot','Co się stało','Kot gryzie|zdrada drobna, ale bolesna;Martwy kot|koniec zależności lub intrygi;Zabicie kota|ludowo: pokonanie wroga, ale też poczucie winy;Karmienie kota|dbasz o relację, która tego potrzebuje;Kot przynosi mysz|ktoś chce się wykazać przed tobą;Kot rodzi kocięta|płodny czas dla pomysłów');
W('pies','Najczęściej','Pies łasi się|wierny przyjaciel lub sprzymierzeniec;Pies szczeka|kłótnia albo ostrzeżenie;Pies gryzie|zdrada lub zranienie przez kogoś bliskiego;Pies goni|tłumiona złość albo lęk przed konfrontacją;Pies broni cię|lojalność, na którą możesz liczyć');
W('pies','Jaki był','Czarny pies|smutek lub lęk, który się przyczepił;Biały pies|szczera przyjaźń, dobry znak;Brązowy pies|codzienna, stała przyjaźń;Duży pies|silny opiekun lub silny przeciwnik;Mały piesek|drobna radość, czasem drobna złośliwość;Wściekły pies|niekontrolowana złość w otoczeniu;Chory pies|przyjaźń wymaga troski;Bezpański pies|samotność, poczucie porzucenia');
W('pies','Co robił','Pies gryzie w rękę|zawód w pracy lub od kogoś, komu pomagasz;Pies gryzie w nogę|przeszkoda w drodze do celu;Pies wyje|smutna wieść lub tęsknota;Pies merda ogonem|dobre wieści;Pies kopie dół|ktoś szuka twoich tajemnic;Psy się gryzą|kłótnia w otoczeniu');
W('pies','Ty i pies','Głaskanie psa|troska o przyjaźń;Karmienie psa|lojalność zostanie odwzajemniona;Spacer z psem|wierność sobie i swoim nawykom;Zgubiony pies|lęk przed utratą przyjaciela;Szczeniak w prezencie|nowa przyjaźń, świeże uczucie;Własny pies, którego już nie ma|tęsknota i wdzięczność;Martwy pies|koniec przyjaźni lub dawnego oparcia');
W('kon','Najczęściej','Jazda konno|panujesz nad swoją siłą i sprawami;Koń w galopie|szybkie zmiany;Upadek z konia|utrata kontroli nad sprawą;Koń ponosi|energia, która wymknęła się spod kontroli;Koń kopie|bolesny cios od kogoś silnego');
W('kon','Jaki był','Biały koń|dobra nowina, czysta intencja;Czarny koń|tajemnica, niespodziewany zwycięzca;Gniady lub brązowy koń|stabilna praca, pewny zysk;Siwy koń|mądrość i dojrzałość;Źrebak|młodzieńcza energia, nowy początek;Chudy koń|przepracowanie;Piękny, zadbany koń|powodzenie i godność;Skrzydlaty koń|natchnienie, twórczy wzlot');
W('kon','Co się działo','Koń ciągnie wóz|ciężka, ale owocna praca;Koń pasie się|spokój i odpoczynek;Konie w stadzie|wspólnota, rodzina;Karmienie konia|inwestujesz w swoją siłę;Podkowa|szczęście;Martwy koń|koniec pewnego wysiłku');
W('waz','Najczęściej','Ukąszenie węża|zranienie słowem lub zdradą;Zabicie węża|pokonanie lęku lub przeciwnika;Wąż atakuje|zagrożenie, które czujesz, ale którego nie nazywasz;Wąż ucieka|niebezpieczeństwo minie;Wąż zrzuca skórę|odnowa i przemiana');
W('waz','Jaki był','Czarny wąż|ukryty lęk, smutek;Zielony wąż|zazdrość lub uzdrowienie, zależnie od nastroju snu;Żółty wąż|fałsz ukryty pod uprzejmością;Czerwony wąż|namiętność, gniew;Biały wąż|mądrość i oczyszczenie;Złoty wąż|zysk, ale ostrożnie;Wielki wąż|przytłaczająca sprawa;Mały wąż|drobna złośliwość;Jadowity wąż|osoba toksyczna w otoczeniu;Martwy wąż|koniec zagrożenia');
W('waz','Gdzie i jak','Wąż w domu|napięcie w rodzinie;Wąż w łóżku|kłopot w związku, zazdrość;Wąż w wodzie|uczucia, które cię niepokoją;Wąż na drzewie|pokusa;Wiele węży|przytłaczające obawy;Wąż owinięty wokół ciała|relacja, która dusi;Wąż gryzie w rękę|krzywda od kogoś, komu pomagasz;Wąż gryzie w nogę|przeszkoda w drodze;Trzymanie węża w rękach|panujesz nad lękiem');
W('pajak','Najczęściej','Pająk spuszcza się z sufitu|ludowo: list lub pieniądze;Pająk tka sieć|cierpliwa, owocna praca;Zabicie pająka|ludowo: strata, dziś pozbycie się natręctwa;Lęk przed pająkiem|sytuacja, która cię oplata');
W('pajak','Jaki był','Duży pająk|silna, kontrolująca osoba;Mały pająk|drobne sprawy, które się mnożą;Czarny pająk|niepokój, ktoś knuje;Włochaty pająk, tarantula|przerażająca, ale niegroźna sprawa;Wiele pająków|natłok drobnych zmartwień');
W('pajak','Gdzie','Pająk na ciele|natrętna myśl;Pająk we włosach|ktoś miesza ci w głowie;Pająk w łóżku|zazdrość w związku;Pajęczyna w domu|zaniedbane sprawy;Wpadnięcie w pajęczynę|zależność, z której trudno się wyplątać;Pajęczyna z rosą|piękno w cierpliwości');
W('mysz','Najczęściej','Mysz w domu|drobne zmartwienia, które gryzą po cichu;Wiele myszy|drobiazgi urosły w kłopot;Mysz ucieka|kłopot sam minie;Złapanie myszy|rozwiązanie drobnej sprawy;Biała mysz|nieśmiała, ale życzliwa osoba;Mysz w jedzeniu|ktoś podbiera twoje zasoby');
W('szczur','Najczęściej','Szczur atakuje|ktoś cię wykorzystuje lub obgaduje;Szczur ucieka|nieuczciwy człowiek odejdzie;Zabicie szczura|wygrana z nieuczciwością;Biały szczur|zaskakujący sojusznik;Wiele szczurów|poczucie zagrożenia z wielu stron;Szczur w domu|nieszczerość wśród bliskich;Szczur gryzie|zdrada');
W('ryba','Najczęściej','Złapanie dużej ryby|sukces, dobra wiadomość, często o dziecku;Ryba się wymyka|zaprzepaszczona szansa;Śnięta ryba|rozczarowanie;Łowienie ryb|cierpliwe zabieganie o cel;Jedzenie ryby|przyswojenie nowej wiedzy');
W('ryba','Jaka była','Złota rybka|spełnienie życzenia;Karp|świąteczny dostatek;Szczupak|ktoś drapieżny w interesach;Wiele ryb w wodzie|obfitość pomysłów;Ryba w akwarium|uczucia zamknięte w ciasnej przestrzeni;Ryba bez wody|nie na swoim miejscu;Smażona ryba|owoc pracy do skosztowania;Ryba w rękach kobiety|ludowo: zapowiedź ciąży w otoczeniu');
W('ptak','Najczęściej','Śpiewające ptaki|dobre wieści i lekkość;Ptak wlatuje do domu|nowina;Ptak w klatce|poczucie uwięzienia;Ranny ptak|zranione marzenia;Martwy ptak|porzucony plan;Gniazdo|dom i rodzina');
W('ptak','Szczegóły','Gniazdo z jajkami|nowe sprawy w rodzinie;Karmienie ptaków|hojność wróci;Wypuszczenie ptaka|uwolnienie się od ograniczeń;Stado ptaków|zmiana, wiele wiadomości;Ptak dziobie|przykre słowa;Kolorowy ptak|radość, wyjątkowa osoba');
W('golab','Najczęściej','Biały gołąb|pojednanie, czysta intencja;Para gołębi|udany związek;Gołąb pocztowy|wiadomość od ukochanej osoby;Spłoszone gołębie|kruchy spokój;Karmienie gołębi|hojność i spokój ducha');
W('kruk-i-wrona','Najczęściej','Kruk kracze nad domem|ludowo: smutna wieść;Stado wron|plotki i obawy;Kruk mówi|mądrość z trudnego doświadczenia;Kruk siada na ramieniu|przemiana pod opieką;Odpędzanie wron|odsuwasz złe myśli');
W('sowa','Najczęściej','Sowa patrzy na ciebie|zaufaj wiedzy, którą masz;Pohukiwanie w nocy|niepokój, bezsenne myśli;Biała sowa|mądra rada;Sowa w locie|intuicja w działaniu');
W('orzel','Najczęściej','Szybujący orzeł|wzlot i spełnienie ambicji;Ranny orzeł|urażona duma;Orzeł atakuje|ktoś silniejszy zagraża twojej pozycji;Orzeł w gnieździe|bezpieczna pozycja');
W('bocian','Najczęściej','Bocian na dachu|szczęście i spokój w domu;Bocian w gnieździe|rodzinne szczęście;Bocian przylatuje|nowina, często o dziecku;Bocian odlatuje|pożegnanie z ważnym etapem;Wiele bocianów|radosne wydarzenia');
W('kura-i-kogut','Najczęściej','Kogut pieje|czas się obudzić i działać;Kura wysiaduje jaja|cierpliwość się opłaci;Kurczęta|drobne nowe sprawy;Kury gdaczą|plotki sąsiedzkie;Zbieranie jajek od kur|drobny zysk;Kogut walczy|rywalizacja i zarozumiałość');
W('krowa','Najczęściej','Dojenie krowy|korzyść z cierpliwej pracy;Tłusta krowa|dobre lata, dostatek;Chuda krowa|wyczerpanie zasobów;Krowa z cielęciem|macierzyństwo, troska;Krowa goni|nadmiar obowiązków;Stado krów|stabilność i obfitość');
W('byk','Najczęściej','Szarżujący byk|gniew, swój lub cudzy;Spokojny byk|siła pod kontrolą;Ujarzmienie byka|pokonanie silnego przeciwnika;Czarny byk|upór, który szkodzi;Byk na pastwisku|stabilność');
W('swinia','Najczęściej','Świnie w zagrodzie|ludowo: zysk i obfitość;Tłusta świnia|dobre interesy;Prosięta|drobne zyski;Brudna świnia|wstyd lub nieczyste sprawy;Karmienie świń|inwestycja, która się zwróci;Świnia ucieka|okazja może przepaść');
W('owca-i-baran','Najczęściej','Białe owce na pastwisku|spokój i dostatek;Zagubiona owca|poczucie odosobnienia;Strzyżenie owiec|zysk z pracy;Czarna owca|ktoś odstaje od rodziny, może ty;Baran bodzie|upór w sporze;Jagnię|łagodne uczucie');
W('koza','Najczęściej','Koza wspina się|wytrwałe pięcie się w górę;Kozioł bodzie|konflikt z kimś upartym;Dojenie kozy|drobny, pewny zysk;Biała koza|przekora, ale przyjazna');
W('wilk','Najczęściej','Wilk atakuje|zagrożenie ze strony kogoś drapieżnego;Wilk przyjazny|zaufanie instynktowi;Wycie wilka|samotność, tęsknota;Wataha|wspólnota lub presja grupy;Biały wilk|opiekun, przewodnik;Czarny wilk|lęk i ukryta agresja;Ucieczka przed wilkiem|wyjście z kłopotów');
W('niedzwiedz','Najczęściej','Atak niedźwiedzia|przytłaczająca siła;Spokojny niedźwiedź|potrzeba odpoczynku;Niedźwiedzica z młodymi|opiekuńczość, nie zbliżaj się do cudzych spraw;Biały niedźwiedź|chłód uczuć;Niedźwiedź śpi|regeneracja, zimowy odpoczynek');
W('lis','Najczęściej','Lis kradnie|ktoś chce cię przechytrzyć;Lis bawi się|zręczność w trudnej sprawie;Rudy lis w lesie|spryt, który warto w sobie obudzić;Złapanie lisa|zdemaskowanie oszusta');
W('lew-i-tygrys','Najczęściej','Lew u twego boku|odwaga i przywództwo;Lew atakuje|ktoś dominuje;Ryk lwa|ważna wiadomość lub rozkaz;Tygrys w klatce|opanowana namiętność;Tygrys atakuje|gniew lub niebezpieczeństwo;Lwica z młodymi|ochrona bliskich');
W('slon','Najczęściej','Spokojny słoń|stabilizacja i mądre decyzje;Rozzłoszczony słoń|stłumiona złość;Jazda na słoniu|poparcie wpływowych ludzi;Słoniątko|delikatny, ale trwały początek;Biały słoń|rzadkie szczęście');
W('malpa','Najczęściej','Wesoła małpa|zabawa i luz;Małpa przedrzeźnia|ktoś cię kopiuje;Małpa kradnie|pochlebca z ukrytym celem;Goryl|silna, prymitywna emocja');
W('zajac-i-krolik','Najczęściej','Biały królik|płodność, szczęście w rodzinie;Wiele królików|obfitość, nowe pomysły;Uciekający zając|lęk i unikanie;Królik w kapeluszu|niespodzianka;Zając przebiega drogę|ludowo: zmiana planów');
W('jez','Najczęściej','Przyjazny jeż|ktoś szorstki okaże się dobry;Ukłucie jeża|drażliwość;Jeż zwinięty w kulkę|obrona, wycofanie;Jeż w ogrodzie|drobna ochrona domu');
W('motyl','Najczęściej','Kolorowy motyl|radosna zmiana;Motyl siada na tobie|dobre wieści;Złapanie motyla|ulotne szczęście;Biały motyl|niewinność, wiadomość od bliskiego;Ćma w świetle|zauroczenie, które może sparzyć;Gąsienica|początek przemiany');
W('pszczola-i-osa','Najczęściej','Pracujące pszczoły|owocna praca zespołowa;Użądlenie|przykre słowo lub zazdrość;Ul pełen miodu|dobrobyt z wytrwałej pracy;Rój|natłok spraw;Osa atakuje|złośliwość;Szerszeń|zagrożenie, którego nie lekceważ;Trzmiel|łagodna pracowitość');
W('owady-i-robaki','Najczęściej','Robaki w jedzeniu|coś cię niepokoi i budzi wstręt;Robaki na ciele|natrętne myśli;Wszy we włosach|ludowo: pieniądze;Muchy|natrętni ludzie;Karaluchy|problem trudny do wyplenienia;Kleszcz|ktoś żeruje na twojej energii;Komary|drobne irytacje;Pozbycie się robaków|uwolnienie od zmartwień');
W('zaba','Najczęściej','Żaba w czystym stawie|odnowa;Rechot żab|plotki;Ropucha|coś odpychającego, ale ważnego;Pocałowanie żaby|przemiana, ukryta wartość w kimś;Skacząca żaba|nagła zmiana');
W('zolw','Najczęściej','Idący żółw|wytrwałość, która wygra;Żółw w skorupie|wycofanie;Żółw w wodzie|spokój emocji;Wielki żółw|długie życie, mądrość');
W('krokodyl','Najczęściej','Krokodyl na brzegu|zagrożenie pod kontrolą;Atak krokodyla|coś może cię nagle pochłonąć;Krokodyl w wodzie|ukryte niebezpieczeństwo w uczuciach;Ucieczka przed krokodylem|wyjście z opresji');
W('delfin-i-wieloryb','Najczęściej','Pływanie z delfinami|radość i harmonia;Delfin ratuje|pomoc w trudnej sprawie;Wieloryb|głębokie uczucia, wielka sprawa;Rekin krąży|wrogość blisko;Atak rekina|agresja, nagłe zagrożenie');
W('labedz','Najczęściej','Para łabędzi|trwałe uczucie;Biały łabędź|elegancja, czysta miłość;Czarny łabędź|niespodziewane zdarzenie;Łabędź na jeziorze|spokój i godność');

// Szczegółowe znaczenia: ludzie i relacje.
W('matka','Najczęściej','Uśmiechnięta matka|bezpieczeństwo i wsparcie;Rozmowa z matką|potrzebujesz rady;Kłótnia z matką|potrzeba niezależności;Matka płacze|poczucie winy lub troska o nią;Przytulanie matki|tęsknota za opieką');
W('matka','Szczegóły','Zmarła matka we śnie|tęsknota, ludowo błogosławieństwo lub ostrzeżenie;Matka chora|lęk o bliskich;Matka młoda|wspomnienia z dzieciństwa;Matka gniewna|niespełnione oczekiwania;Matka daje prezent|wsparcie w ważnej sprawie;Śmierć matki we śnie|zmiana w relacji, nie przepowiednia;Matka w ciąży|nowe sprawy w rodzinie');
W('ojciec','Najczęściej','Rozmowa z ojcem|dojrzałość w decyzjach;Surowy ojciec|wewnętrzny krytyk;Kłótnia z ojcem|bunt wobec autorytetu;Ojciec pomaga|wsparcie w sprawach materialnych;Ojciec płacze|odsłonięta wrażliwość');
W('ojciec','Szczegóły','Zmarły ojciec|potrzeba wsparcia lub zamknięcie dawnej sprawy;Ojciec chory|lęk o oparcie;Ojciec odchodzi|samodzielność, która przeraża;Ojciec daje pieniądze|pomoc w finansach');
W('dziecko','Najczęściej','Roześmiane dziecko|udany początek i radość;Płaczące dziecko|zaniedbana potrzeba;Zagubione dziecko|utracona część siebie;Dziecko na rękach|troska o coś kruchego;Cudze dziecko|nowy projekt lub obowiązek');
W('dziecko','Jakie było','Chłopiec|energia, nowe działanie;Dziewczynka|wrażliwość, delikatny plan;Chore dziecko|projekt wymaga troski;Brudne dziecko|zaniedbanie siebie;Dziecko mówiące jak dorosły|mądrość intuicji;Własne dziecko jako małe|tęsknota za dawnym czasem');
W('dziecko','Co się działo','Dziecko w niebezpieczeństwie|naturalny lęk rodzica, nie przepowiednia;Ratowanie dziecka|ochrona tego, co ważne;Zabawa z dzieckiem|radość i spontaniczność;Karmienie dziecka|pielęgnujesz plan;Dziecko tonie|lęk o bliskich;Dziecko upada|obawa o czyjś rozwój');
W('niemowle','Najczęściej','Spokojne niemowlę|pomyślny początek;Płaczące niemowlę|niezaspokojona potrzeba;Zapomniane niemowlę|coś ważnego nie jest pielęgnowane;Karmienie niemowlęcia|troska o nowe;Niemowlę mówi|zaskakująca intuicja;Niemowlę na rękach obcej osoby|ktoś przejmuje twój projekt');
W('babcia-i-dziadek','Najczęściej','Rozmowa z babcią|rada i wsparcie;Babcia gotuje|ciepło rodzinnego domu;Zmarła babcia|tęsknota, ludowo czuwanie nad rodziną;Zmarły dziadek|wspomnienie, rada z przeszłości;Smutni dziadkowie|zaniedbana tradycja rodzinna;Dziadkowie młodzi|odkrywanie rodzinnej historii');
W('brat-i-siostra','Najczęściej','Zgoda z rodzeństwem|wsparcie i solidarność;Kłótnia z bratem lub siostrą|stara rywalizacja;Brat pomaga|silne oparcie;Siostra płacze|troska o bliską osobę;Rodzeństwo w dzieciństwie|tęsknota za dawną bliskością');
W('byly-partner','Najczęściej','Powrót do byłego|tęsknota za dawnym poczuciem, nie zawsze za osobą;Rozmowa z byłym|potrzeba domknięcia;Kłótnia z byłym|niewypowiedziane słowa;Były przeprasza|pragnienie uznania krzywdy;Były z nową osobą|pożegnanie');
W('byly-partner','Szczegóły','Pocałunek z byłym|wspomnienie bliskości, niekoniecznie chęć powrotu;Ślub z byłym|tęsknota za dawną wersją siebie;Były ignoruje|potrzeba spokoju;Były w ciąży lub z dzieckiem|jego życie toczy się dalej, twoje też;Były na pogrzebie|ostateczne zamknięcie;Były ucieka|przeszłość już cię nie trzyma');
W('partner-i-ukochana-osoba','Najczęściej','Czułość z partnerem|bliskość i zaufanie;Partner odchodzi|lęk przed odrzuceniem;Partner zdradza|lęk przed utratą, nie przepowiednia;Kłótnia z partnerem|niewypowiedziane pretensje;Ślub z partnerem|chęć głębszego zobowiązania');
W('partner-i-ukochana-osoba','Szczegóły','Partner obcy, inny niż zwykle|zmiana w związku;Partner umiera|koniec pewnego etapu związku;Partner płacze|jego wrażliwość lub twoja troska;Nowa miłość|otwartość na uczucie;Partner się śmieje|lekkość w relacji');
W('nieznajomy','Najczęściej','Życzliwy nieznajomy|pomoc z niespodziewanej strony;Groźny nieznajomy|lęk przed nieznanym;Nieznajomy mężczyzna|działanie, siła;Nieznajoma kobieta|intuicja, uczucia;Zakochanie w nieznajomym|tęsknota za cechą, którą w nim widzisz;Nieznajomy w domu|nowa część ciebie wchodzi do życia');
W('przyjaciel','Najczęściej','Wspólna zabawa|dobre relacje;Kłótnia z przyjacielem|przestroga przed pochopnym słowem;Zdrada przyjaciela|obawa przed rozczarowaniem;Przyjaciel z dawnych lat|tęsknota za młodością;Przyjaciel w kłopocie|troska o niego');
W('szef-i-praca','Najczęściej','Pochwała od szefa|uznanie;Szef krzyczy|przeciążenie i lęk przed oceną;Zwolnienie przez szefa|niepewność, nie przepowiednia;Romans z szefem|chęć władzy lub uznania;Ty jesteś szefem|dojrzewasz do odpowiedzialności');
W('nauczyciel-i-szkola','Najczęściej','Powrót do szkoły jako dorosły|niedokończona sprawa z przeszłości;Nieprzygotowanie do lekcji|obawa przed oceną;Dobry nauczyciel|mądry przewodnik w życiu;Kara w szkole|poczucie winy;Dawni koledzy z klasy|porównywanie się z innymi');
W('lekarz','Najczęściej','Lekarz pomaga|uzdrowienie i rozwiązanie;Zła diagnoza|lęk, nie stan zdrowia;Dentysta|naprawa czegoś zaniedbanego;Pielęgniarka|potrzeba opieki;Operacja|radykalna zmiana');
W('policja','Najczęściej','Pomoc policji|ochrona i porządek;Ucieczka przed policją|poczucie winy;Aresztowanie|ograniczenie, kara wymierzana sobie;Przesłuchanie|wewnętrzny rachunek sumienia;Mandat|drobna przestroga');
W('zlodziej','Najczęściej','Kradzież portfela|obawa o bezpieczeństwo;Włamanie do domu|naruszenie granic;Złapanie złodzieja|odzyskanie kontroli;Ty kradniesz|brak czegoś, czego pragniesz;Kradzież auta|utrata niezależności;Kradzież biżuterii|lęk o wartość, uczucie');
W('zmarly','Najczęściej','Zmarły uśmiechnięty|pocieszenie, ludowo pomyślność;Rozmowa ze zmarłym|potrzeba pożegnania;Zmarły coś daje|ludowo błogosławieństwo;Zmarły coś zabiera|ludowa przestroga, ostrożność;Zmarły smutny|żałoba potrzebuje czasu');
W('zmarly','Szczegóły','Zmarły żyje we śnie|tęsknota;Zmarły woła cię|ludowo: nie idź, przestroga przed ryzykiem;Zmarły przytula|ukojenie;Zmarły prosi o modlitwę|pamięć i wdzięczność;Zmarły w trumnie|domknięcie żałoby;Zmarły je|ludowo: zmiana pogody lub dostatek');
W('ksiadz','Najczęściej','Błogosławieństwo księdza|spokój sumienia;Spowiedź|potrzeba wyznania;Zakonnica|czystość intencji, wyrzeczenie;Papież|wielki autorytet, ważna decyzja');
W('tesciowa','Najczęściej','Zgoda z teściową|harmonia w rodzinie;Kłótnia z teściową|potrzeba granic;Teściowa w twoim domu|ktoś wchodzi w twoje sprawy;Teściowa pomaga|wsparcie rodziny partnera');
W('znana-osoba','Najczęściej','Rozmowa z gwiazdą|rosnąca pewność siebie;Romans ze sławną osobą|pragnienie uznania;Król lub królowa|władza nad własnym życiem;Księżniczka|marzenia, delikatność;Ignorowanie przez sławę|poczucie bycia niedocenionym;Prezydent|autorytet, decyzja z góry');

// Szczegółowe znaczenia: ciało i zdrowie.
W('zeby','Najczęściej','Wypadające zęby|lęk o wizerunek lub bliskich;Ból zęba|drobny, uporczywy problem;Białe, zdrowe zęby|pomyślność i pewność siebie;Zepsute zęby|zaniedbana sprawa;Mycie zębów|dbanie o wizerunek');
W('zeby','Szczegóły','Krzywe zęby|kompleksy;Złoty ząb|zysk, choć nie bez kosztu;Sztuczna szczęka|udawana pewność;Dziura w zębie|luka, którą trzeba wypełnić;Aparat na zębach|korekta w życiu;Krew z dziąseł|wyczerpanie;Ostre kły|agresja lub obrona');
W('wlosy','Najczęściej','Obcinanie włosów|odcięcie się od przeszłości;Wypadanie włosów|utrata energii, stres;Długie, piękne włosy|siła i atrakcyjność;Czesanie włosów|porządkowanie myśli;Siwe włosy|mądrość lub lęk przed upływem czasu');
W('wlosy','Szczegóły','Farbowanie włosów|zmiana wizerunku;Rude włosy|namiętność;Blond włosy|lekkość, beztroska;Czarne włosy|tajemnica, siła;Splątane włosy|zamęt w myślach;Warkocz|łączenie spraw, tradycja;Łysienie|obawa o siłę;Włosy w jedzeniu|coś psuje przyjemność;Ktoś obcina ci włosy|ktoś ogranicza twoją siłę');
W('krew','Najczęściej','Krew z rany|emocjonalne zranienie;Krew z nosa|przejściowy kłopot;Krew na rękach|poczucie winy;Krew na ubraniu|kłopot, który widać;Dużo krwi|wyczerpanie lub silne przeżycie');
W('krew','Szczegóły','Krew w wodzie|niepokój w uczuciach;Krwawienie u kobiety|cykl, przemiana;Picie krwi|czerpanie cudzej energii;Oddawanie krwi|poświęcenie, hojność;Cudza krew|konflikt w rodzinie lub z krewnymi');
W('ciaza','Najczęściej','Radosna ciąża|dojrzewanie dobrego planu;Ciąża z lękiem|obawa przed odpowiedzialnością;Pozytywny test ciążowy|nowa szansa;Nieplanowana ciąża|zaskakujący obrót spraw;Ciąża bliskiej osoby|zmiana w jej życiu');
W('ciaza','Szczegóły','Ciąża mężczyzny|nowy projekt;Ciąża bliźniacza|podwójne wyzwanie lub korzyść;Duży brzuch ciążowy|plan blisko realizacji;Utrata ciąży|lęk przed porażką projektu;Ciąża byłej partnerki|zamknięty rozdział;Ciąża w starszym wieku|późne, ale szczęśliwe spełnienie');
W('porod','Najczęściej','Szczęśliwy poród|sukces po wysiłku;Trudny poród|zmiana z oporem;Poród bliźniąt|podwójna radość;Poród w nieoczekiwanym miejscu|zaskakujący finał sprawy;Przyjmowanie porodu|pomagasz komuś w przemianie');
W('nogi-i-stopy','Najczęściej','Lekki krok|postęp;Złamana noga|zatrzymanie planów;Ranna stopa|przeszkoda w drodze;Bose stopy|prostota, bliskość natury;Mycie nóg|pokora i oczyszczenie;Nogi jak z waty|lęk przed działaniem;Brudne stopy|zmęczenie drogą');
W('rece-i-dlonie','Najczęściej','Splecione dłonie|bliskość i współpraca;Związane ręce|bezsilność;Mycie rąk|chęć zdjęcia odpowiedzialności;Brudne ręce|nieczysta sprawa;Ranna ręka|trudność w działaniu;Uścisk dłoni|zgoda;Obcięty palec|strata lub zerwanie;Długie paznokcie|ostrożność wobec ludzi;Połamane paznokcie|drobne niepowodzenia');
W('oczy','Najczęściej','Jasne spojrzenie|zrozumienie;Ślepota|coś przed tobą umyka;Ból oczu|nie chcesz czegoś widzieć;Niebieskie oczy|szczerość;Czarne oczy|tajemnica;Trzecie oko|intuicja;Łzawiące oczy|smutek do wypłakania');
W('brzuch','Najczęściej','Ból brzucha|coś, czego nie możesz przetrawić;Duży brzuch|dostatek;Płaski brzuch|kontrola, dyscyplina;Rana na brzuchu|zranione poczucie bezpieczeństwa');
W('choroba','Najczęściej','Wyzdrowienie|koniec trudnego etapu;Ciężka choroba|lęk i potrzeba odpoczynku;Gorączka|silne emocje;Szpital|potrzeba opieki;Choroba bliskiej osoby|lęk o nią;Odwiedziny w szpitalu|troska o innych');
W('rana','Najczęściej','Gojąca się rana|przeszłość przestaje boleć;Krwawiąca rana|świeże zranienie;Blizna|doświadczenie, które zostawiło ślad;Opatrywanie rany|troska o siebie;Rana zadana nożem|zdrada');
W('smierc-wlasna','Najczęściej','Spokojna śmierć|odnowa;Obserwowanie własnego pogrzebu|koniec starego etapu;Śmierć i powrót do życia|odrodzenie;Ktoś cię zabija|czujesz się stłamszony;Śmierć w wypadku|nagła zmiana');
W('lustro-i-odbicie','Najczęściej','Ładne odbicie|akceptacja siebie;Obce odbicie|kryzys tożsamości;Stłuczone lustro|rozbity obraz siebie;Brak odbicia|poczucie bycia niewidzialnym;Starsze odbicie|lęk przed upływem czasu;Ktoś za tobą w lustrze|przeszłość, która ci towarzyszy');
W('pocalunek','Najczęściej','Pocałunek z ukochaną osobą|bliskość;Pocałunek z nieznajomym|nowa cecha w tobie;Pocałunek z byłym|wspomnienie;Pocałunek z przyjacielem|ciepło przyjaźni, niekoniecznie romans;Niechciany pocałunek|przekroczone granice;Pocałunek w czoło|opieka i szacunek;Pocałunek w rękę|uznanie');
W('intymnosc','Najczęściej','Z partnerem|potrzeba bliskości;Z nieznajomym|odkrywanie nowej strony siebie;Z byłym|tęsknota za dawnym czasem;Z kimś znajomym|podziw dla jego cech;Z poczuciem winy|konflikt pragnień i zasad');

// Szczegółowe znaczenia: dom i przedmioty.
W('dom','Najczęściej','Nowy dom|nowy etap, inna wersja ciebie;Stary dom|wspomnienia i przyzwyczajenia;Dom z dzieciństwa|korzenie, tęsknota;Walący się dom|kłopot w rodzinie lub wyczerpanie;Remont domu|praca nad sobą;Przeprowadzka|duża zmiana życiowa');
W('dom','Jaki był','Duży dom|rosnące możliwości;Mały domek|skromne, ale bezpieczne życie;Pusty dom|samotność;Ciemny dom|smutek, lęk;Jasny dom|spokój ducha;Brudny dom|zaniedbane sprawy;Dom w ogniu|silne emocje w rodzinie;Zalany dom|przytłoczenie uczuciami;Nieznane pokoje w domu|odkrywanie nowych możliwości');
W('dom','Co się działo','Budowanie domu|tworzysz trwałe podstawy;Sprzątanie domu|porządek w myślach;Włamanie do domu|naruszenie granic;Kupno domu|stabilizacja;Sprzedaż domu|rozstanie z dawnym życiem;Zgubienie się we własnym domu|niepewność, kim jesteś');
W('drzwi','Najczęściej','Otwierające się drzwi|nowa szansa;Zamknięte drzwi|bariera lub odrzucenie;Pukanie do drzwi|wiadomość lub odwiedziny;Drzwi bez klamki|sytuacja bez wyjścia;Wiele drzwi|wybór');
W('drzwi','Szczegóły','Wyważone drzwi|ktoś narusza twoje granice;Zamykanie drzwi na klucz|potrzeba ochrony;Drzwi otwarte na oścież|gościnność lub nieostrożność;Złote drzwi|wyjątkowa okazja;Drzwi do piwnicy|zejście w głąb siebie;Brama|ważne przejście w życiu');
W('okno','Najczęściej','Szerokie okno z widokiem|jasna wizja przyszłości;Stłuczona szyba|naruszone poczucie bezpieczeństwa;Brudne okno|zamglone spojrzenie;Mycie okien|klarowanie spraw;Wyglądanie przez okno|czekanie;Ktoś zagląda przez okno|ktoś interesuje się twoim życiem');
W('klucz','Najczęściej','Znaleziony klucz|rozwiązanie problemu;Zgubiony klucz|brak dostępu do czegoś ważnego;Pęk kluczy|wiele możliwości;Złoty klucz|wyjątkowa szansa;Złamany klucz|niewłaściwa metoda;Klucz nie pasuje|szukasz rozwiązania w złym miejscu');
W('schody','Najczęściej','Wchodzenie po schodach|rozwój i ambicje;Schodzenie po schodach|powrót do podstaw lub spadek;Niekończące się schody|wysiłek bez widocznego efektu;Upadek ze schodów|drobna porażka;Kręte schody|okrężna droga do celu;Zepsute schody|niepewne podstawy');
W('winda','Najczęściej','Winda w górę|awans;Winda w dół|zejście w głąb lub spadek;Zacięta winda|zastój;Spadająca winda|utrata kontroli;Winda pełna ludzi|presja otoczenia');
W('lozko','Najczęściej','Czysta pościel|spokój i odpoczynek;Brudna pościel|kłopot w intymności;Puste łóżko|samotność;Obcy w łóżku|zmiana w związku;Łóżko pełne ludzi|brak prywatności;Słanie łóżka|porządkowanie życia osobistego');
W('toaleta-i-lazienka','Najczęściej','Szukanie toalety|brak czasu i miejsca dla siebie;Brudna toaleta|wstyd, nieprzyjemna sprawa;Toaleta bez drzwi|brak prywatności;Zatkana toaleta|tłumione emocje;Kąpiel w wannie|odprężenie;Prysznic|szybkie oczyszczenie');
W('odchody','Najczęściej','Wdepnięcie w odchody|niespodziewany zysk;Ubrudzenie się|ludowo większe pieniądze;Odchody w domu|kłopot w rodzinie, ale z zyskiem;Sprzątanie odchodów|porządkowanie trudnej sprawy;Odchody zwierząt|drobny dochód;Odchody dziecka|troska, która przyniesie radość');
W('piwnica-i-strych','Najczęściej','Ciemna piwnica|lęki zepchnięte na dno;Zejście do piwnicy|zgłębianie siebie;Skarb na strychu|odzyskane talenty;Zagracony strych|nadmiar wspomnień;Zalana piwnica|emocje, których nie widać');
W('kuchnia','Najczęściej','Gotowanie dla bliskich|troska i wspólnota;Przypalone jedzenie|pośpiech;Brudna kuchnia|zaniedbanie siebie;Pełna lodówka|dostatek;Pusta lodówka|poczucie braku;Pieczenie w piekarniku|cierpliwe dojrzewanie planu');
W('telefon','Najczęściej','Telefon od bliskiej osoby|wiadomość;Nie można się dodzwonić|poczucie odcięcia;Zgubiony telefon|lęk przed utratą kontaktu;Rozbity ekran|zakłócone porozumienie;Telefon od zmarłego|tęsknota;Nieodebrane połączenie|przegapiona okazja');
W('list','Najczęściej','Wesoły list|dobre wieści;Nieotwarty list|odkładana sprawa;List miłosny|uczucie;List z urzędu|obowiązek;Pisanie listu|potrzeba wypowiedzenia się;Spalony list|zerwanie z przeszłością');
W('ksiazka','Najczęściej','Czytanie z przyjemnością|rozwój;Niezrozumiała książka|zagubienie;Stara księga|mądrość przodków;Pisanie książki|chęć opowiedzenia swojej historii;Biblioteka|zasób wiedzy, który masz');
W('zegar','Najczęściej','Zegar wybija godzinę|właściwy moment;Zatrzymany zegar|zastój;Zegarek na ręce|kontrola czasu;Zgubiony zegarek|chaos w planach;Zegar biegnie wstecz|tęsknota za przeszłością;Zegar w prezencie|ludowo zła wróżba, dziś przypomnienie o czasie');
W('swieca','Najczęściej','Jasny płomień|nadzieja;Zgasła świeca|wyczerpanie;Zapalanie świecy|modlitwa, intencja;Wiele świec|święto lub pamięć;Znicz na grobie|pamięć o bliskich');
W('noz-i-bron','Najczęściej','Atak nożem|zdrada;Nóż w kuchni|zdecydowanie;Trzymasz broń|potrzeba obrony;Strzelanina|gwałtowna zmiana;Postrzał|nagłe zranienie;Miecz|siła i honor');
W('prezent','Najczęściej','Radosny prezent|docenienie;Niechciany prezent|zobowiązanie;Dawanie prezentu|hojność;Pusty prezent|rozczarowanie;Prezent od zmarłego|błogosławieństwo');

// Szczegółowe znaczenia: natura i pogoda.
W('ogien','Najczęściej','Pożar domu|silne emocje w rodzinie lub wielka przemiana;Ognisko|wspólnota i rozmowa;Ogień w piecu lub kominku|ciepło domu i miłość;Gaszenie ognia|tłumienie emocji lub opanowanie kryzysu;Poparzenie|nauczka po pochopnym działaniu');
W('ogien','Szczegóły','Pożar lasu|niszczące emocje;Pożar w pracy|konflikt zawodowy;Płonące ubranie|wstyd lub namiętność;Ucieczka przed ogniem|unikanie silnych uczuć;Ogień bez dymu|czysta pasja;Gęsty dym|zamęt;Rozpalanie ognia|rozpoczynanie czegoś z zapałem;Popiół|koniec sprawy, nowy początek');
W('deszcz','Najczęściej','Ciepły deszcz|oczyszczenie i wzrost;Ulewa|łzy lub nagłe zmartwienie;Moknięcie|poddanie się emocjom;Deszcz ze słońcem|radość po smutku;Deszcz za oknem|spokojny smutek');
W('burza-i-piorun','Najczęściej','Burza z daleka|oczyszczenie atmosfery;Burza nad głową|narastający konflikt;Piorun uderza w dom|nagła zmiana w rodzinie;Piorun uderza w ciebie|olśnienie lub szok;Grzmot|ostrzeżenie;Ukrywanie się przed burzą|unikanie konfrontacji');
W('snieg','Najczęściej','Świeży biały śnieg|czysty początek;Zamieć|chłód i izolacja;Lepienie bałwana|radość dziecka w tobie;Topniejący śnieg|odwilż w relacji;Śnieg latem|zaskoczenie;Brudny śnieg|rozczarowanie');
W('lod','Najczęściej','Pękający lód|niepewny grunt;Jazda na łyżwach|umiejętność poruszania się w trudnej sytuacji;Wpadnięcie pod lód|nagłe zalanie emocjami;Lód w szklance|chłodny dystans;Sople|zamrożone łzy');
W('slonce','Najczęściej','Jasne słońce|optymizm i powodzenie;Wschód słońca|nowy początek;Zachód słońca|zamknięcie;Zaćmienie|chwilowe zaciemnienie spraw;Upał|wyczerpanie lub namiętność;Dwa słońca|ważny wybór');
W('ksiezyc','Najczęściej','Pełnia|spełnienie;Sierp|nowy początek;Czerwony księżyc|niepokój;Księżyc za chmurami|ukryte uczucia;Księżyc spada|koniec złudzeń;Księżyc w wodzie|marzenia, intuicja');
W('gwiazdy','Najczęściej','Rozgwieżdżone niebo|nadzieja;Spadająca gwiazda|nagły dar;Zachmurzone niebo|brak kierunku;Jedna jasna gwiazda|przewodnik, cel;Gwiazdy spadają|zmiany na świecie lub w tobie');
W('tecza','Najczęściej','Pełna tęcza|pomyślność;Znikająca tęcza|ulotna nadzieja;Podwójna tęcza|podwójne szczęście;Tęcza nad domem|zgoda w rodzinie');
W('wiatr','Najczęściej','Łagodny wiatr|orzeźwienie;Huragan|chaos;Tornado|gwałtowna zmiana;Wiatr porywa rzeczy|utrata kontroli nad sprawami;Wiatr w żagle|pomyślny rozwój');
W('trzesienie-ziemi','Najczęściej','Przetrwanie trzęsienia|odporność;Zawalony budynek|rozpad dawnego porządku;Pękająca ziemia|chwiejne podstawy;Ratowanie innych|ochrona bliskich w kryzysie');
W('drzewo','Najczęściej','Zielone drzewo|zdrowie i rozwój;Uschnięte drzewo|wyczerpanie;Ścięte drzewo|utrata oparcia;Drzewo owocujące|zyski;Wspinanie na drzewo|ambicja;Korzenie|rodzina i przeszłość');
W('drzewo','Szczegóły','Dąb|siła i trwałość;Brzoza|łagodność, smutek;Wierzba|płacz i elastyczność;Sosna lub świerk|wytrwałość;Choinka|rodzinne święto;Drzewo w kwiatach|nadzieja;Spadające liście|przemijanie;Upadek z drzewa|porażka ambicji');
W('las','Najczęściej','Słoneczny las|odpoczynek;Ciemny las|zagubienie;Zgubienie w lesie|kłopot w uczuciach;Polana|chwila wytchnienia;Wyjście z lasu|koniec trudności;Zbieranie w lesie|czerpanie z natury');
W('kwiaty','Najczęściej','Bukiet kwiatów|miłość i docenienie;Zwiędłe kwiaty|przemijające uczucia;Sadzenie kwiatów|nowe uczucie;Zrywanie kwiatów|szczęście, które trzeba uchwycić;Kwiaty na grobie|pamięć');
W('kwiaty','Jakie','Czerwona róża|miłość i namiętność;Biała róża|czyste uczucie;Żółte kwiaty|radość lub zazdrość;Lilia|niewinność, smutek;Tulipan|nowa miłość;Mak|sen, zapomnienie;Słonecznik|radość, wierność;Stokrotka|prostota;Fiołki|skromność');
W('gory','Najczęściej','Zdobyty szczyt|spełnienie ambicji;Wspinaczka|wysiłek;Upadek z góry|przeszkoda przerasta;Widok z góry|szeroka perspektywa;Ośnieżone szczyty|chłodny cel;Urwisko|ryzyko');
W('trawa-i-laka','Najczęściej','Zielona trawa|zdrowie;Kwitnąca łąka|szczęście;Wyschnięta trawa|zmęczenie;Koszenie trawy|zbieranie plonów;Leżenie na trawie|odpoczynek;Dojrzałe zboże|urodzaj');
W('owoce','Najczęściej','Słodkie, dojrzałe owoce|nagroda za trud;Zgniłe owoce|zmarnowana szansa;Zrywanie owoców|zbieranie plonów;Kwaśne owoce|przykrość');
W('owoce','Jakie','Jabłko|pokusa, wiedza, zdrowie;Gruszka|łagodny zysk;Śliwki|przemijająca radość;Wiśnie i czereśnie|flirt;Truskawki|miłość i przyjemność;Maliny|słodka nagroda;Winogrona|obfitość;Cytryna|zazdrość;Pomarańcza|energia, radość;Banan|witalność;Arbuz|płodność, lato');
W('grzyby','Najczęściej','Pełen kosz grzybów|obfitość;Muchomor|fałszywy przyjaciel;Zbieranie grzybów|cierpliwość nagrodzona;Jedzenie grzybów|ryzyko;Borowik|szczęście');
W('kamien','Najczęściej','Kamień w bucie|drobny ciężar;Kamień na sercu|zmartwienie;Rzucanie kamieniami|złość;Kamień szlachetny|cenny dar;Ściana z kamienia|przeszkoda');
W('bloto','Najczęściej','Grzęźnięcie w bagnie|stagnacja;Wyjście z błota|oczyszczenie;Ubłocone ubranie|plotki;Brudne ręce od błota|nieprzyjemna praca, która się opłaci');
W('piasek-i-pustynia','Najczęściej','Ciepły piasek na plaży|odpoczynek;Pustynia bez końca|osamotnienie;Klepsydra|upływ czasu;Ruchome piaski|niepewny grunt;Oaza|ulga po trudnym czasie');

// Szczegółowe znaczenia: woda.
W('woda','Najczęściej','Czysta woda|zdrowie i spokój;Mętna woda|niepokój i chaos emocji;Picie wody|odnowa;Woda w domu|emocje zalewające życie rodzinne;Rozlana woda|ludowo łzy');
W('woda','Szczegóły','Zimna woda|otrzeźwienie;Ciepła woda|ukojenie;Wrząca woda|wzburzone emocje;Wodospad|uwolnienie uczuć;Chodzenie po wodzie|wiara w siebie;Brudna woda w kranie|zatrute relacje;Woda z sufitu|kłopot, który przecieka;Studnia|głębokie źródło sił');
W('morze-i-ocean','Najczęściej','Spokojne morze|wewnętrzny spokój;Wzburzone morze|przeciwności;Wielka fala|przytłaczająca zmiana;Tsunami|emocje grożące zalaniem;Plaża|odpoczynek;Kąpiel w morzu|oczyszczenie');
W('rzeka','Najczęściej','Czysta rzeka|powodzenie;Przeprawa przez rzekę|zmiana etapu;Wezbrana rzeka|zmiany, które porywają;Wpadnięcie do rzeki|nagłe emocje;Most nad rzeką|pomoc w przejściu;Wyschnięta rzeka|wyczerpanie uczuć');
W('jezioro-i-staw','Najczęściej','Czyste jezioro|spokój ducha;Ciemne jezioro|ukryte emocje;Kąpiel w jeziorze|odnowa;Zamarznięte jezioro|zamrożone uczucia;Łódka na jeziorze|spokojny czas');
W('powodz','Najczęściej','Opadająca woda|koniec trudnego okresu;Zalany dom|przytłoczenie;Ucieczka przed powodzią|unikanie emocji;Ratowanie z powodzi|pomoc bliskim w kryzysie;Powódź w mieście|zbiorowy niepokój');
W('toniecie','Najczęściej','Uratowanie się z wody|siła, by wyjść z trudności;Tonięcie bez ratunku|wyczerpanie;Ratujesz tonącego|troska o bliskich;Tonie dziecko|lęk o kogoś bezbronnego;Tonie partner|obawa o związek;Ktoś cię topi|czujesz się tłamszony');
W('plywanie','Najczęściej','Swobodne pływanie|równowaga emocji;Pływanie z trudem|wysiłek, by utrzymać się na powierzchni;Basen|emocje w bezpiecznym miejscu;Nurkowanie|zaglądanie w głąb siebie;Pływanie pod prąd|walka z okolicznościami');
W('kapiel','Najczęściej','Ciepła kąpiel|ulga i odnowa;Kąpiel w brudnej wodzie|nie można się oczyścić;Kąpiel z kimś|bliskość;Kąpiel w rzece|naturalne oczyszczenie;Kąpanie dziecka|troska o nowe');
W('most','Najczęściej','Przejście przez most|udana zmiana;Zawalony most|zerwana relacja;Wąska kładka|ryzykowne przejście;Most nad przepaścią|odwaga w decyzji');
W('statek-i-lodz','Najczęściej','Spokojny rejs|dobra passa;Tonący statek|zagrożony plan;Łódka bez wioseł|bezradność;Sterowanie łodzią|kontrola nad życiem;Statek w porcie|bezpieczna przystań;Jacht|luksus, przyjemność');

// Szczegółowe znaczenia: jedzenie, miejsca, podróże, wydarzenia, pieniądze, sacrum, ubrania, kolory.
W('jedzenie','Najczęściej','Smaczny posiłek z bliskimi|wspólnota;Głód|niezaspokojona potrzeba;Przejedzenie|nadmiar obowiązków;Uczta|świętowanie sukcesu;Zepsute jedzenie|rozczarowanie;Jedzenie w samotności|troski');
W('chleb','Najczęściej','Świeży chleb|dostatek;Spleśniały chleb|obawa o byt;Pieczenie chleba|praca dla rodziny;Krojenie chleba|dzielenie się;Chleb upada na ziemię|ludowo strata, szacunek dla pracy');
W('mieso','Najczęściej','Gotowane mięso|dostatek;Surowe mięso|surowe emocje;Krojenie mięsa|zdecydowanie;Zepsute mięso|zaniedbane zdrowie;Kiełbasa|drobna przyjemność');
W('jajka','Najczęściej','Całe jajka|obietnica nowego;Stłuczone jajka|krucha nadzieja;Pisanki|radość i odrodzenie;Zgniłe jajko|zepsuta sprawa;Jajko z dwoma żółtkami|podwójna szansa;Zbieranie jajek|drobny zysk');
W('ciasto-i-slodycze','Najczęściej','Tort urodzinowy|docenienie;Czekolada|potrzeba przyjemności;Pieczenie ciasta|troska o bliskich;Objadanie się słodyczami|szukanie pocieszenia;Lody|chwila beztroski;Cukierki|drobne pochlebstwa');
W('alkohol','Najczęściej','Toast z bliskimi|świętowanie;Pijaństwo|ucieczka od problemu;Wino czerwone|namiętność;Szampan|sukces;Piwo|codzienny relaks;Pijany partner|utrata zaufania');
W('mleko','Najczęściej','Picie mleka|opieka;Kwaśne mleko|rozczarowanie;Rozlane mleko|drobna strata;Ser|owoc cierpliwości;Masło|dostatek');
W('kawa-i-herbata','Najczęściej','Wspólna kawa|dobra rozmowa;Wylana kawa|zakłócony spokój;Fusy|chęć poznania przyszłości;Gorąca herbata|ukojenie');
W('warzywa','Najczęściej','Zbieranie warzyw|plony pracy;Zgniłe warzywa|zaniedbanie;Cebula|łzy, kolejne warstwy;Czosnek|ochrona;Ziemniaki|prosty dostatek;Ogórki|świeżość;Pomidory|miłość, zdrowie');
W('cmentarz','Najczęściej','Spacer po cmentarzu|pogodzenie z przeszłością;Własny grób|koniec etapu;Świeży grób|niedawna strata;Zapalanie zniczy|pamięć;Kopanie grobu|zamykanie sprawy;Otwarty grób|niedokończona żałoba;Zgubienie się na cmentarzu|lęk przed przemijaniem');
W('kosciol','Najczęściej','Jasny kościół|nadzieja;Zamknięty kościół|poczucie odrzucenia;Msza|wspólnota;Modlitwa w kościele|prośba o pomoc;Zrujnowany kościół|kryzys wiary');
W('sklep-i-zakupy','Najczęściej','Udane zakupy|spełnione pragnienia;Brak pieniędzy przy kasie|poczucie niedostatku;Pusty sklep|niedostatek;Kolejka|cierpliwość;Targ|wymiana, ruch w interesach');
W('hotel','Najczęściej','Luksusowy hotel|nagroda;Brak pokoju|nigdzie nie pasujesz;Zgubienie się w hotelu|tymczasowość męczy;Hotel nad morzem|potrzeba wakacji');
W('wiezienie','Najczęściej','Uwolnienie|odzyskanie wolności;Bycie uwięzionym|zniewolenie przez obowiązki;Odwiedziny w więzieniu|troska o kogoś w trudzie;Ucieczka z więzienia|bunt');
W('miasto-i-ulica','Najczęściej','Piękne miasto|otwartość na ludzi;Puste miasto|wyobcowanie;Nieznane miasto|nowe możliwości;Ruchliwa ulica|zgiełk spraw;Ciemna ulica|lęk');
W('wies-i-ogrod','Najczęściej','Kwitnący ogród|rozwój i szczęście;Zarośnięty ogród|zaniedbane sprawy;Praca w ogrodzie|cierpliwa praca nad sobą;Sad|zbiory;Wieś z dzieciństwa|korzenie');
W('labirynt-i-korytarz','Najczęściej','Światło w tunelu|nadzieja;Ciemny tunel|lęk;Długi korytarz|oczekiwanie;Wiele drzwi w korytarzu|wybór');
W('praca-i-biuro','Najczęściej','Nowa praca|nowe możliwości;Zwolnienie|obawa, nie przepowiednia;Spóźnienie do pracy|przeciążenie;Awans|uznanie;Dawna praca|niedokończone sprawy;Kłótnia w pracy|napięcie w zespole');
W('dom-rodzinny','Najczęściej','Ciepły dom rodzinny|zakorzenienie;Zniszczony dom dzieciństwa|rany z przeszłości;Obcy w domu rodzinnym|zmiany w rodzinie;Powrót do domu rodzinnego|tęsknota');
W('samochod','Najczęściej','Pewna jazda|kontrola i postęp;Brak hamulców|pęd, którego nie da się zatrzymać;Jazda jako pasażer|oddanie decyzji innym;Nowe auto|nowy etap;Kradzież auta|utrata niezależności;Zepsute auto|przeszkoda;Nie można znaleźć auta na parkingu|zagubienie celu;Jazda tyłem|cofanie się');
W('wypadek','Najczęściej','Wyjście bez szwanku|szczęście i ochrona;Wypadek bliskiej osoby|lęk o nią;Sprawca wypadku|poczucie winy;Wypadek na drodze|przestroga przed pośpiechem');
W('pociag','Najczęściej','Wygodna podróż|płynny bieg spraw;Spóźnienie na pociąg|utracona okazja;Zły pociąg|błędny kierunek;Pociąg się wykoleja|plany zboczą z toru;Peron|czekanie na zmianę');
W('samolot','Najczęściej','Spokojny lot|sukces;Katastrofa samolotu|lęk przed porażką;Spóźnienie na samolot|odkładane marzenie;Turbulencje|przejściowe kłopoty;Lotnisko|początek nowego');
W('autobus','Najczęściej','Wygodna jazda|współpraca;Odjeżdżający autobus|stracona okazja;Zatłoczony autobus|presja grupy;Zły autobus|pomyłka w wyborze');
W('rower','Najczęściej','Lekka jazda|harmonia;Upadek z roweru|utrata równowagi;Jazda pod górę|wysiłek;Kradzież roweru|utrata swobody');
W('droga','Najczęściej','Prosta droga|pewność kierunku;Kręta droga|złożona sytuacja;Rozdroże|ważny wybór;Ślepa uliczka|utknięcie;Droga pod górę|wysiłek, który prowadzi do celu;Zablokowana droga|przeszkoda');
W('podroz','Najczęściej','Przyjemna podróż|otwartość;Zgubiony bagaż|obawa przed zmianą;Podróż za granicę|nowe horyzonty;Podróż z bliskimi|wspólny cel;Podróż samotna|samodzielność');
W('walizka-i-bagaz','Najczęściej','Spakowana walizka|gotowość do zmian;Za ciężki bagaż|przeszłość, która ciąży;Zgubiona walizka|zamęt;Pakowanie|przygotowanie');
W('slub','Najczęściej','Własny ślub|ważna zmiana lub zobowiązanie;Cudzy ślub|radość i dobre wieści;Ślub z nieznajomym|połączenie z nową częścią siebie;Ślub z byłym|tęsknota za dawną wersją siebie;Ucieczka sprzed ołtarza|wątpliwości przed decyzją');
W('slub','Szczegóły','Suknia ślubna|nowa rola;Zaręczyny|obietnica;Wesele|świętowanie, ludowo plotki;Odwołany ślub|zmiana planów;Ślub w czerni|smutek lub bunt;Obrączki|wierność;Panna młoda płacze|niepokój przed zmianą');
W('pogrzeb','Najczęściej','Spokojny pogrzeb|zamknięcie rozdziału;Własny pogrzeb|lęk przed zapomnieniem lub koniec etapu;Pogrzeb bliskiej osoby|zmiana w relacji;Pusta trumna|lęk bez podstaw;Pogrzeb nieznajomego|koniec nawyku;Płacz na pogrzebie|uwolnienie żalu');
W('smierc','Najczęściej','Spokojna śmierć|odnowa;Śmierć bliskiej osoby|zmiana w relacji lub lęk o nią;Morderstwo|gwałtowne odcięcie się;Ktoś cię zabija|stłamszenie;Śmierć zwierzęcia|koniec instynktownego nawyku');
W('zdrada','Najczęściej','Partner zdradza|lęk przed utratą;Ty zdradzasz|poczucie winy lub tęsknota za nową energią;Zdrada przyjaciela|zawód;Przyłapanie na zdradzie|odkrycie prawdy');
W('klotnia','Najczęściej','Kłótnia z partnerem|niewypowiedziane pretensje;Kłótnia z rodzicem|potrzeba niezależności;Kłótnia z obcym|wewnętrzny konflikt;Pogodzenie się|dojrzałe porozumienie;Krzyk bez głosu|stłumiona złość');
W('bojka','Najczęściej','Wygrana walka|siła;Bycie bitym|bezbronność;Bicie kogoś|złość szukająca ujścia;Obrona kogoś|lojalność');
W('placz','Najczęściej','Płacz z ulgą|oczyszczenie;Rozpaczliwy płacz|smutek wymaga uwagi;Ktoś płacze|empatia;Płacz dziecka|zaniedbana potrzeba');
W('smiech-i-radosc','Najczęściej','Szczery śmiech|lekkość;Wyśmiewanie|lęk przed oceną;Śmiech z bliskimi|bliskość');
W('taniec','Najczęściej','Lekki taniec|radość życia;Taniec z partnerem|harmonia w związku;Taniec z nieznajomym|nowa znajomość;Potykanie się w tańcu|brak zgrania;Bal|świętowanie');
W('wojna','Najczęściej','Koniec wojny|wewnętrzny pokój;Ucieczka przed wojną|zagrożenie;Wybuch|nagłe uwolnienie emocji;Żołnierz|dyscyplina;Bombardowanie|przytłoczenie');
W('rozwod-i-rozstanie','Najczęściej','Spokojne rozstanie|gotowość do zamknięcia;Bolesne rozstanie|lęk przed odrzuceniem;Rozwód rodziców|dawne rany;Własny rozwód|potrzeba zmiany w związku');
W('urodziny-i-swieta','Najczęściej','Wigilia|rodzina i pojednanie;Własne urodziny|nowy etap;Nikt nie przyszedł|lęk przed samotnością;Wielkanoc|odrodzenie;Sylwester|zamknięcie roku, nowe plany');
W('przeprowadzka','Najczęściej','Radosna przeprowadzka|gotowość na nowe;Chaotyczna przeprowadzka|lęk przed zmianą;Powrót do starego mieszkania|tęsknota');
W('zgubienie-rzeczy','Najczęściej','Zgubiony portfel|tożsamość i bezpieczeństwo;Zgubione klucze|brak dostępu;Zgubiona obrączka|wątpliwości co do związku;Zgubione dziecko|troska;Odnalezienie|odzyskany spokój');
W('pieniadze','Najczęściej','Znalezienie pieniędzy|niespodziewana szansa;Zgubienie pieniędzy|lęk przed stratą;Liczenie pieniędzy|kontrola;Dawanie pieniędzy|hojność losu;Pożyczanie|zależność lub zaufanie');
W('pieniadze','Szczegóły','Banknoty|ludowo zysk;Dużo pieniędzy|poczucie mocy;Fałszywe pieniądze|złudzenie;Kradzież pieniędzy|wykorzystanie;Pieniądze od zmarłego|dziedzictwo, wsparcie');
W('monety','Najczęściej','Błyszczące monety|drobne radości;Rozsypane monety|drobne straty;Złote monety|zysk;Zbieranie monet|cierpliwe oszczędzanie');
W('zloto','Najczęściej','Znalezienie złota|zysk;Fałszywe złoto|rozczarowanie;Złoty łańcuch|więź lub zależność;Sztabki złota|stabilność');
W('portfel','Najczęściej','Pełen portfel|bezpieczeństwo;Pusty portfel|niedostatek;Kradzież portfela|naruszenie tożsamości;Znaleziony cudzy portfel|uczciwość na próbie');
W('wygrana-i-loteria','Najczęściej','Wygrana w lotto|marzenie o zmianie losu;Przegrana|lęk przed ryzykiem;Zdrapka|drobne szczęście;Kasyno|ryzyko');
W('bank-i-dlug','Najczęściej','Spłacony dług|ulga;Rosnący dług|przytłaczające zobowiązania;Kredyt|zobowiązanie na lata;Komornik|lęk przed konsekwencjami');
W('aniol','Najczęściej','Anioł obok|ochrona;Anioł mówi|ważna wiadomość;Anioł zasmucony|wyrzut sumienia;Skrzydła|wolność duchowa');
W('diabel','Najczęściej','Pokonanie diabła|siła charakteru;Rozmowa z diabłem|walka z pokusą;Diabeł w domu|kłótnia;Pakt z diabłem|kompromis, którego żałujesz');
W('bog-i-modlitwa','Najczęściej','Spokojna modlitwa|ukojenie;Modlitwa w rozpaczy|bezradność;Widzenie świętej postaci|łaska i ochrona;Różaniec|prośba o wsparcie');
W('krzyz','Najczęściej','Krzyż w świetle|wiara;Ciężki krzyż|brzemię;Złoty krzyżyk|ochrona;Złamany krzyż|kryzys wiary');
W('duch','Najczęściej','Przyjazny duch|pocieszenie;Straszący duch|lęk przed przeszłością;Duch bliskiej osoby|tęsknota;Nawiedzony dom|nierozwiązane sprawy rodzinne');
W('czarownica-i-magia','Najczęściej','Dobra magia|wiara we własne moce;Klątwa|poczucie, że los nie sprzyja;Wróżka|ciekawość przyszłości;Czarownica|zawiść w otoczeniu;Zaklęcie|wpływ słów');
W('ubranie','Najczęściej','Nowe ubranie|nowa rola;Podarte ubranie|zranione poczucie wartości;Za ciasne ubranie|rola, z której wyrastasz;Brudne ubranie|plotki;Przebieranie się|zmiana wizerunku;Cudze ubranie|życie cudzym życiem');
W('suknia-i-sukienka','Najczęściej','Suknia ślubna|nowa rola;Czarna suknia|elegancja lub żałoba;Czerwona sukienka|namiętność;Podarta suknia|rozczarowanie;Przymierzanie sukni|wybór drogi');
W('buty','Najczęściej','Nowe buty|nowa droga;Zgubione buty|dyskomfort sytuacji;Za ciasne buty|ograniczenie;Dziurawe buty|kłopot finansowy;Szpilki|pewność siebie;Bez butów|bezbronność');
W('pierscionek-i-obraczka','Najczęściej','Otrzymanie pierścionka|obietnica;Zgubiona obrączka|obawa o związek;Pęknięty pierścionek|kryzys;Pierścionek z diamentem|trwałe uczucie;Zdejmowanie obrączki|chęć wolności');
W('bizuteria','Najczęściej','Lśniące klejnoty|poczucie wartości;Zgubiona biżuteria|utracona okazja;Perły|łzy lub mądrość;Diament|niezniszczalna wartość;Naszyjnik|więź;Kolczyki|słuchanie rad');
W('kapelusz-i-nakrycie-glowy','Najczęściej','Korona|sukces;Zgubiony kapelusz|utrata pozycji;Welon|tajemnica lub ślub;Czapka|ochrona myśli');
W('torebka','Najczęściej','Pełna torebka|przygotowanie;Zgubiona torebka|obawa o tożsamość;Kradzież torebki|naruszenie prywatności');
W('kolor-bialy','Najczęściej','Białe ubranie|czystość;Biały pokój|pustka lub spokój;Białe kwiaty|niewinność');
W('kolor-czarny','Najczęściej','Czarne ubranie|żałoba lub elegancja;Czarne zwierzę|lęk, tajemnica;Czarny pokój|nieznane');
W('kolor-czerwony','Najczęściej','Czerwone ubranie|namiętność;Czerwone niebo|ostrzeżenie;Czerwone kwiaty|miłość');
W('kolor-zielony','Najczęściej','Zielone pole|nadzieja;Zielone ubranie|odnowa;Zielone światło|zgoda na działanie');
W('kolor-niebieski','Najczęściej','Niebieskie niebo|spokój;Niebieska woda|harmonia;Niebieskie ubranie|zaufanie');
W('kolor-zolty','Najczęściej','Żółte kwiaty|radość lub zazdrość;Żółte światło|ostrożność;Żółte ubranie|optymizm');
W('liczby','Najczęściej','Liczba trzy|pełnia, rodzina;Liczba siedem|szczęście;Liczba trzynaście|przesąd lub przełom;Data|ważna rocznica;Liczby na tablicy|zadanie do rozwiązania');

domknij();
