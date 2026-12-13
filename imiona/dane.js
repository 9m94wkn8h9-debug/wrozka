// Imiennik: dane imion. Wszystkie opisy autorskie (platform.expert). Daty imienin: tradycyjny polski kalendarz imienin (fakty).
// N(imię, płeć k/m, pochodzenie, znaczenie, etymologia, 'zdrobnienia|…', wołacz, 'imieniny D.M|…', 'odpowiedniki|…', charakter, miłość, praca, popularność 1–4)
// popularność: 1 modne dziś wśród dzieci, 2 popularne od pokoleń, 3 typowe dla pokolenia rodziców i dziadków, 4 rzadsze
var I = { imiona: [], POCH: {
  hebr: 'hebrajskie', gr: 'greckie', lac: 'łacińskie', germ: 'germańskie', slow: 'słowiańskie', aram: 'aramejskie', celt: 'celtyckie',
  pers: 'perskie', ang: 'angielskie', skand: 'skandynawskie', wl: 'włoskie', fr: 'francuskie', ros: 'rosyjskie', lit: 'litewskie', egip: 'egipskie',
  bask: 'baskijskie', wsp: 'współczesne' } };
function N(n, p, po, zn, et, zd, wo, im, in_, ch, mi, pr, pop) {
  var z = zd ? zd.split('|').filter(function (x, i, a) { return x !== n && a.indexOf(x) === i; }) : [];
  I.imiona.push({ n: n, p: p, po: po, zn: zn, et: et, zd: z, wo: wo, im: im ? im.split('|') : [], in: in_ ? in_.split('|') : [], ch: ch, mi: mi, pr: pr, pop: pop || 2 });
}

N('Anna','k','hebr','łaska, wdzięk','Od hebrajskiego Channah, czyli „łaska, przychylność”. Jedno z najstarszych imion chrześcijańskich, noszone przez babkę Jezusa.','Ania|Anka|Anusia|Aneczka|Andzia|Hania','Anno','26.7|10.1|9.6','Anne (fr.)|Ann (ang.)|Anna (niem., wł.)|Ana (hiszp.)|Anja (ros.)|Annika (szw.)',
 'Spokojna siła i rozsądek. Anna rzadko krzyczy, a jednak to jej zdanie zostaje zapamiętane. Ceni ład, dotrzymuje słowa i ma wyczucie, kiedy pomóc, a kiedy się wycofać.',
 'Kocha wiernie i praktycznie: troską, gotowym obiadem, pamięcią o drobiazgach. Potrzebuje partnera, na którym można polegać.',
 'Dobrze odnajduje się tam, gdzie liczy się zaufanie: w edukacji, medycynie, administracji i finansach.', 2);
N('Maria','k','hebr','ukochana, pani (znaczenie sporne)','Od hebrajskiego Miriam. Znaczenie nie jest pewne: tłumaczy się je jako „ukochana”, „pani” albo „wytrwała”. W Polsce przez wieki imię szczególnie szanowane ze względu na Matkę Bożą.','Marysia|Maryśka|Marysieńka|Mania|Marynia|Mery','Mario','15.8|12.9|8.12|2.2|25.3','Mary (ang.)|Marie (fr.)|María (hiszp.)|Maria (wł.)|Maria, Mia (niem.)|Maja (skand.)',
 'Ciepło i odpowiedzialność w jednym. Maria potrafi być łagodna i stanowcza naraz; jest opiekunką rodziny i przyjaciół, ale ma też w sobie dumę i godność.',
 'W miłości oddana i opiekuńcza. Ważne, żeby nie zapominała o sobie i dawała się też rozpieszczać.',
 'Sprawdza się w zawodach z misją: opieka, nauczanie, pomoc ludziom, organizacje społeczne, sztuka sakralna i muzyka.', 2);
N('Katarzyna','k','gr','czysta','Od greckiego Aikaterine. Już w starożytności łączono je ze słowem katharos, czyli „czysta”.','Kasia|Kaśka|Kasieńka|Kate|Kaja','Katarzyno','25.11|30.4|9.3','Catherine (fr.)|Katherine, Kate (ang.)|Katharina (niem.)|Caterina (wł.)|Catalina (hiszp.)|Jekaterina (ros.)',
 'Bystra, ambitna i niezależna. Katarzyna szybko myśli, mówi wprost i nie lubi, gdy ktoś decyduje za nią. Pod energiczną powierzchnią kryje się wrażliwość, którą pokazuje tylko najbliższym.',
 'Szuka partnera, który dotrzyma jej kroku i nie będzie próbował jej zmieniać. Ceni szczerość ponad romantyczne gesty.',
 'Dobrze czuje się w roli liderki: zarządzanie, prawo, sprzedaż, media, własna firma.', 2);
N('Małgorzata','k','gr','perła','Od greckiego margarites, czyli „perła”. Przez łacinę trafiło do całej Europy, a w Polsce zyskało wiele czułych zdrobnień.','Gosia|Małgosia|Gośka|Małgośka|Gosieńka|Margo','Małgorzato','20.7|16.11|22.2|10.6','Margaret, Maggie (ang.)|Marguerite (fr.)|Margarete, Grete (niem.)|Margherita (wł.)|Margarita (hiszp.)',
 'Jak perła: piękno, które powstaje latami. Małgorzata jest cierpliwa, pracowita i lojalna. Lubi mieć wszystko dopięte, a jej poczucie humoru zaskakuje tych, którzy znają ją tylko z pracy.',
 'Kocha stabilnie i na długo. Potrzebuje poczucia bezpieczeństwa i drobnych dowodów pamięci.',
 'Odnajduje się w pracy wymagającej staranności: księgowość, logistyka, medycyna, zarządzanie biurem, rękodzieło.', 3);
N('Agnieszka','k','gr','czysta, święta','Od greckiego hagne, czyli „czysta, czcigodna”. Łacińskie agnus („baranek”) dodało mu znaczenia łagodności.','Aga|Agusia|Agnisia|Jagusia|Agi','Agnieszko','21.1|6.3|20.4','Agnes (ang., niem.)|Agnès (fr.)|Agnese (wł.)|Inés (hiszp.)|Agnieszka (pol.)',
 'Łagodna z wierzchu, twarda w środku. Agnieszka ma silne wartości i trudno ją przekonać do czegoś, co uważa za niesłuszne. Jest empatyczna, dobrze słucha i pamięta, co kto mówił.',
 'W związku szuka głębi i szczerości. Dla bliskiej osoby potrafi wiele poświęcić, ale nie znosi gier i niedomówień.',
 'Pasują do niej zawody z ludźmi i ideą: psychologia, edukacja, praca społeczna, projektowanie, pisanie.', 3);
N('Barbara','k','gr','cudzoziemka','Od greckiego barbaros, czyli „obca, mówiąca niezrozumiale”. Święta Barbara jest patronką górników, a jej dzień zapowiada zimę.','Basia|Baśka|Basieńka|Barbi|Barbórka','Barbaro','4.12','Barbara (ang., niem., wł.)|Barbe (fr.)|Bárbara (hiszp.)|Warwara (ros.)',
 'Odważna i niezależna. Barbara ma w sobie coś z odkrywczyni: nie boi się iść własną drogą, nawet jeśli inni pukają się w czoło. Jest konkretna, gościnna i wytrwała.',
 'Kocha z pasją, ale potrzebuje swobody. Partner musi zaakceptować, że ma ona własne zdanie.',
 'Sprawdza się tam, gdzie trzeba odwagi i odporności: przemysł, inżynieria, medycyna ratunkowa, turystyka, handel.', 3);
N('Ewa','k','hebr','życie, dająca życie','Od hebrajskiego Chawwa, które wiąże się ze słowem „żyć”. W Biblii Ewa jest pierwszą kobietą, matką wszystkich żyjących.','Ewka|Ewunia|Ewcia|Ewusia|Ewunieczka','Ewo','24.12|13.3','Eve (ang.)|Ève (fr.)|Eva (niem., wł., hiszp.)|Jewa (ros.)',
 'Pełna życia i ciekawości. Ewa lubi próbować nowych rzeczy, łatwo nawiązuje kontakty i wnosi ruch tam, gdzie zrobiło się nudno. Bywa impulsywna, ale szybko wraca do równowagi.',
 'Kocha zmysłowo i z humorem. Potrzebuje partnera, z którym da się rozmawiać i śmiać.',
 'Dobrze czuje się w pracy z ludźmi i tworzeniu: marketing, gastronomia, moda, opieka zdrowotna, sztuka.', 2);
N('Krystyna','k','lac','chrześcijanka','Od łacińskiego Christina, czyli „należąca do Chrystusa, chrześcijanka”.','Krysia|Kryśka|Krysieńka|Tina|Krystynka','Krystyno','24.7|13.3|5.12','Christine (fr., niem.)|Christina, Kristin (ang.)|Cristina (wł., hiszp.)|Kristina (skand.)',
 'Zorganizowana i serdeczna. Krystyna ma talent do łączenia ludzi: to ona pamięta o urodzinach i organizuje spotkania. Jest wierna zasadom i lubi tradycję.',
 'W miłości spokojna i oddana; ceni wspólne rytuały i rodzinne święta.',
 'Pasują do niej zawody wymagające odpowiedzialności: edukacja, administracja, opieka, handel.', 3);
N('Elżbieta','k','hebr','Bóg jest przysięgą','Od hebrajskiego Eliszewa, czyli „mój Bóg jest przysięgą”. Imię królowych: polskich, węgierskich i angielskich.','Ela|Elka|Elunia|Eliza|Beta|Elżunia','Elżbieto','19.11|5.11|4.7|8.7','Elizabeth, Beth (ang.)|Élisabeth (fr.)|Elisabeth, Elsa (niem.)|Elisabetta (wł.)|Isabel (hiszp.)',
 'Godność i wewnętrzna siła. Elżbieta ma naturalny autorytet: nie musi podnosić głosu, żeby ją słuchano. Jest rzetelna, opiekuńcza i ma doskonałą pamięć do ludzi.',
 'W związku stała i oddana; potrzebuje szacunku i partnerstwa, a nie podporządkowania.',
 'Odnajduje się w pracy z odpowiedzialnością: zarządzanie, medycyna, prawo, edukacja, dyplomacja.', 3);
N('Zofia','k','gr','mądrość','Od greckiego sophia, czyli „mądrość”. Od kilku lat jedno z najczęściej wybieranych imion dla dziewczynek w Polsce.','Zosia|Zośka|Zocha|Zosieńka|Zuzia|Sofi','Zofio','15.5|30.9|18.9','Sophie (fr., niem.)|Sophia (ang.)|Sofia (wł., skand.)|Sofía (hiszp.)|Sofja (ros.)',
 'Mądra nie tylko z nazwy. Zofia obserwuje, zanim się odezwie, i często widzi więcej niż inni. Łączy rozsądek z czułością, a jej rady są trafne i spokojne.',
 'Kocha dojrzale: z cierpliwością i rozmową. Potrzebuje partnera, który ją rozumie, nie tylko podziwia.',
 'Dobrze czuje się tam, gdzie liczy się wiedza: nauka, medycyna, prawo, psychologia, edukacja, literatura.', 1);
N('Magdalena','k','hebr','z Magdali','Od przydomka Marii z Magdali, miasta nad Jeziorem Galilejskim. Nazwa miasta pochodzi od słowa migdal, czyli „wieża”.','Magda|Madzia|Magdusia|Madzienka|Lena','Magdaleno','22.7|29.5|27.5','Madeleine (fr.)|Magdalene, Madeline (ang.)|Magdalena (niem., hiszp.)|Maddalena (wł.)',
 'Wrażliwa, twórcza i bardzo lojalna. Magdalena czuje mocniej niż inni i ma intuicję do ludzi. Potrafi wybaczać, ale nie zapomina, kto stał przy niej w trudnym momencie.',
 'Kocha całym sercem i oczekuje tego samego. Ceni bliskość, rozmowy do późna i szczerość.',
 'Pasują do niej zawody twórcze i opiekuńcze: sztuka, projektowanie, psychologia, pielęgniarstwo, kosmetologia.', 2);
N('Joanna','k','hebr','Bóg jest łaskawy','Żeńska forma imienia Jan, od hebrajskiego Jochanan, czyli „Bóg jest łaskawy”.','Asia|Aśka|Joasia|Asieńka|Jo','Joanno','30.5|24.5|4.2|12.12','Joan, Joanna (ang.)|Jeanne (fr.)|Johanna (niem.)|Giovanna (wł.)|Juana (hiszp.)',
 'Pogodna, energiczna i odważna. Joanna nie boi się wyzwań i potrafi pociągnąć innych za sobą. Jest szczera, czasem aż za bardzo, ale zawsze w dobrej wierze.',
 'W miłości wesoła i lojalna. Potrzebuje partnera, który będzie też jej przyjacielem.',
 'Dobrze odnajduje się w pracy z ludźmi i w działaniu: marketing, HR, dziennikarstwo, organizacja wydarzeń, sport.', 2);
N('Aleksandra','k','gr','obrończyni ludzi','Od greckiego Aleksandros: alexein, czyli „bronić”, i aner, czyli „człowiek, mąż”.','Ola|Ala|Olka|Oleńka|Sasza|Alex','Aleksandro','18.5','Alexandra (ang., niem., fr.)|Alessandra (wł.)|Alejandra (hiszp.)|Aleksandra, Sasza (ros.)',
 'Silna, ambitna i lojalna. Aleksandra wie, czego chce, i potrafi o to zawalczyć. Staje w obronie słabszych i nie toleruje niesprawiedliwości. Ma też w sobie dużo ciepła dla swoich.',
 'Kocha intensywnie i z oddaniem. Szuka partnera równego sobie, a nie kogoś, kim trzeba się opiekować.',
 'Pasują do niej role przywódcze: zarządzanie, prawo, polityka, medycyna, sport, przedsiębiorczość.', 2);
N('Monika','k','gr','jedyna (znaczenie niepewne)','Pochodzenie nie jest pewne. Łączy się je z greckim monos, czyli „jedyna”, albo z łacińskim monere, „napominać, doradzać”. Święta Monika była matką świętego Augustyna.','Monia|Moniczka|Mona|Nika','Moniko','27.8|4.5','Monica (ang., wł.)|Monique (fr.)|Monika (niem.)|Mónica (hiszp.)',
 'Wytrwała i oddana. Monika nie poddaje się łatwo: gdy w coś wierzy, potrafi czekać i działać latami. Jest troskliwa, dobra w rozmowie i ma talent do rozwiązywania konfliktów.',
 'Kocha głęboko i cierpliwie; zależy jej na wspólnych planach i bliskości rodziny.',
 'Dobrze odnajduje się jako doradczyni: psychologia, mediacje, edukacja, sprzedaż, finanse.', 3);
N('Teresa','k','gr','żniwiarka (znaczenie niepewne)','Pochodzenie niepewne. Wiąże się je z greckim therizein, czyli „żąć”, albo z wyspą Thera. Rozsławiły je święte: Teresa z Ávili i Teresa od Dzieciątka Jezus.','Tereska|Terenia|Tesia|Resia','Tereso','15.10|3.10','Theresa, Tessa (ang.)|Thérèse (fr.)|Theresia, Resi (niem.)|Teresa (wł., hiszp.)',
 'Pracowita i pełna wiary w sens tego, co robi. Teresa łączy praktyczność z duchowością: zrobi to, co trzeba, i jeszcze pocieszy innych. Ma mocne poczucie obowiązku.',
 'W miłości wierna i ofiarna; ceni bezpieczeństwo i szacunek.',
 'Pasują do niej zawody z misją: opieka, medycyna, edukacja, praca w organizacjach pomocowych.', 3);
N('Danuta','k','lit','dana (od Boga), znaczenie ludowe','Imię znane z litewskiego dworu: tak ochrzczono córkę księcia Kiejstuta, Annę Danutę. Rozsławił je Henryk Sienkiewicz w „Krzyżakach”. Znaczenie „dana” jest tylko ludowym skojarzeniem.','Danka|Danusia|Danuśka|Dana','Danuto','3.1|16.2|24.6|1.10','Danuta (lit.)|Dana (czes., słow.)',
 'Delikatna z wyglądu, wytrwała w środku. Danuta jest serdeczna, rodzinna i wierna, ma też romantyczną duszę. Lubi spokój i nie znosi konfliktów.',
 'Kocha czule i z oddaniem; marzy o miłości jak z powieści i potrafi o nią dbać.',
 'Dobrze czuje się w edukacji, opiece, bibliotekach i pracy biurowej.', 3);
N('Natalia','k','lac','urodzona w Boże Narodzenie','Od łacińskiego natalis (dies), czyli „dzień narodzin”, szczególnie dzień Bożego Narodzenia.','Nata|Natka|Nati|Natalka|Tala|Natasza','Natalio','27.7|1.12','Natalie (ang., niem.)|Nathalie (fr.)|Natalia (wł., hiszp.)|Natalja, Natasza (ros.)',
 'Radosna, ciepła i towarzyska. Natalia wnosi światło do każdego towarzystwa i umie podnieść innych na duchu. Jest też ambitna i ma swój plan, którego się trzyma.',
 'W miłości romantyczna i hojna. Potrzebuje czułości i wspólnych przygód.',
 'Pasują do niej zawody z ludźmi i estetyką: media, moda, marketing, turystyka, psychologia.', 2);
N('Karolina','k','germ','wolna, dzielna','Żeńska forma imienia Karol, od germańskiego karl, czyli „mężczyzna, wolny człowiek”.','Karolcia|Karolinka|Lina|Karo|Kara','Karolino','17.7|18.11|9.5','Caroline (ang., fr., niem.)|Carolina (wł., hiszp.)|Karolina (skand.)',
 'Pełna wdzięku i inicjatywy. Karolina ma swój styl i zdanie, ale jest przy tym dyplomatyczna. Lubi piękno, porządek i ludzi z klasą.',
 'Kocha z wyczuciem i elegancją; ceni partnera, który o nią zabiega i dotrzymuje słowa.',
 'Odnajduje się w zawodach łączących gust i organizację: projektowanie, PR, prawo, finanse, branża beauty.', 2);
N('Marta','k','aram','pani, gospodyni','Od aramejskiego Marta, czyli „pani domu, gospodyni”. W Ewangelii Marta z Betanii gości Jezusa w swoim domu.','Martusia|Martunia|Martusieńka|Marti','Marto','29.7','Martha (ang., niem.)|Marthe (fr.)|Marta (wł., hiszp., skand.)',
 'Praktyczna, zaradna i gościnna. Marta wie, jak zorganizować rzeczy, żeby działały. Jest szczera, nie lubi pozorów i potrafi zadbać o wszystkich wokół.',
 'W miłości opiekuńcza i lojalna; najlepiej czuje się w domu pełnym ludzi.',
 'Pasują do niej zawody wymagające organizacji: gastronomia, hotelarstwo, logistyka, zarządzanie, medycyna.', 2);
N('Beata','k','lac','szczęśliwa, błogosławiona','Od łacińskiego beata, czyli „szczęśliwa, błogosławiona”.','Beatka|Beti|Becia|Beatrycze','Beato','8.3|6.9|22.12','Beate (niem.)|Beata (wł., szw.)|Béatrice (fr.)|Beatriz (hiszp.)',
 'Optymistka z ciepłym poczuciem humoru. Beata potrafi cieszyć się drobiazgami i zarażać tym innych. Jest otwarta i życzliwa, choć nie da sobą pomiatać.',
 'W miłości pogodna i oddana; ceni wspólne chwile bardziej niż prezenty.',
 'Dobrze odnajduje się w handlu, obsłudze klienta, kosmetologii, edukacji i opiece.', 3);
N('Dorota','k','gr','dar Boga','Od greckiego Dorothea: doron, czyli „dar”, i theos, czyli „Bóg”.','Dorotka|Dora|Dorcia|Dosia|Dota','Doroto','6.2|25.6','Dorothy (ang.)|Dorothée (fr.)|Dorothea (niem.)|Dorotea (wł., hiszp.)',
 'Ciepła, inteligentna i zdolna. Dorota ma wiele talentów i chętnie się nimi dzieli. Potrafi być stanowcza, gdy trzeba, ale z natury jest dobra i życzliwa.',
 'W miłości wierna i troskliwa; lubi tworzyć przytulny dom.',
 'Pasują do niej zawody z wiedzą i ludźmi: edukacja, medycyna, bankowość, ogrodnictwo, rękodzieło.', 3);
N('Halina','k','gr','spokój, cisza (znaczenie niepewne)','Pochodzenie niepewne. Najczęściej wiąże się je z greckim galene, czyli „spokój morza, cisza”. Bardzo popularne w Polsce w XX wieku.','Hala|Halinka|Halusia|Halszka','Halino','1.7|24.8','Galina (ros.)|Halina (czes., ukr.)',
 'Spokojna i zrównoważona. Halina wnosi do domu ład i ciszę, ma też dużo cierpliwości dla innych. Jest wierna przyjaciołom i tradycji.',
 'W miłości łagodna i oddana; potrzebuje stabilności i ciepła.',
 'Dobrze sprawdza się w edukacji, księgowości, opiece i administracji.', 3);
N('Jadwiga','k','germ','walcząca','Od germańskiego Hadwig: hadu i wig, oba znaczą „walka”. Imię świętej Jadwigi Śląskiej i królowej Jadwigi Andegaweńskiej.','Jadzia|Iga|Jaga|Jadwisia|Wiga','Jadwigo','16.10','Hedwig (niem.)|Edwige (fr.)|Hedvig (skand.)|Eduvigis (hiszp.)',
 'Silna i dobra jednocześnie. Jadwiga ma w sobie spokojną odwagę: potrafi podjąć trudną decyzję i nieść odpowiedzialność za innych. Jest hojna i pobożna w najlepszym sensie: pomaga bez rozgłosu.',
 'W miłości wierna i dojrzała; ceni wspólne wartości i lojalność.',
 'Pasują do niej zawody z odpowiedzialnością: medycyna, prawo, zarządzanie, działalność społeczna.', 3);
N('Janina','k','hebr','Bóg jest łaskawy','Polska żeńska forma imienia Jan (hebr. Jochanan, „Bóg jest łaskawy”). Popularna szczególnie w pierwszej połowie XX wieku.','Janka|Jasia|Janeczka|Ninka|Nina','Janino','12.6','Jeannine (fr.)|Janina (lit.)|Jeanine (ang.)',
 'Pracowita, uczciwa i życzliwa. Janina jest osobą, na której opiera się rodzina. Ma dobre serce i zdrowy rozsądek.',
 'W miłości wierna i troskliwa; potrzebuje poczucia, że jest doceniana.',
 'Odnajduje się w edukacji, rolnictwie, opiece i administracji.', 3);
N('Julia','k','lac','z rodu Juliuszów','Od rzymskiego rodu Juliuszów. Ludowo tłumaczy się je jako „młoda, pełna młodzieńczej energii”. Rozsławiła je szekspirowska Julia.','Julka|Jula|Julcia|Julisia|Juls','Julio','22.5|16.4|27.7|10.12','Julia, Julie (ang.)|Julie (fr.)|Julia (niem., hiszp.)|Giulia (wł.)|Julija (ros.)',
 'Romantyczna, pełna pasji i ciekawości świata. Julia żyje intensywnie, szybko się zapala i szybko działa. Ma artystyczną duszę i dużo uroku.',
 'W miłości namiętna i szczera; czeka na wielkie uczucie i potrafi o nie walczyć.',
 'Pasują do niej zawody twórcze i z ludźmi: aktorstwo, media, projektowanie, marketing, turystyka.', 1);
N('Irena','k','gr','pokój','Od greckiego eirene, czyli „pokój”. Eirene była grecką boginią pokoju.','Irka|Irenka|Ira|Irusia|Renia','Ireno','5.4|20.10|18.9','Irene (ang., niem., wł.)|Irène (fr.)|Irene (hiszp.)|Irina (ros.)',
 'Łagodna, rozsądna i pogodna. Irena ma dar wprowadzania spokoju tam, gdzie jest napięcie. Jest dobrą przyjaciółką i cierpliwą słuchaczką.',
 'W miłości ciepła i stała; nie lubi kłótni, woli rozmowę.',
 'Sprawdza się w mediacjach, edukacji, opiece zdrowotnej i pracy biurowej.', 3);
N('Grażyna','k','lit','piękna','Od litewskiego gražus, czyli „piękny”. Imię stworzył Adam Mickiewicz dla bohaterki poematu „Grażyna” (1823).','Grażynka|Grażka|Grażusia','Grażyno','1.4|26.7|9.9','Gražina (lit.)',
 'Dzielna i dumna jak bohaterka Mickiewicza. Grażyna ma silny charakter, poczucie honoru i dużo energii. Potrafi być bardzo dobrą organizatorką.',
 'W miłości lojalna i zaangażowana; ceni szacunek i wierność.',
 'Odnajduje się w zarządzaniu, handlu, edukacji i administracji.', 3);
N('Jolanta','k','gr','fiołek','Prawdopodobnie od greckiego ion („fiołek”) i anthos („kwiat”), przez średniowieczne Violante.','Jola|Jolka|Jolusia|Jolcia','Jolanto','15.6|17.12','Yolanda (ang., hiszp.)|Yolande (fr.)|Jolanda (wł., niem.)',
 'Elegancka, wrażliwa i towarzyska. Jolanta lubi piękne rzeczy i dobre maniery. Jest dyplomatką, która umie powiedzieć trudną rzecz z wdziękiem.',
 'W miłości czuła i romantyczna; lubi być adorowana.',
 'Pasują do niej zawody z estetyką i kontaktem: handel, kosmetologia, edukacja, turystyka.', 3);
N('Iwona','k','germ','cis (drzewo)','Żeńska forma francuskiego Yves, od germańskiego iv, czyli „cis”. Drzewo cisowe kojarzono z wytrzymałością.','Iwonka|Iwcia|Iwa|Iwi','Iwono','23.5|27.10','Yvonne (fr., ang., niem.)|Ivonne (hiszp.)|Ivona (czes.)',
 'Wytrzymała jak cis i pełna energii. Iwona jest konkretna, zaradna i lubi mieć sprawy pod kontrolą. Szybko się uczy i nie boi się zmian.',
 'W miłości wymagająca, ale bardzo lojalna; szuka partnera z charakterem.',
 'Sprawdza się w sprzedaży, finansach, zarządzaniu i usługach.', 3);
N('Paulina','k','lac','mała, skromna','Od łacińskiego paulus, czyli „mały, skromny” (przez imię Paweł).','Paula|Paulinka|Pola|Pati|Linka','Paulino','6.6|26.5|22.6','Pauline (fr., niem., ang.)|Paolina (wł.)|Paulina (hiszp.)',
 'Skromna z nazwy, ale nie z możliwości. Paulina jest inteligentna, ciepła i ma dobre wyczucie ludzi. Lubi pomagać i często jest powiernicą przyjaciół.',
 'W miłości subtelna i wierna; ceni rozmowę i poczucie, że jest rozumiana.',
 'Pasują do niej zawody pomocowe i kreatywne: psychologia, pielęgniarstwo, grafika, edukacja.', 2);
N('Justyna','k','lac','sprawiedliwa','Od łacińskiego iustus, czyli „sprawiedliwy”.','Justynka|Justa|Tyna|Justi','Justyno','7.10|26.9','Justine (fr., ang.)|Justina (niem., hiszp.)|Giustina (wł.)',
 'Uczciwa i zasadnicza. Justyna ma silne poczucie sprawiedliwości i nie boi się go bronić. Jest rzetelna, pracowita i lojalna wobec przyjaciół.',
 'W miłości szczera i wierna; nie znosi kłamstwa.',
 'Odnajduje się w prawie, administracji, finansach, edukacji i kontroli jakości.', 3);
N('Bożena','k','slow','boża, obdarzona przez Boga','Imię słowiańskie, utworzone od słowa „bóg”, czyli „boża, obdarzona przez Boga”. Popularne w Czechach i w Polsce.','Bożenka|Bożka|Bożusia','Bożeno','13.3|20.6','Božena (czes., słow.)',
 'Pogodna, życzliwa i rodzinna. Bożena ma dobre serce i dużo cierpliwości. Lubi dom pełen gości i rozmów.',
 'W miłości oddana i czuła; daje bliskim poczucie bezpieczeństwa.',
 'Sprawdza się w handlu, gastronomii, opiece i edukacji.', 3);
N('Urszula','k','lac','niedźwiadek','Od łacińskiego ursula, czyli „mała niedźwiedzica”.','Ula|Ulka|Urszulka|Ulcia|Uleńka','Urszulo','21.10','Ursula (ang., niem.)|Ursule (fr.)|Orsola (wł.)|Úrsula (hiszp.)',
 'Silna i opiekuńcza jak niedźwiedzica. Urszula broni swoich bliskich i umie postawić na swoim. Ma też ciepłe, wesołe usposobienie.',
 'W miłości opiekuńcza i namiętna; ceni wierność i szczerość.',
 'Pasują do niej zawody wymagające siły charakteru: medycyna, edukacja, zarządzanie, rzemiosło.', 3);
N('Renata','k','lac','odrodzona','Od łacińskiego renata, czyli „narodzona na nowo”.','Renia|Renatka|Rena|Rentia','Renato','12.11','Renate (niem.)|Renée (fr.)|Renata (wł., hiszp.)',
 'Pełna energii i zdolna do odrodzenia po trudnych chwilach. Renata szybko się podnosi i umie zacząć od nowa. Jest towarzyska i bezpośrednia.',
 'W miłości żywiołowa i szczera; potrzebuje partnera, który da jej przestrzeń.',
 'Odnajduje się w sprzedaży, zdrowiu, urodzie i edukacji.', 3);
N('Agata','k','gr','dobra','Od greckiego agathe, czyli „dobra”. Święta Agata jest patronką chroniącą przed ogniem.','Agatka|Aga|Gatka|Agi','Agato','5.2','Agatha (ang., niem.)|Agathe (fr.)|Agata (wł.)|Águeda (hiszp.)',
 'Dobra i wyrozumiała, ale z charakterem. Agata ma dystans i poczucie humoru, potrafi też zdecydowanie bronić swoich granic. Jest wierną przyjaciółką.',
 'W miłości ciepła, lojalna i spokojna.',
 'Pasują do niej zawody z wiedzą i empatią: nauka, medycyna, psychologia, edytorstwo.', 2);
N('Hanna','k','hebr','łaska','Hebrajski wariant imienia Anna (Channah, „łaska”). Od kilku lat bardzo modne wśród młodych rodziców.','Hania|Hanka|Haneczka|Hanusia','Hanno','26.7|5.1|18.10','Hannah (ang.)|Hanna (niem., skand.)|Hanne (duń.)|Ana (hiszp.)',
 'Pełna wdzięku, ciepła i życzliwości. Hanna łatwo zjednuje sobie ludzi i ma w sobie łagodną pewność siebie. Lubi naturę, ład i bliskość.',
 'W miłości czuła i wierna; ceni szczerą rozmowę i spokojny dom.',
 'Odnajduje się w edukacji, medycynie, sztuce i pracy z dziećmi.', 1);
N('Helena','k','gr','jaśniejąca','Od greckiego, wiązane ze słowem hele, czyli „blask, światło pochodni”. Helena Trojańska była symbolem piękna.','Hela|Helenka|Lena|Lenka|Helusia','Heleno','18.8|22.5|13.8','Helen, Ellen (ang.)|Hélène (fr.)|Helene (niem.)|Elena (wł., hiszp.)|Jelena (ros.)',
 'Promienna i pełna godności. Helena przyciąga uwagę nie hałasem, tylko spokojnym blaskiem. Jest inteligentna, ambitna i ma klasę.',
 'W miłości wymagająca i wierna; potrzebuje partnera, który ją podziwia i szanuje.',
 'Pasują do niej zawody reprezentacyjne i twórcze: dyplomacja, sztuka, architektura, medycyna.', 1);
N('Sylwia','k','lac','leśna','Od łacińskiego silva, czyli „las”. Rea Sylwia była w legendzie matką Romulusa i Remusa.','Sylwka|Sylwunia|Sylwcia|Sisi','Sylwio','3.11|9.7','Sylvia (ang., niem.)|Sylvie (fr.)|Silvia (wł., hiszp.)',
 'Niezależna i bliska naturze. Sylwia potrzebuje przestrzeni i swobody, ma też w sobie tajemniczość. Jest wrażliwa na piękno i szczera w uczuciach.',
 'W miłości namiętna, ale potrzebuje wolności; nie znosi zazdrości.',
 'Odnajduje się w ochronie środowiska, sztuce, turystyce, kosmetologii i fotografii.', 3);
N('Patrycja','k','lac','szlachetnie urodzona','Od łacińskiego patricia, czyli „patrycjuszka, szlachetnie urodzona”.','Pati|Patka|Patrysia|Pat|Trysia','Patrycjo','28.8','Patricia (ang., fr., hiszp.)|Patrizia (wł.)',
 'Elegancka i pewna siebie. Patrycja ma wyczucie stylu i wie, jak się zaprezentować. Jest ambitna, lojalna i potrafi być bardzo zabawna.',
 'W miłości wymagająca, ale oddana; ceni klasę i szacunek.',
 'Pasują do niej PR, prawo, moda, sprzedaż i zarządzanie.', 3);
N('Izabela','k','hebr','Bóg jest przysięgą','Hiszpańska i portugalska forma imienia Elżbieta (Isabel). Do Polski trafiło przez dwory królewskie.','Iza|Izka|Izunia|Bela|Isa','Izabelo','14.7|4.1|16.3|3.9','Isabel (hiszp., ang.)|Isabelle (fr.)|Isabella (wł., niem.)',
 'Pełna klasy i temperamentu. Izabela łączy elegancję z energią, lubi wyzwania i ma romantyczną duszę. Jest hojna dla przyjaciół.',
 'W miłości namiętna i lojalna; lubi być zdobywana.',
 'Odnajduje się w sztuce, modzie, prawie, turystyce i medycynie.', 2);
N('Weronika','k','gr','niosąca zwycięstwo','Od greckiego Berenike, czyli „niosąca zwycięstwo”. Ludowo łączono je z łacińskim vera icon, „prawdziwy wizerunek”, od chusty świętej Weroniki.','Wera|Werka|Weronisia|Nika|Wercia','Weroniko','4.2|12.7|9.7','Veronica (ang., wł.)|Véronique (fr.)|Veronika (niem.)|Verónica (hiszp.)',
 'Wrażliwa, współczująca i odważna. Weronika nie boi się podejść do kogoś, kto cierpi. Ma artystyczną duszę i dobrą pamięć do twarzy.',
 'W miłości czuła i oddana; potrzebuje bliskości i szczerości.',
 'Pasują do niej medycyna, psychologia, fotografia, sztuka i praca z dziećmi.', 2);
N('Ewelina','k','germ','znaczenie niepewne, często łączone z Ewą (życie)','Pochodzenie niepewne: z normańskiego Aveline (germańskie) albo jako rozwinięcie imienia Ewa. W Polsce popularne od lat 80.','Ewelinka|Ewela|Ewa|Lina','Ewelino','26.5|24.12','Evelyn (ang.)|Eveline (fr., niem.)|Evelina (wł.)',
 'Subtelna, uczuciowa i pomysłowa. Ewelina ma w sobie romantyzm i wdzięk, a przy tym jest dobrą organizatorką. Lubi piękno i harmonię.',
 'W miłości romantyczna i wierna; liczy na czułość i drobne gesty.',
 'Odnajduje się w branży beauty, projektowaniu, edukacji i sprzedaży.', 3);
N('Emilia','k','lac','gorliwa','Od rzymskiego rodu Emiliuszów, łączonego z łacińskim aemulus, czyli „gorliwy, współzawodniczący”.','Emilka|Emi|Mila|Emcia|Emiś','Emilio','24.6|23.5|30.6|19.8','Emily (ang.)|Émilie (fr.)|Emilia (niem., wł.)|Emilia (hiszp.)',
 'Pracowita, ciekawa świata i życzliwa. Emilia lubi się uczyć i robić rzeczy porządnie. Jest dobrą przyjaciółką i ma subtelne poczucie humoru.',
 'W miłości czuła i lojalna; ceni partnerstwo i rozmowę.',
 'Pasują do niej nauka, literatura, medycyna, projektowanie i edukacja.', 1);
N('Wiktoria','k','lac','zwycięstwo','Od łacińskiego victoria, czyli „zwycięstwo”. Victoria była rzymską boginią zwycięstwa.','Wiki|Wika|Wiktoryjka|Tosia|Wikcia','Wiktorio','23.12|29.3|20.5|8.11','Victoria (ang., hiszp.)|Victoire (fr.)|Viktoria (niem.)|Vittoria (wł.)',
 'Zwyciężczyni z natury. Wiktoria jest ambitna, pewna siebie i nie lubi przegrywać. Potrafi zmobilizować siebie i innych, a sukces dzieli z bliskimi.',
 'W miłości zdecydowana i namiętna; szuka partnera, który dorówna jej energii.',
 'Odnajduje się w sporcie, biznesie, prawie, polityce i mediach.', 1);
N('Martyna','k','lac','poświęcona Marsowi','Żeńska forma imienia Marcin, od łacińskiego Martinus, czyli „należący do Marsa, wojowniczy”.','Martynka|Marti|Tynka|Martysia','Martyno','30.1','Martina (ang., niem., wł., hiszp.)|Martine (fr.)',
 'Energiczna i odważna. Martyna lubi działanie, sport i wyzwania. Jest szczera, czasem bezkompromisowa, ale bardzo lojalna.',
 'W miłości żywiołowa i oddana; ceni wspólne pasje.',
 'Pasują do niej sport, ratownictwo, sprzedaż, inżynieria i media.', 2);
N('Gabriela','k','hebr','Bóg jest moją siłą','Żeńska forma imienia Gabriel, od hebrajskiego Gawri’el, czyli „Bóg jest moją siłą”.','Gabrysia|Gabi|Ela|Gabrysieńka','Gabrielo','8.2|23.4|6.11|18.11','Gabrielle (fr.)|Gabriella (ang., wł.)|Gabriele (niem.)|Gabriela (hiszp.)',
 'Pogodna i komunikatywna jak archanioł, od którego pochodzi imię. Gabriela umie przekazywać wieści i łączyć ludzi. Jest kreatywna i pełna nadziei.',
 'W miłości ciepła i szczera; potrzebuje rozmowy i wspólnego śmiechu.',
 'Odnajduje się w mediach, edukacji, muzyce, komunikacji i turystyce.', 2);
N('Dominika','k','lac','należąca do Pana','Od łacińskiego dominicus, czyli „należący do Pana (Boga)”, także „urodzona w niedzielę”.','Domi|Dominisia|Domcia|Nika','Dominiko','6.7|6.6','Dominique (fr.)|Dominica (wł.)|Dominika (niem.)|Domínica (hiszp.)',
 'Pewna siebie i zdecydowana. Dominika lubi prowadzić i wie, jak motywować innych. Jest towarzyska, ma dużo energii i dobry gust.',
 'W miłości namiętna i lojalna; potrzebuje partnera z silnym charakterem.',
 'Pasują do niej zarządzanie, sprzedaż, prawo, sport i media.', 2);
N('Kinga','k','germ','walcząca za ród','Węgierskie zdrobnienie imienia Kunegunda (germ. kuni, „ród”, i gund, „walka”). Święta Kinga, żona Bolesława Wstydliwego, jest patronką górników solnych.','Kinia|Kingusia|Kinguś','Kingo','24.7|3.3','Kinga (węg.)|Kunigunde (niem.)|Cunegonda (wł.)',
 'Silna, wierna i szlachetna. Kinga ma w sobie spokojną determinację i hojność. Potrafi zadbać o wspólne dobro, nie zabiegając o poklask.',
 'W miłości wierna i opiekuńcza; ceni zaufanie.',
 'Odnajduje się w medycynie, edukacji, działalności społecznej i finansach.', 2);
N('Alicja','k','germ','szlachetna','Od starofrancuskiego Aalis, skrótu germańskiego Adalheidis: adal, czyli „szlachetny”, i heid, „rodzaj, natura”. Rozsławiła je „Alicja w Krainie Czarów”.','Ala|Alka|Ali|Alusia|Lusia','Alicjo','23.6|18.4|21.6','Alice (ang., fr.)|Alicia (hiszp.)|Alice (wł.)|Alice, Alissa (niem.)',
 'Ciekawa świata i pełna wyobraźni. Alicja zadaje pytania, których inni boją się zadać, i nie przyjmuje rzeczy na wiarę. Jest szlachetna i życzliwa.',
 'W miłości marzycielska, ale szczera; potrzebuje partnera, który nie zgasi jej ciekawości.',
 'Pasują do niej nauka, literatura, projektowanie, IT i podróże.', 1);
N('Zuzanna','k','hebr','lilia','Od hebrajskiego Szoszanna, czyli „lilia”. Od lat w czołówce imion nadawanych dziewczynkom w Polsce.','Zuzia|Zuza|Zuzka|Zuzanka|Zuzu','Zuzanno','11.8|24.5|19.9','Susan, Susanna (ang.)|Suzanne (fr.)|Susanne (niem.)|Susanna (wł.)|Susana (hiszp.)',
 'Delikatna jak lilia, ale z charakterem. Zuzanna jest pogodna, otwarta i lubi ludzi. Ma w sobie świeżość i naturalność, które przyciągają innych.',
 'W miłości czuła i szczera; ceni lojalność i bliskość.',
 'Odnajduje się w sztuce, edukacji, medycynie, mediach i pracy z naturą.', 1);
N('Maja','k','gr','matka, karmicielka','Od imienia greckiej bogini Mai, matki Hermesa, a także rzymskiej bogini wiosny, od której pochodzi nazwa maja. W Skandynawii także zdrobnienie od Marii.','Majka|Majeczka|Majunia|Majusia','Maju','9.4','Maya (ang.)|Maïa (fr.)|Maja (niem., skand.)|Maia (wł.)',
 'Radosna, wiosenna i pełna energii. Maja łatwo się zaprzyjaźnia, lubi ruch, przyrodę i nowe miejsca. Ma w sobie też dużo czułości.',
 'W miłości spontaniczna i oddana; ceni wolność i wspólne przygody.',
 'Pasują do niej zawody twórcze i z ludźmi: sztuka, turystyka, edukacja, ogrodnictwo, weterynaria.', 1);
N('Lena','k','gr','jaśniejąca','Samodzielne imię, które powstało jako skrót od Heleny lub Magdaleny. Od kilku lat bardzo popularne.','Lenka|Lenusia|Leneczka|Lenia','Leno','10.11|18.8','Lena (niem., skand., wł.)|Léna (fr.)|Lena (ang.)',
 'Promienna i ciepła, ale też rozsądna. Lena ma dobry kontakt z ludźmi i łagodną pewność siebie. Lubi prostotę i szczerość.',
 'W miłości wierna i czuła; potrzebuje spokoju i zaufania.',
 'Odnajduje się w medycynie, edukacji, sztuce i psychologii.', 1);
N('Oliwia','k','lac','oliwka','Od łacińskiego oliva, czyli „oliwka”, symbol pokoju. Rozsławiła je bohaterka „Wieczoru Trzech Króli” Szekspira.','Oliwka|Oli|Liwia|Liwka','Oliwio','5.3','Olivia (ang., hiszp., wł.)|Olivia (niem.)|Olivie (fr.)',
 'Spokojna, harmonijna i elegancka. Oliwia umie łagodzić spory i dbać o atmosferę. Jest inteligentna i ma swoją wewnętrzną równowagę.',
 'W miłości łagodna i stała; ceni harmonię i szacunek.',
 'Pasują do niej dyplomacja, psychologia, projektowanie wnętrz, prawo i kultura.', 1);
N('Amelia','k','germ','pracowita','Od germańskiego amal, czyli „trud, praca”. Imię często nadawane w rodzinach królewskich.','Amelka|Mela|Mila|Ami|Amcia','Amelio','30.3','Amelia (ang., hiszp., wł.)|Amélie (fr.)|Amalia (niem.)',
 'Pracowita i pełna uroku. Amelia ma w sobie i dziewczęcą lekkość, i dużą wytrwałość. Lubi doprowadzać sprawy do końca i cieszyć się efektem.',
 'W miłości romantyczna i wierna; potrzebuje drobnych gestów i uwagi.',
 'Odnajduje się w sztuce, projektowaniu, medycynie, edukacji i rzemiośle.', 1);
N('Laura','k','lac','uwieńczona laurem','Od łacińskiego laurus, czyli „wawrzyn, laur”, symbol zwycięstwa i sławy. Laura była muzą Petrarki.','Laurka|Lala|Lori|Laurcia','Lauro','17.6','Laura (ang., niem., wł., hiszp.)|Laure (fr.)',
 'Twórcza, ambitna i pełna klasy. Laura lubi sukces i potrafi na niego zapracować. Ma artystyczną wrażliwość i swój styl.',
 'W miłości romantyczna i wymagająca; ceni poezję codzienności.',
 'Pasują do niej sztuka, literatura, moda, media i prawo.', 1);
N('Pola','k','gr','od Apolonii','Samodzielne imię, które powstało jako zdrobnienie od Apolonii (od greckiego boga Apollina) albo od Pauliny. Popularne w ostatnich latach.','Polka|Polcia|Polusia|Polinka','Polu','9.2','Paula (ang., niem.)|Apolline (fr.)|Apollonia (wł.)',
 'Żywiołowa, radosna i artystyczna. Pola ma dużo wyobraźni i lubi błyszczeć w towarzystwie. Jest też szczera i lojalna.',
 'W miłości spontaniczna i ciepła; ceni zabawę i bliskość.',
 'Odnajduje się w sztuce, aktorstwie, muzyce, edukacji i modzie.', 1);
N('Nikola','k','gr','zwycięstwo ludu','Żeńska forma imienia Mikołaj, od greckiego Nikolaos: nike, „zwycięstwo”, i laos, „lud”.','Nika|Niki|Nikolka|Nikusia','Nikolo','1.11|6.12','Nicole (ang., fr.)|Nicola (wł., niem.)|Nicolasa (hiszp.)',
 'Energiczna, niezależna i ambitna. Nikola lubi wygrywać i ma w sobie dużo determinacji. Jest bezpośrednia i dobrze czuje się w grupie.',
 'W miłości żywiołowa i lojalna; potrzebuje partnera, który da jej swobodę.',
 'Pasują do niej sport, biznes, media, sprzedaż i IT.', 1);
N('Kamila','k','lac','szlachetnie urodzona służka','Od łacińskiego camilla. Tak nazywano dziewczęta szlachetnego rodu, które pomagały przy obrzędach.','Kama|Kamilka|Kamcia|Mila','Kamilo','31.5|16.9','Camilla (ang., wł.)|Camille (fr.)|Kamilla (niem.)|Camila (hiszp.)',
 'Subtelna, staranna i bystra. Kamila lubi porządek i piękno, a przy tym ma w sobie dużo empatii. Nie lubi być w centrum uwagi, ale zawsze jest zauważona.',
 'W miłości wierna i troskliwa; ceni czułość i spokój.',
 'Odnajduje się w medycynie, kosmetologii, administracji, sztuce i edukacji.', 2);
N('Klaudia','k','lac','z rodu Klaudiuszów','Od rzymskiego rodu Klaudiuszów. Nazwa rodu wiąże się z łacińskim claudus, czyli „kulejący”.','Klaudzia|Klaudusia|Klau|Dia','Klaudio','20.3|18.5|7.8','Claudia (ang., niem., wł., hiszp.)|Claude, Claudie (fr.)',
 'Pewna siebie, towarzyska i bystra. Klaudia lubi być w ruchu, poznawać ludzi i próbować nowych rzeczy. Jest szczera i ma silną wolę.',
 'W miłości namiętna i bezpośrednia; nie znosi niedomówień.',
 'Pasują do niej sprzedaż, PR, moda, turystyka i usługi.', 2);
N('Daria','k','pers','posiadająca dobro','Od perskiego imienia Darajawausz (Dariusz), czyli „ten, kto posiada dobro”.','Darka|Daryjka|Dari|Dasza','Dario','25.10|22.9','Daria (ang., wł., niem.)|Darja (ros.)|Daria (hiszp.)',
 'Pewna siebie i zaradna. Daria ma dobre wyczucie biznesu i ludzi. Jest hojna, ale nie naiwna; lubi wiedzieć, na czym stoi.',
 'W miłości lojalna i zaangażowana; ceni stabilność i szczerość.',
 'Odnajduje się w finansach, handlu, zarządzaniu, prawie i nieruchomościach.', 2);
N('Alina','k','germ','szlachetna (znaczenie niepewne)','Pochodzenie niejednoznaczne: jako skrót od Adeliny (germ. adal, „szlachetny”) albo jako wariant Haliny.','Ala|Alinka|Alusia|Lina','Alino','16.6|16.12','Aline (fr., ang.)|Alina (niem., wł., hiszp.)',
 'Łagodna, wrażliwa i elegancka. Alina ma w sobie spokój i delikatność, a jednocześnie wie, czego chce. Jest dobrą słuchaczką.',
 'W miłości czuła i wierna; potrzebuje bezpieczeństwa.',
 'Pasują do niej edukacja, opieka, sztuka i administracja.', 3);
N('Wanda','k','slow','legendarna królowa','Imię legendarnej córki Kraka, która według podania „nie chciała Niemca”. Pochodzenie niepewne, łączone m.in. z nazwą Wandalów.','Wandzia|Wandeczka|Wandka','Wando','23.6|26.1','Wanda (niem., ang.)|Vanda (czes., wł.)',
 'Dumna, niezależna i patriotyczna. Wanda ma mocne zasady i nie daje się łatwo przekonać. Jest wierna i odważna.',
 'W miłości wymagająca i lojalna; nie zwiąże się z byle kim.',
 'Odnajduje się w edukacji, kulturze, administracji i medycynie.', 3);

N('Stanisława','k','slow','stała w sławie','Żeńska forma imienia Stanisław, od słowiańskich „stani” (stać się, utrwalić) i „sława”.','Stasia|Staśka|Stasieńka|Sława','Stanisławo','5.8|8.5','Stanislava (czes.)|Stanisława (pol.)',
 'Wytrwała, zasadnicza i bardzo rodzinna. Stanisława jest filarem domu: zaradna, gospodarna i silna. Ma ciepłe serce schowane za stanowczością.',
 'W miłości wierna i stała jak skała; ceni szacunek i pracowitość.',
 'Odnajduje się w rolnictwie, edukacji, opiece i administracji.', 3);
N('Lucyna','k','lac','świetlista','Od łacińskiego lux, czyli „światło”, przez imię Lucjan.','Lucia|Lusia|Lucynka|Luśka','Lucyno','30.6|17.10|26.10','Lucienne (fr.)|Luciana (wł., hiszp.)',
 'Pogodna i jasna jak jej imię. Lucyna rozjaśnia ludziom dzień rozmową i uśmiechem. Jest praktyczna i lubi pomagać.',
 'W miłości ciepła i oddana; ceni czułość.',
 'Pasują do niej edukacja, handel, opieka zdrowotna i usługi.', 3);
N('Mirosława','k','slow','sławiąca pokój','Imię słowiańskie: „mir” (pokój, świat) i „sława”.','Mirka|Mira|Mirusia|Sława','Mirosławo','26.7','Miroslava (czes., słow.)|Miroslawa (niem.)',
 'Spokojna, dyplomatyczna i życzliwa. Mirosława ma talent do łagodzenia konfliktów i budowania zgody. Jest pracowita i rzetelna.',
 'W miłości spokojna i wierna; nie lubi dramatów.',
 'Odnajduje się w administracji, edukacji, mediacjach i finansach.', 3);
N('Edyta','k','ang','bogata w walce','Od staroangielskiego Eadgyth: ead, czyli „bogactwo, szczęście”, i gyth, czyli „walka”.','Edytka|Edzia|Dyta|Edi','Edyto','16.9|9.8|5.12','Edith (ang., fr., niem.)|Edita (czes., hiszp.)',
 'Silna, inteligentna i niezależna. Edyta ma własne zdanie i potrafi go bronić z klasą. Jest wierna przyjaciołom i odważna w działaniu.',
 'W miłości namiętna, ale dumna; potrzebuje szacunku.',
 'Pasują do niej media, muzyka, prawo, zarządzanie i nauka.', 3);
N('Aneta','k','hebr','łaska','Francuskie zdrobnienie imienia Anna (Annette), dziś imię samodzielne.','Anetka|Neta|Netka|Ania','Aneto','16.6|17.7','Annette (fr., niem., ang.)|Anetta (wł.)',
 'Energiczna, towarzyska i bezpośrednia. Aneta lubi działać szybko i nie boi się wyzwań. Ma dobre serce i silne poczucie lojalności.',
 'W miłości szczera i oddana; ceni zabawę i bliskość.',
 'Odnajduje się w handlu, urodzie, turystyce i obsłudze klienta.', 3);
N('Marzena','k','hebr','od Marii (polskie imię)','Polskie imię utworzone od Marii lub od słowiańskiej Marzanny. Popularne od lat 70.','Marzenka|Marzusia|Marza','Marzeno','26.4','Marzena (pol.)',
 'Marzycielka z praktycznym zacięciem. Marzena ma plany i umie je realizować krok po kroku. Jest ciepła, lojalna i wrażliwa.',
 'W miłości romantyczna i wierna; marzy o spokojnym domu.',
 'Pasują do niej edukacja, administracja, handel i opieka.', 3);
N('Wioletta','k','lac','fiołek','Od łacińskiego viola, czyli „fiołek”.','Wiola|Wiolka|Wioletka|Wiolcia','Wioletto','29.10','Violet (ang.)|Violette (fr.)|Violetta (wł., niem.)|Violeta (hiszp.)',
 'Subtelna i artystyczna. Wioletta ma wyczucie piękna i dużą wrażliwość. Lubi otaczać się harmonią i ludźmi o dobrym sercu.',
 'W miłości romantyczna i czuła.',
 'Odnajduje się w kosmetologii, florystyce, modzie, sztuce i edukacji.', 3);
N('Anita','k','hebr','łaska','Hiszpańskie zdrobnienie imienia Anna, dziś samodzielne imię.','Anitka|Nita|Ania','Anito','26.7|17.8|24.8','Anita (hiszp., wł., niem., ang.)',
 'Pełna temperamentu, ciepła i optymizmu. Anita lubi życie towarzyskie, taniec i dobre jedzenie. Jest szczera i hojna.',
 'W miłości namiętna i lojalna.',
 'Pasują do niej usługi, gastronomia, turystyka, sprzedaż i sztuka.', 3);
N('Angelika','k','gr','anielska','Od greckiego angelos, czyli „posłaniec, anioł”.','Angela|Andzia|Gela|Angie','Angeliko','26.5|6.12','Angelica (ang., wł.)|Angélique (fr.)|Angelika (niem.)|Angélica (hiszp.)',
 'Delikatna z wyglądu, zdecydowana w działaniu. Angelika ma dobre serce i wyczucie piękna, ale potrafi też walczyć o swoje.',
 'W miłości czuła i oddana; marzy o wielkim uczuciu.',
 'Odnajduje się w urodzie, opiece, medycynie i sztuce.', 2);
N('Aniela','k','gr','anielska','Od greckiego angelos, czyli „anioł”, przez łacińskie Angela. Imię wraca do mody.','Anielka|Nela|Niela|Ela','Anielo','31.5|27.1|4.1','Angela (ang., niem., wł.)|Angèle (fr.)|Ángela (hiszp.)',
 'Łagodna, dobra i wyrozumiała. Aniela ma w sobie spokój, który koi innych. Jest też uparta, gdy chodzi o to, co słuszne.',
 'W miłości wierna i czuła.',
 'Pasują do niej opieka, edukacja, medycyna i sztuka.', 1);
N('Milena','k','slow','miła','Imię słowiańskie, od słowa „miły”, czyli „miła, droga”. Popularne w Czechach, Serbii i Polsce.','Milenka|Mila|Milcia|Lena','Mileno','24.1|24.5','Milena (czes., serb., niem., wł.)',
 'Miła, wrażliwa i bardzo lubiana. Milena ma talent do relacji i łatwo zjednuje sobie ludzi. Ma też w sobie artystyczną nutę.',
 'W miłości czuła i szczera; potrzebuje bliskości.',
 'Odnajduje się w sztuce, edukacji, psychologii i komunikacji.', 2);
N('Adrianna','k','lac','z Hadrii','Od łacińskiego Hadrianus, czyli „pochodzący z Hadrii”, miasta, od którego pochodzi nazwa Adriatyku.','Ada|Adrianka|Ania|Dziunia','Adrianno','8.9|27.8|17.6','Adrianne, Adriana (ang.)|Adrienne (fr.)|Adriana (wł., hiszp.)',
 'Niezależna, ambitna i pełna wdzięku. Adrianna wie, czego chce, i potrafi to osiągnąć. Jest też dobrą i lojalną przyjaciółką.',
 'W miłości pewna siebie i namiętna.',
 'Pasują do niej prawo, biznes, media, projektowanie i medycyna.', 2);
N('Michalina','k','hebr','któż jak Bóg','Żeńska forma imienia Michał, od hebrajskiego Micha’el, czyli „któż jak Bóg”.','Misia|Michasia|Michalinka|Lina','Michalino','19.6|29.9|24.8','Michelle (fr., ang.)|Michela (wł.)|Micaela (hiszp.)',
 'Odważna, energiczna i radosna. Michalina łączy siłę z dziewczęcym wdziękiem i lubi stawiać czoła wyzwaniom.',
 'W miłości wierna i opiekuńcza.',
 'Odnajduje się w sporcie, medycynie, edukacji i biznesie.', 1);
N('Antonina','k','lac','z rodu Antoniuszów','Od rzymskiego rodu Antoniuszów. Ludowo tłumaczy się je jako „kwitnąca” lub „bezcenna”. Imię wróciło do mody.','Tosia|Tośka|Antosia|Nina|Tonia','Antonino','12.6|3.5|1.3','Antonia (ang., niem., wł., hiszp.)|Antoinette (fr.)',
 'Ciepła, rezolutna i dowcipna. Antonina ma dużo energii i poczucie humoru, łatwo zjednuje sobie ludzi. Jest też rozsądna i zaradna.',
 'W miłości oddana i wesoła; ceni wspólne śmiechy.',
 'Pasują do niej edukacja, sztuka, gastronomia, medycyna i przedsiębiorczość.', 1);
N('Liliana','k','lac','lilia','Od łacińskiego lilium, czyli „lilia”, symbol niewinności.','Lilka|Lila|Lili|Liluś','Liliano','14.2','Lillian (ang.)|Liliane (fr.)|Liliana (wł., hiszp.)',
 'Delikatna, elegancka i marzycielska. Liliana ma artystyczną duszę i wyczucie stylu. Jest wrażliwa i dobrze rozumie innych.',
 'W miłości romantyczna i wierna.',
 'Odnajduje się w sztuce, modzie, florystyce i psychologii.', 2);
N('Nina','k','ros','od Antoniny lub Janiny','Samodzielne imię, które powstało jako skrót od Antoniny lub Janiny. Święta Nina (Nino) jest patronką Gruzji.','Ninka|Ninusia|Nineczka','Nino','14.1','Nina (ang., niem., wł., hiszp., ros.)',
 'Pogodna, bezpośrednia i pełna wdzięku. Nina ma lekkość i odwagę, by być sobą. Lubi muzykę, ruch i ludzi.',
 'W miłości spontaniczna i szczera.',
 'Pasują do niej sztuka, taniec, edukacja, media i turystyka.', 1);
N('Iga','k','germ','walcząca','Zdrobnienie od Jadwigi, dziś samodzielne imię. Rozsławiła je w ostatnich latach tenisistka Iga Świątek.','Igusia|Igunia|Igi','Igo','16.10','Hedwig (niem.)|Iga (pol.)',
 'Ambitna, skupiona i silna psychicznie. Iga ma w sobie spokojną determinację i potrafi długo pracować na sukces. Jest skromna i lojalna.',
 'W miłości wierna i zaangażowana; ceni wsparcie w realizacji marzeń.',
 'Odnajduje się w sporcie, nauce, medycynie i zarządzaniu.', 1);
N('Marianna','k','hebr','Maria i Anna','Połączenie imion Maria i Anna; także żeńska forma łacińskiego Marianus. Wróciło do mody.','Marysia|Mania|Ania|Marianka','Marianno','26.5|2.6','Marianne (fr., niem., ang.)|Marianna (wł.)|Mariana (hiszp.)',
 'Ciepła, rodzinna i spokojna. Marianna łączy łagodność Anny z siłą Marii. Ma klasę i dobre serce.',
 'W miłości wierna i troskliwa.',
 'Pasują do niej edukacja, opieka, sztuka i literatura.', 1);
N('Jagoda','k','slow','jagoda','Imię słowiańskie od nazwy owocu. Bywa też zdrobnieniem od Jadwigi.','Jagódka|Jaga|Jagusia|Goda','Jagodo','2.7','Jagoda (serb., chorw.)',
 'Naturalna, słodka i bezpośrednia. Jagoda kocha przyrodę i prostotę. Jest radosna i ma w sobie dziecięcą ciekawość.',
 'W miłości czuła i lojalna.',
 'Odnajduje się w ogrodnictwie, sztuce, gastronomii i edukacji.', 2);
N('Celina','k','lac','niebiańska','Od łacińskiego caelum, czyli „niebo”.','Cela|Celinka|Lina|Celka','Celino','21.10','Céline (fr.)|Celina (hiszp., wł.)',
 'Subtelna i marzycielska, z praktycznym zmysłem. Celina ma talent do tworzenia nastroju i miłej atmosfery.',
 'W miłości romantyczna i wierna.',
 'Odnajduje się w sztuce, muzyce, edukacji i usługach.', 3);
N('Wiesława','k','slow','najsławniejsza','Imię słowiańskie: „więcej” (wie-) i „sława”, czyli „bardziej sławna”.','Wiesia|Wiesieńka|Sława','Wiesławo','22.5','Václava (czes.)|Wiesława (pol.)',
 'Pracowita i zaradna. Wiesława ma praktyczny umysł i dobre serce. Jest lojalna i gościnna.',
 'W miłości stała i oddana.',
 'Pasują do niej administracja, handel, edukacja i opieka.', 3);
N('Regina','k','lac','królowa','Od łacińskiego regina, czyli „królowa”.','Renia|Reginka|Gina','Regino','7.9|17.3','Regina (ang., niem., wł., hiszp.)|Reine (fr.)',
 'Królewska w postawie. Regina ma godność, klasę i silną wolę. Lubi porządek i ład w życiu.',
 'W miłości wymagająca i wierna; chce być traktowana z szacunkiem.',
 'Odnajduje się w zarządzaniu, prawie, edukacji i sztuce.', 3);
N('Róża','k','lac','róża','Od łacińskiego rosa, czyli „róża”, symbol miłości.','Różyczka|Rózia|Rózka|Rosa','Różo','23.8|7.5','Rose (ang., fr.)|Rosa (wł., hiszp., niem.)',
 'Piękna i z kolcami. Róża ma w sobie urok i delikatność, ale potrafi się bronić. Jest wrażliwa na piękno i namiętna.',
 'W miłości romantyczna i oddana.',
 'Pasują do niej sztuka, florystyka, moda i poezja.', 2);
N('Rozalia','k','lac','różana','Od łacińskiego rosalia, nazwy rzymskiego święta róż. Święta Rozalia jest patronką Palermo.','Rozalka|Rózia|Zalia|Lia','Rozalio','4.9','Rosalie (fr., niem., ang.)|Rosalia (wł.)|Rosalía (hiszp.)',
 'Pogodna, ciepła i pełna uroku. Rozalia łączy dawną elegancję z nowoczesną swobodą.',
 'W miłości czuła i wierna.',
 'Odnajduje się w sztuce, muzyce, edukacji i opiece.', 1);
N('Matylda','k','germ','potężna w walce','Od germańskiego Mahthildis: maht, czyli „moc”, i hild, czyli „walka”.','Tyla|Tylda|Matysia|Mati','Matyldo','14.3','Matilda (ang., wł.)|Mathilde (fr., niem.)|Matilde (hiszp., wł.)',
 'Silna, mądra i pełna wigoru. Matylda nie boi się wyzwań i ma w sobie naturalny autorytet. Jest też dowcipna.',
 'W miłości wierna i stanowcza.',
 'Pasują do niej zarządzanie, nauka, prawo i sztuka.', 1);
N('Blanka','k','germ','biała, jasna','Od germańskiego blank, czyli „biały, lśniący”, przez hiszpańskie i francuskie Blanca, Blanche.','Bianka|Blania|Blaneczka','Blanko','2.12','Blanche (fr.)|Blanca (hiszp.)|Bianca (wł.)|Blanka (niem.)',
 'Jasna, szczera i pełna energii. Blanka nie lubi półśrodków i mówi wprost, ale z wdziękiem.',
 'W miłości szczera i lojalna.',
 'Odnajduje się w mediach, sporcie, sztuce i biznesie.', 2);
N('Józefa','k','hebr','Bóg pomnoży','Żeńska forma imienia Józef, od hebrajskiego Josef, czyli „niech Bóg doda”.','Józia|Józka|Ziuta|Józieńka','Józefo','24.2|3.10','Josephine (ang., niem.)|Joséphine (fr.)|Giuseppina (wł.)|Josefa (hiszp.)',
 'Pracowita, opiekuńcza i rozsądna. Józefa dba o dom i bliskich, ma też dużo cichej siły.',
 'W miłości wierna i troskliwa.',
 'Odnajduje się w opiece, rolnictwie, edukacji i rzemiośle.', 4);
N('Sabina','k','lac','Sabinka','Od łacińskiego Sabina, czyli „kobieta z ludu Sabinów”, sąsiadów dawnego Rzymu.','Sabinka|Sabi|Bina','Sabino','29.8|27.10','Sabine (fr., niem.)|Sabina (wł., hiszp., ang.)',
 'Pewna siebie, ciepła i towarzyska. Sabina łatwo nawiązuje relacje i umie się bawić. Ma też silną wolę.',
 'W miłości namiętna i lojalna.',
 'Pasują do niej handel, usługi, uroda i media.', 3);
N('Roksana','k','pers','świetlista','Od perskiego Roszanak, czyli „jasna, świetlista”. Tak miała na imię żona Aleksandra Wielkiego.','Roksi|Roxi|Sana','Roksano','15.7','Roxanne (ang., fr.)|Rossana (wł.)|Roxana (hiszp.)',
 'Promienna, temperamentna i pewna siebie. Roksana przyciąga uwagę i lubi być doceniana. Jest odważna i ma swój styl.',
 'W miłości namiętna i wymagająca.',
 'Odnajduje się w modzie, mediach, sprzedaży i sztuce.', 3);
N('Diana','k','lac','boska, jaśniejąca','Imię rzymskiej bogini łowów i księżyca. Łączy się je z łacińskim dius, czyli „boski, jasny”.','Dianka|Dina|Di','Diano','13.8','Diana (ang., niem., wł., hiszp.)|Diane (fr.)',
 'Niezależna i pełna energii. Diana kocha swobodę i naturę, ma w sobie łagodną dumę i odwagę.',
 'W miłości wierna, ale potrzebuje przestrzeni.',
 'Pasują do niej sport, weterynaria, ochrona przyrody i media.', 3);
N('Kornelia','k','lac','z rodu Korneliuszów','Od rzymskiego rodu Korneliuszów, łączonego z łacińskim cornu, czyli „róg”.','Nela|Kornelka|Nelka|Kora','Kornelio','31.3','Cornelia (ang., niem., wł., hiszp.)|Cornélie (fr.)',
 'Elegancka, inteligentna i pewna siebie. Kornelia ma w sobie klasę dawnych dam i nowoczesną odwagę.',
 'W miłości wierna i wymagająca.',
 'Odnajduje się w nauce, prawie, sztuce i dyplomacji.', 2);
N('Eliza','k','hebr','Bóg jest przysięgą','Skrót od imienia Elżbieta, dziś samodzielne imię. Eliza Orzeszkowa rozsławiła je w literaturze polskiej.','Elizka|Ela|Liza|Elka','Elizo','14.6|17.8|2.9','Eliza (ang.)|Élise (fr.)|Elisa (wł., hiszp.)|Elise (niem.)',
 'Bystra, wrażliwa i elegancka. Eliza ma talent do słów i zmysł obserwacji. Lubi kulturę i dobre rozmowy.',
 'W miłości subtelna i wierna.',
 'Pasują do niej literatura, prawo, edukacja i media.', 2);
N('Ilona','k','gr','jaśniejąca','Węgierska forma imienia Helena.','Ilonka|Ila|Ilunia','Ilono','27.1|18.8','Ilona (węg., niem., fin.)|Hélène (fr.)',
 'Pełna temperamentu i uroku. Ilona jest towarzyska, lubi przygody i mówi otwarcie, co myśli.',
 'W miłości namiętna i szczera.',
 'Odnajduje się w sprzedaży, turystyce, urodzie i mediach.', 3);
N('Lidia','k','gr','z Lidii','Od greckiej nazwy krainy Lidia w Azji Mniejszej. W Dziejach Apostolskich Lidia była kupcową purpury.','Lidka|Lidzia|Lida','Lidio','3.8|27.3','Lydia (ang., niem.)|Lydie (fr.)|Lidia (wł., hiszp.)',
 'Rzutka i przedsiębiorcza, z dobrym gustem. Lidia ma smykałkę do handlu i ludzi. Jest gościnna i hojna.',
 'W miłości wierna i opiekuńcza.',
 'Pasują do niej handel, moda, finanse i edukacja.', 3);
N('Kalina','k','slow','kalina (krzew)','Imię słowiańskie od nazwy krzewu kaliny, symbolu urody i miłości w ludowych pieśniach.','Kalinka|Kala|Lina','Kalino','11.7','Kalina (bułg., serb.)|Calina (rum.)',
 'Naturalna, czuła i pełna ludowego wdzięku. Kalina jest rodzinna i bliska przyrodzie.',
 'W miłości romantyczna i wierna.',
 'Odnajduje się w ogrodnictwie, sztuce ludowej, edukacji i opiece.', 2);
N('Nadia','k','ros','nadzieja','Od rosyjskiego Nadieżda, czyli „nadzieja”.','Nadzia|Nadusia|Nadka','Nadio','15.5|1.8','Nadia (ang., wł., hiszp.)|Nadine (fr., niem.)',
 'Optymistka, która nie traci wiary. Nadia podnosi innych na duchu i umie czekać na swoje. Jest ciepła i szczera.',
 'W miłości wierna i ufna.',
 'Pasują do niej medycyna, psychologia, edukacja i sztuka.', 2);
N('Ada','k','hebr','ozdoba','Krótkie imię o kilku źródłach: hebrajskie Adah („ozdoba”) albo skrót od Adelajdy lub Adrianny.','Adusia|Adka|Adzia','Ado','6.4|7.6','Ada (ang., niem., wł., hiszp.)|Adèle (fr.)',
 'Bystra, dowcipna i niezależna. Ada ma analityczny umysł i lubi rozwiązywać zagadki. Imię nosiła Ada Lovelace, pierwsza programistka.',
 'W miłości szczera i lojalna.',
 'Odnajduje się w IT, nauce, matematyce i projektowaniu.', 1);
N('Klara','k','lac','jasna, sławna','Od łacińskiego clara, czyli „jasna, sławna”. Święta Klara z Asyżu założyła zakon klarysek.','Klarcia|Klarunia|Klarka','Klaro','12.8|17.4|18.8','Clare, Claire (ang.)|Claire (fr.)|Klara (niem.)|Chiara (wł.)|Clara (hiszp.)',
 'Jasna w myślach i w słowach. Klara mówi prosto i szczerze, ma czyste intencje i dużo wewnętrznego spokoju.',
 'W miłości wierna i szczera.',
 'Pasują do niej nauka, edukacja, sztuka i dziennikarstwo.', 1);
N('Stefania','k','gr','uwieńczona','Żeńska forma imienia Stefan, od greckiego stephanos, czyli „wieniec, korona”.','Stefcia|Stefa|Fania|Stenia','Stefanio','18.9','Stephanie (ang., niem.)|Stéphanie (fr.)|Stefania (wł.)|Estefanía (hiszp.)',
 'Ambitna i z klasą. Stefania lubi zdobywać laury, ale robi to z wdziękiem. Jest zorganizowana i towarzyska.',
 'W miłości wierna i wymagająca.',
 'Odnajduje się w zarządzaniu, sztuce, prawie i edukacji.', 2);
N('Ludmiła','k','slow','miła ludziom','Imię słowiańskie: „lud” i „miła”. Święta Ludmiła jest patronką Czech.','Ludka|Lusia|Mila|Ludmiłka','Ludmiło','20.2|7.5|30.7|26.10','Ludmila (czes., niem.)|Ljudmiła (ros.)',
 'Życzliwa, gościnna i lubiana. Ludmiła ma dar zjednywania ludzi i tworzenia wspólnoty.',
 'W miłości ciepła i oddana.',
 'Pasują do niej edukacja, opieka, handel i praca społeczna.', 3);
N('Genowefa','k','celt','kobieta z rodu (znaczenie niepewne)','Pochodzenie niepewne, najpewniej celtycko-germańskie. Święta Genowefa jest patronką Paryża.','Gienia|Genia|Gieniusia|Wefa','Genowefo','3.1|9.11','Geneviève (fr.)|Genevieve (ang.)|Genoveva (niem., hiszp.)|Genoveffa (wł.)',
 'Wytrwała, odważna i pobożna. Genowefa ma dużo siły i spokoju. Jest dobrą gospodynią i wierną przyjaciółką.',
 'W miłości stała i troskliwa.',
 'Odnajduje się w rolnictwie, opiece i edukacji.', 4);
N('Leokadia','k','gr','jasna','Od greckiego leukos, czyli „biały, jasny”.','Lodzia|Leosia|Kadia','Leokadio','9.12','Léocadie (fr.)|Leocadia (hiszp., wł.)',
 'Spokojna, pogodna i oddana bliskim. Leokadia ma klasyczny wdzięk i dobre serce.',
 'W miłości wierna i spokojna.',
 'Odnajduje się w edukacji, opiece i rzemiośle.', 4);
N('Felicja','k','lac','szczęśliwa','Od łacińskiego felix, czyli „szczęśliwy”.','Fela|Felusia|Licja','Felicjo','30.9|27.4','Felicia (ang., wł., hiszp.)|Félicie (fr.)|Felizia (niem.)',
 'Pogodna i szczęśliwa z natury. Felicja umie dostrzec dobro i zarażać radością innych.',
 'W miłości wesoła i czuła.',
 'Pasują do niej edukacja, sztuka, turystyka i usługi.', 2);
N('Marcelina','k','lac','poświęcona Marsowi','Od łacińskiego Marcellinus, zdrobnienia od Marcellus (od boga Marsa).','Marcela|Celinka|Lina|Marcia','Marcelino','17.7|31.1|9.1','Marceline (fr.)|Marcellina (wł.)|Marcelina (hiszp.)',
 'Energiczna, ambitna i odważna. Marcelina wie, czego chce, i nie boi się wysiłku.',
 'W miłości żywiołowa i lojalna.',
 'Odnajduje się w sporcie, biznesie, mediach i medycynie.', 2);
N('Aurelia','k','lac','złota','Od łacińskiego aurum, czyli „złoto”, przez ród Aureliuszów.','Aurelka|Rela|Aura|Lia','Aurelio','25.9|16.10|2.12','Aurelia (ang., wł., niem., hiszp.)|Aurélie (fr.)',
 'Złota w każdym sensie: ciepła, promienna i szlachetna. Aurelia ma klasę i wewnętrzny spokój.',
 'W miłości wierna i ciepła.',
 'Pasują do niej sztuka, prawo, edukacja i dyplomacja.', 1);
N('Gaja','k','gr','ziemia, radosna','Od greckiej Gai, bogini Ziemi, a także rzymskiego Gaia, czyli „radosna”.','Gajka|Gajusia','Gajo','22.4','Gaia (wł., ang.)|Gaïa (fr.)|Gaja (pol.)',
 'Związana z naturą, radosna i ciepła. Gaja ma w sobie spokój ziemi i lekkość dziecka.',
 'W miłości czuła i stała.',
 'Odnajduje się w ochronie przyrody, ogrodnictwie, sztuce i edukacji.', 1);
N('Tamara','k','hebr','palma','Od hebrajskiego tamar, czyli „palma daktylowa”. Królowa Tamara była władczynią Gruzji.','Tamarka|Tama|Mara','Tamaro','3.6','Tamara (ang., wł., hiszp., ros.)|Tamar (hebr.)',
 'Pełna temperamentu i godności. Tamara ma silny charakter, jest dumna i lojalna.',
 'W miłości namiętna i wierna.',
 'Pasują do niej sztuka, taniec, zarządzanie i prawo.', 3);
N('Łucja','k','lac','świetlista','Od łacińskiego lux, czyli „światło”. Święta Łucja przynosi światło w najciemniejszym czasie roku.','Łusia|Lucia|Łucka|Łucyjka','Łucjo','13.12','Lucy (ang.)|Lucie (fr.)|Lucia (wł., niem.)|Lucía (hiszp.)',
 'Jasna i ciepła, przynosi światło innym. Łucja ma dobre serce i jasny umysł, lubi pomagać.',
 'W miłości czuła i lojalna.',
 'Odnajduje się w medycynie, edukacji, sztuce i nauce.', 1);
N('Emma','k','germ','cała, wielka','Od germańskiego ermen, czyli „cały, wielki”. Popularne w całej Europie.','Emka|Emi|Emmusia','Emmo','24.11|28.12','Emma (ang., fr., niem., wł., hiszp.)',
 'Pewna siebie, inteligentna i życzliwa. Emma ma klasę i poczucie humoru, łatwo zdobywa przyjaciół.',
 'W miłości szczera i wierna.',
 'Pasują do niej literatura, edukacja, medycyna i biznes.', 1);
N('Ida','k','germ','pracowita','Od germańskiego id, czyli „praca, trud”.','Idka|Idusia|Idzia','Ido','13.4|4.9','Ida (ang., niem., wł., skand.)',
 'Pracowita, rozsądna i pełna wdzięku. Ida ma prostotę, która dodaje jej siły.',
 'W miłości wierna i spokojna.',
 'Odnajduje się w nauce, rzemiośle, edukacji i medycynie.', 2);
N('Leonia','k','lac','lwica','Od łacińskiego leo, czyli „lew”.','Lonia|Leosia|Lea|Nia','Leonio','4.1|18.6','Léonie (fr.)|Leonie (niem.)|Leonia (wł.)',
 'Odważna, dumna i opiekuńcza jak lwica. Leonia broni swoich i nie boi się wyzwań.',
 'W miłości wierna i namiętna.',
 'Pasują do niej sport, zarządzanie, medycyna i sztuka.', 1);

N('Jan','m','hebr','Bóg jest łaskawy','Od hebrajskiego Jochanan, czyli „Bóg jest łaskawy”. Najpopularniejsze imię w historii Polski, dziś znów w czołówce imion nadawanych chłopcom.','Janek|Jaś|Jasiek|Jasio|Janusz|Jano','Janie','24.6|27.12|8.3|6.5|23.10','John (ang.)|Jean (fr.)|Johann, Hans (niem.)|Giovanni (wł.)|Juan (hiszp.)|Iwan (ros.)',
 'Prosty w najlepszym sensie: szczery, solidny i godny zaufania. Jan nie lubi pozy, woli robić swoje. Ma dobre serce, poczucie humoru i cierpliwość do ludzi.',
 'W miłości wierny i opiekuńczy; zbudowanie domu traktuje poważnie.',
 'Dobrze odnajduje się w każdym zawodzie wymagającym rzetelności: rzemiosło, nauka, medycyna, rolnictwo, edukacja.', 1);
N('Piotr','m','gr','skała','Od greckiego petros, czyli „skała, kamień”. Tak Jezus nazwał apostoła Szymona: „Ty jesteś Piotr, czyli Skała”.','Piotrek|Piotruś|Pietrek|Piter','Piotrze','29.6|22.2|19.10|1.8','Peter (ang., niem.)|Pierre (fr.)|Pietro (wł.)|Pedro (hiszp.)|Piotr, Pietia (ros.)',
 'Solidny jak skała. Piotr jest konsekwentny, lojalny i odpowiedzialny. Gdy coś obieca, dotrzyma. Bywa uparty, ale to on trzyma grupę w całości.',
 'W miłości stały i opiekuńczy; daje partnerce poczucie bezpieczeństwa.',
 'Pasują do niego budownictwo, inżynieria, zarządzanie, prawo, sport.', 2);
N('Krzysztof','m','gr','niosący Chrystusa','Od greckiego Christophoros, czyli „niosący Chrystusa”. Święty Krzysztof jest patronem podróżnych i kierowców.','Krzysiek|Krzyś|Krzysio|Krzychu','Krzysztofie','25.7|2.3|15.3','Christopher (ang.)|Christophe (fr.)|Christoph (niem.)|Cristoforo (wł.)|Cristóbal (hiszp.)',
 'Silny, pomocny i niezawodny. Krzysztof weźmie na barki to, czego inni nie uniosą. Lubi podróże, ruch i konkretne zadania.',
 'W miłości opiekuńczy i lojalny; ceni wspólne wyprawy.',
 'Odnajduje się w transporcie, logistyce, technice, ratownictwie i biznesie.', 3);
N('Andrzej','m','gr','mężny','Od greckiego Andreas, od słowa aner (andros), czyli „mężczyzna”. Stąd znaczenie „mężny, odważny”. Wieczór andrzejkowy to czas wróżb.','Andrzejek|Jędrek|Andrzejek|Andy|Jędruś','Andrzeju','30.11|4.2|16.5|10.11','Andrew (ang.)|André (fr.)|Andreas (niem.)|Andrea (wł.)|Andrés (hiszp.)|Andriej (ros.)',
 'Odważny i towarzyski. Andrzej ma w sobie męską pewność, ale też poczucie humoru i gościnność. Lubi brać sprawy w swoje ręce.',
 'W miłości opiekuńczy i hojny; lubi zaskakiwać.',
 'Pasują do niego zarządzanie, polityka, inżynieria, sprzedaż i sport.', 3);
N('Tomasz','m','aram','bliźniak','Od aramejskiego teoma, czyli „bliźniak”. Apostoł Tomasz uwierzył dopiero, gdy dotknął ran.','Tomek|Tomuś|Tomaszek|Tom','Tomaszu','21.12|3.7|28.1|7.3','Thomas (ang., fr., niem.)|Tommaso (wł.)|Tomás (hiszp.)|Foma (ros.)',
 'Rzeczowy sceptyk. Tomasz chce sprawdzić, zanim uwierzy, i dzięki temu rzadko się myli. Jest inteligentny, analityczny i lojalny.',
 'W miłości szczery i stały; potrzebuje zaufania budowanego krok po kroku.',
 'Odnajduje się w nauce, IT, inżynierii, prawie i finansach.', 2);
N('Paweł','m','lac','mały','Od łacińskiego paulus, czyli „mały, skromny”. Święty Paweł z Tarsu był jednym z najważniejszych apostołów.','Pawełek|Pawcio|Pawlik|Paulo','Pawle','25.1|29.6|26.6','Paul (ang., fr., niem.)|Paolo (wł.)|Pablo (hiszp.)|Pawieł (ros.)',
 'Mały z nazwy, wielki w czynach. Paweł jest zdolny, ambitny i umie przekonywać. Ma w sobie zapał misjonarza: gdy w coś uwierzy, pociągnie innych.',
 'W miłości szczery i zaangażowany.',
 'Pasują do niego edukacja, sprzedaż, media, prawo i zarządzanie.', 2);
N('Michał','m','hebr','któż jak Bóg','Od hebrajskiego Micha’el, czyli „któż jak Bóg”. Archanioł Michał jest przywódcą niebiańskich zastępów.','Michałek|Misiek|Michaś|Misza|Michu','Michale','29.9|8.5','Michael (ang., niem.)|Michel (fr.)|Michele (wł.)|Miguel (hiszp.)|Michaił (ros.)',
 'Odważny obrońca. Michał ma silne poczucie sprawiedliwości i nie zostawi słabszych bez pomocy. Jest energiczny, lojalny i lubi rywalizację.',
 'W miłości opiekuńczy i namiętny.',
 'Odnajduje się w sporcie, służbach, prawie, medycynie i technice.', 2);
N('Marcin','m','lac','wojowniczy','Od łacińskiego Martinus, od imienia boga wojny Marsa. Na świętego Marcina jada się rogale i gęsinę.','Marcinek|Marcio|Martin|Marcinku','Marcinie','11.11|30.1|12.11','Martin (ang., fr., niem.)|Martino (wł.)|Martín (hiszp.)',
 'Hojny i odważny jak święty Marcin, który podzielił się płaszczem. Marcin jest energiczny, przedsiębiorczy i lubi ludzi.',
 'W miłości opiekuńczy i hojny.',
 'Pasują do niego biznes, technika, gastronomia, sport i sprzedaż.', 3);
N('Stanisław','m','slow','stały w sławie','Imię słowiańskie: „stani” (stać się, utrwalić) i „sława”. Święty Stanisław ze Szczepanowa jest patronem Polski.','Staś|Stasiek|Stach|Stasio|Staszek','Stanisławie','8.5|11.4|13.11','Stanislas (fr.)|Stanislaus (niem.)|Stanislao (wł.)|Estanislao (hiszp.)|Stanisław (ros.)',
 'Spokojny, uczciwy i zakorzeniony. Stanisław ceni tradycję i ma silny kręgosłup moralny. Dziś imię wraca do mody w zdrobnieniu Staś.',
 'W miłości wierny i stały.',
 'Odnajduje się w rolnictwie, rzemiośle, nauce, prawie i edukacji.', 1);
N('Jakub','m','hebr','trzymający za piętę','Od hebrajskiego Ja’akow, które wiąże się ze słowem akew, „pięta”. Biblijny Jakub urodził się, trzymając brata za piętę.','Kuba|Kubuś|Jakubek|Kubeł','Jakubie','25.7|1.5|30.4','Jacob, James (ang.)|Jacques (fr.)|Jakob (niem.)|Giacomo (wł.)|Jacobo, Diego (hiszp.)',
 'Sprytny, wytrwały i pełen pomysłów. Jakub umie wykorzystać okazję i dojść do celu nieoczywistą drogą. Jest towarzyski i lubiany.',
 'W miłości romantyczny i oddany.',
 'Pasują do niego biznes, IT, sport, media i podróże.', 1);
N('Adam','m','hebr','człowiek, ulepiony z ziemi','Od hebrajskiego adam, czyli „człowiek”, i adamah, czyli „ziemia”. W Biblii pierwszy człowiek.','Adaś|Adamek|Adi|Adamuś','Adamie','24.12','Adam (ang., fr., niem.)|Adamo (wł.)|Adán (hiszp.)',
 'Twórczy, odpowiedzialny i z poczuciem misji. Adam lubi zaczynać od zera i budować coś własnego. Jest spokojny, ale gdy trzeba, stanowczy.',
 'W miłości oddany i opiekuńczy; partnerka jest dla niego najważniejsza.',
 'Odnajduje się w przedsiębiorczości, architekturze, nauce, sztuce i rolnictwie.', 2);
N('Marek','m','lac','wojowniczy','Od łacińskiego Marcus, prawdopodobnie od imienia boga Marsa. Święty Marek jest autorem Ewangelii.','Mareczek|Maras|Marko','Marku','25.4|7.10|18.6','Mark (ang.)|Marc (fr.)|Markus (niem.)|Marco (wł.)|Marcos (hiszp.)',
 'Energiczny i konkretny. Marek lubi działać, nie gadać. Jest rzeczowy, ma dobrą intuicję biznesową i poczucie humoru.',
 'W miłości stały i opiekuńczy.',
 'Pasują do niego biznes, handel, technika, polityka i sport.', 3);
N('Łukasz','m','lac','z Lukanii, jaśniejący','Od łacińskiego Lucas, czyli „mieszkaniec Lukanii”, łączonego też z lux, „światło”. Święty Łukasz był lekarzem i ewangelistą.','Łukaszek|Łuki|Łukasik','Łukaszu','18.10','Luke (ang.)|Luc (fr.)|Lukas (niem.)|Luca (wł.)|Lucas (hiszp.)',
 'Bystry, spokojny i staranny. Łukasz lubi wiedzieć, jak coś działa, i robi rzeczy dokładnie. Jest dobrym obserwatorem i lojalnym przyjacielem.',
 'W miłości czuły i wierny.',
 'Odnajduje się w medycynie, IT, nauce, sztuce i inżynierii.', 2);
N('Grzegorz','m','gr','czujny','Od greckiego gregorein, czyli „czuwać”. Imię wielu papieży, m.in. Grzegorza Wielkiego.','Grześ|Grzesiek|Grzegorzek|Greg','Grzegorzu','12.3|3.9|9.5|17.11','Gregory (ang.)|Grégoire (fr.)|Gregor (niem.)|Gregorio (wł., hiszp.)',
 'Czujny, inteligentny i odpowiedzialny. Grzegorz zauważa, czego inni nie widzą. Jest rozważny, uczciwy i ma talent organizacyjny.',
 'W miłości wierny i troskliwy.',
 'Pasują do niego zarządzanie, prawo, medycyna, bezpieczeństwo i finanse.', 3);
N('Mateusz','m','hebr','dar Boga','Od hebrajskiego Mattitjahu, czyli „dar Boga”. Święty Mateusz był celnikiem, apostołem i ewangelistą.','Mati|Matek|Mateuszek|Matiś','Mateuszu','21.9','Matthew (ang.)|Matthieu (fr.)|Matthias (niem.)|Matteo (wł.)|Mateo (hiszp.)',
 'Rzetelny i pełen energii. Mateusz łączy praktyczność z idealizmem: liczy dokładnie, ale też wierzy w ludzi. Jest towarzyski i pomocny.',
 'W miłości szczery i lojalny.',
 'Odnajduje się w finansach, IT, sporcie, edukacji i biznesie.', 2);
N('Wojciech','m','slow','pocieszenie wojów','Imię słowiańskie: „woj” (wojownik) i „ciech” (radość, pociecha). Święty Wojciech jest patronem Polski.','Wojtek|Wojtuś|Wojtas|Wojcio','Wojciechu','23.4','Vojtěch (czes.)|Adalbert (niem., łac.)',
 'Odważny i pogodny. Wojciech ma w sobie misyjny zapał i dużo radości życia. Jest lojalny, gościnny i chętnie pomaga.',
 'W miłości wesoły i oddany.',
 'Pasują do niego edukacja, sport, technika, medycyna i służby.', 2);
N('Mariusz','m','lac','z rodu Mariuszów','Od rzymskiego rodu Mariuszów, łączonego z imieniem Marsa lub słowem mas, czyli „mężczyzna”.','Mariuszek|Maniek|Mario','Mariuszu','19.1','Marius (ang., fr., niem.)|Mario (wł., hiszp.)',
 'Energiczny, konkretny i ambitny. Mariusz lubi wyzwania i szybkie decyzje. Jest bezpośredni i potrafi być bardzo zabawny.',
 'W miłości namiętny i opiekuńczy.',
 'Odnajduje się w biznesie, sporcie, technice i handlu.', 3);
N('Dariusz','m','pers','posiadający dobro','Od perskiego Darajawausz, czyli „ten, kto posiada dobro”. Imię królów perskich.','Darek|Daro|Dareczek','Dariuszu','19.12','Darius (ang., fr., niem.)|Dario (wł., hiszp.)',
 'Pewny siebie, hojny i przedsiębiorczy. Dariusz ma żyłkę lidera i lubi dobre życie. Jest lojalny wobec swoich.',
 'W miłości hojny i namiętny.',
 'Pasują do niego biznes, finanse, zarządzanie i handel.', 3);
N('Zbigniew','m','slow','rozpraszający gniew','Imię słowiańskie: „zbyć” (pozbyć się, rozproszyć) i „gniew”.','Zbyszek|Zbysio|Zbysiu|Zbynio','Zbigniewie','17.3|10.10','Zbyněk (czes.)',
 'Spokojny, rozważny i dyplomatyczny. Zbigniew umie gasić konflikty i trzyma emocje na wodzy. Jest rzetelny i lojalny.',
 'W miłości spokojny i stały.',
 'Odnajduje się w inżynierii, administracji, technice i rzemiośle.', 3);
N('Ryszard','m','germ','potężny władca','Od germańskiego Richard: ric, czyli „władca”, i hard, czyli „silny, dzielny”.','Rysiek|Rysio|Ryszardek|Rich','Ryszardzie','3.4|7.2','Richard (ang., fr., niem.)|Riccardo (wł.)|Ricardo (hiszp.)',
 'Silny, dumny i odważny. Ryszard ma w sobie coś z rycerza: honor, temperament i lojalność.',
 'W miłości namiętny i opiekuńczy.',
 'Pasują do niego zarządzanie, wojsko, sport, prawo i technika.', 3);
N('Kamil','m','lac','szlachetnie urodzony','Od łacińskiego camillus. Tak nazywano chłopców szlachetnego rodu służących przy obrzędach.','Kamilek|Kamcio|Kami','Kamilu','14.7|18.7','Camille (fr.)|Camillo (wł.)|Camilo (hiszp.)|Kamil (niem.)',
 'Kulturalny, pomocny i inteligentny. Kamil ma wyczucie ludzi i takt. Jest pracowity i dobrze zorganizowany.',
 'W miłości czuły i wierny.',
 'Odnajduje się w medycynie, IT, edukacji i usługach.', 2);
N('Jerzy','m','gr','rolnik','Od greckiego Georgios, czyli „rolnik, uprawiający ziemię”. Święty Jerzy w legendzie pokonał smoka.','Jurek|Jureczek|Jerzyk|Jurek','Jerzy','23.4|24.8','George (ang.)|Georges (fr.)|Georg (niem.)|Giorgio (wł.)|Jorge (hiszp.)|Gieorgij (ros.)',
 'Odważny i rycerski, ale też praktyczny jak rolnik. Jerzy nie boi się smoków, a zarazem cierpliwie pielęgnuje to, co ważne.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego rolnictwo, inżynieria, wojsko, medycyna i sztuka.', 3);
N('Maciej','m','hebr','dar Boga','Od hebrajskiego Mattitjahu, czyli „dar Boga”, przez łacińskie Matthias. Polski odpowiednik Mateusza.','Maciek|Maciuś|Macias|Maćko','Macieju','24.2|14.5','Matthias (ang., niem.)|Matthias (fr.)|Mattia (wł.)|Matías (hiszp.)',
 'Pogodny, zaradny i towarzyski. Maciej łatwo się dogaduje z ludźmi i ma praktyczne podejście do życia.',
 'W miłości szczery i stały.',
 'Odnajduje się w biznesie, technice, gastronomii i sporcie.', 2);
N('Józef','m','hebr','Bóg pomnoży','Od hebrajskiego Josef, czyli „niech Bóg doda, pomnoży”. Święty Józef, cieśla, jest patronem rodzin i pracujących.','Józek|Józio|Józiek|Ziutek|Józef','Józefie','19.3|1.5','Joseph (ang., fr., niem.)|Giuseppe (wł.)|José (hiszp.)|Iosif (ros.)',
 'Cichy, pracowity i niezawodny. Józef jest opiekunem rodziny i dobrym fachowcem. Nie mówi wiele, ale można na nim polegać.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego rzemiosło, budownictwo, stolarstwo, rolnictwo i edukacja.', 2);
N('Rafał','m','hebr','Bóg uzdrawia','Od hebrajskiego Refa’el, czyli „Bóg uzdrawia”. Archanioł Rafał jest patronem lekarzy i podróżnych.','Rafałek|Rafcio|Rafi','Rafale','29.9|24.10','Raphael (ang., niem.)|Raphaël (fr.)|Raffaele (wł.)|Rafael (hiszp.)',
 'Ciepły, pomocny i spokojny. Rafał ma dar przynoszenia ulgi: umie wysłuchać i doradzić. Jest twórczy i ma wyczucie piękna.',
 'W miłości czuły i wierny.',
 'Odnajduje się w medycynie, psychologii, sztuce i turystyce.', 3);
N('Robert','m','germ','jaśniejący sławą','Od germańskiego Hrodebert: hrod, czyli „sława”, i berht, czyli „jasny”.','Robek|Robcio|Bob|Robi','Robercie','7.6|29.4|13.5','Robert (ang., fr., niem.)|Roberto (wł., hiszp.)',
 'Pewny siebie, ambitny i lubiący sukces. Robert dąży do celu i nie boi się rywalizacji. Ma też dużo uroku osobistego.',
 'W miłości namiętny i lojalny.',
 'Pasują do niego sport, biznes, sprzedaż, prawo i media.', 3);
N('Kazimierz','m','slow','niszczący pokój (znaczenie dawne)','Imię słowiańskie: „kazić” (psuć, niszczyć) i „mir” (pokój). Pierwotnie imię wojownika. Nosiło je wielu królów, w tym Kazimierz Wielki.','Kazik|Kazio|Kaziu|Kazimierek','Kazimierzu','4.3','Casimir (ang., fr.)|Kasimir (niem.)|Casimiro (wł., hiszp.)',
 'Zdecydowany budowniczy. Kazimierz ma w sobie siłę i rozsądek: potrafi walczyć, ale woli tworzyć trwałe rzeczy.',
 'W miłości stały i opiekuńczy.',
 'Odnajduje się w budownictwie, zarządzaniu, polityce i rzemiośle.', 3);
N('Dawid','m','hebr','umiłowany','Od hebrajskiego Dawid, czyli „umiłowany”. Biblijny Dawid pokonał Goliata i został królem.','Dawidek|Dawi|Daw|Dave','Dawidzie','29.12|26.6','David (ang., fr., niem., hiszp.)|Davide (wł.)',
 'Odważny, utalentowany i charyzmatyczny. Dawid nie boi się większych od siebie i często wygrywa sprytem. Ma artystyczną duszę.',
 'W miłości romantyczny i namiętny.',
 'Pasują do niego muzyka, sport, polityka, biznes i IT.', 2);
N('Jacek','m','gr','hiacynt','Polska forma greckiego Hyakinthos, czyli „hiacynt”. Święty Jacek Odrowąż słynął z podróży misyjnych.','Jacuś|Jaco|Jacunio','Jacku','17.8|3.7','Hyacinth (ang.)|Hyacinthe (fr.)|Giacinto (wł.)|Jacinto (hiszp.)',
 'Pogodny, towarzyski i pomysłowy. Jacek ma dobre poczucie humoru i łatwo zjednuje sobie ludzi. Lubi podróże.',
 'W miłości ciepły i wierny.',
 'Odnajduje się w mediach, sprzedaży, turystyce i edukacji.', 3);
N('Tadeusz','m','aram','chwalący (znaczenie niepewne)','Od imienia apostoła Tadeusza, o niepewnym znaczeniu: „chwalący Boga” albo „odważny”. Bohater „Pana Tadeusza”.','Tadek|Tadzio|Tadziu|Teddy','Tadeuszu','28.10','Thaddeus (ang.)|Thaddée (fr.)|Thaddäus (niem.)|Taddeo (wł.)|Tadeo (hiszp.)',
 'Romantyk z sercem po właściwej stronie. Tadeusz ma w sobie szlachecki honor i fantazję. Jest wierny ojczyźnie i przyjaciołom.',
 'W miłości romantyczny i lojalny.',
 'Pasują do niego edukacja, kultura, administracja i wojsko.', 3);
N('Janusz','m','hebr','Bóg jest łaskawy','Staropolskie zdrobnienie imienia Jan, które stało się osobnym imieniem.','Janek|Januszek|Jasiek','Januszu','21.11','János (węg.)|Janusz (pol.)',
 'Zaradny i praktyczny. Janusz zna się na wielu rzeczach i lubi naprawiać. Jest gościnny, rodzinny i ma swoje zdanie.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w technice, rzemiośle, handlu i administracji.', 3);
N('Sebastian','m','gr','czcigodny','Od greckiego sebastos, czyli „czcigodny, dostojny”. Święty Sebastian jest patronem żołnierzy i sportowców.','Seba|Sebuś|Sebek|Bastek','Sebastianie','20.1','Sebastian (ang., niem.)|Sébastien (fr.)|Sebastiano (wł.)|Sebastián (hiszp.)',
 'Dostojny i wytrwały. Sebastian ma silną wolę i nie poddaje się łatwo. Lubi sport i wyzwania, a przy tym jest lojalny.',
 'W miłości wierny i namiętny.',
 'Pasują do niego sport, biznes, IT, wojsko i sprzedaż.', 2);
N('Szymon','m','hebr','Bóg wysłuchał','Od hebrajskiego Szim’on, od słowa szama, czyli „usłyszeć, wysłuchać”.','Szymek|Szymuś|Szymcio|Simon','Szymonie','28.10|18.7|5.1','Simon (ang., fr., niem.)|Simone (wł.)|Simón (hiszp.)|Siemion (ros.)',
 'Uważny słuchacz i dobry przyjaciel. Szymon łączy rozwagę z odwagą, lubi naukę i wyzwania.',
 'W miłości wierny i uważny.',
 'Odnajduje się w IT, medycynie, nauce, sporcie i edukacji.', 1);
N('Daniel','m','hebr','Bóg jest moim sędzią','Od hebrajskiego Dani’el, czyli „Bóg jest moim sędzią”. Biblijny Daniel wyszedł cało z jaskini lwów.','Danek|Danio|Dani|Danielek','Danielu','21.7|11.12','Daniel (ang., fr., niem., hiszp.)|Daniele (wł.)|Daniił (ros.)',
 'Mądry, opanowany i odważny. Daniel umie zachować spokój w trudnych sytuacjach i ma dobry osąd ludzi.',
 'W miłości szczery i lojalny.',
 'Pasują do niego prawo, IT, psychologia, sport i biznes.', 2);
N('Kacper','m','pers','strażnik skarbu','Od perskiego, tłumaczone jako „strażnik skarbu”. Kacper był jednym z Trzech Króli.','Kacperek|Kacpi|Kacpi|Kaspi','Kacprze','6.1','Jasper, Casper (ang.)|Gaspard (fr.)|Kaspar (niem.)|Gaspare (wł.)|Gaspar (hiszp.)',
 'Pomysłowy, ciekawy świata i pewny siebie. Kacper lubi przygody i odkrywanie. Jest towarzyski i dowcipny.',
 'W miłości spontaniczny i hojny.',
 'Odnajduje się w IT, mediach, podróżach, sporcie i finansach.', 2);
N('Patryk','m','lac','szlachetnie urodzony','Od łacińskiego patricius, czyli „patrycjusz, szlachetnie urodzony”. Święty Patryk jest patronem Irlandii.','Patrys|Patryczek|Pat|Patek','Patryku','17.3','Patrick (ang., fr., niem.)|Patrizio (wł.)|Patricio (hiszp.)',
 'Pewny siebie, towarzyski i odważny. Patryk ma dużo energii i lubi być w centrum wydarzeń.',
 'W miłości namiętny i lojalny.',
 'Pasują do niego sport, sprzedaż, media i biznes.', 2);
N('Damian','m','gr','poskramiający','Od greckiego damazein, czyli „poskramiać, ujarzmiać”. Święci Kosma i Damian byli lekarzami.','Damianek|Damek|Dami','Damianie','27.9|14.11','Damian (ang., niem.)|Damien (fr.)|Damiano (wł.)|Damián (hiszp.)',
 'Silny i opanowany. Damian umie panować nad sobą i sytuacją, ma też dobre serce i chęć pomagania.',
 'W miłości opiekuńczy i stały.',
 'Odnajduje się w medycynie, sporcie, technice i służbach.', 2);
N('Artur','m','celt','niedźwiedź','Prawdopodobnie od celtyckiego artos, czyli „niedźwiedź”. Król Artur to legendarny władca Brytów.','Arturek|Artek|Arti','Arturze','15.11|6.10','Arthur (ang., fr., niem.)|Arturo (wł., hiszp.)',
 'Rycerski i ambitny. Artur ma w sobie charyzmę przywódcy i silne poczucie honoru. Jest szlachetny wobec słabszych.',
 'W miłości romantyczny i wierny.',
 'Pasują do niego zarządzanie, prawo, sport, wojsko i polityka.', 3);
N('Bartosz','m','aram','syn Tolmaja','Polskie zdrobnienie imienia Bartłomiej (aram. bar Talmaj, „syn Tolmaja”), które stało się osobnym imieniem.','Bartek|Bartuś|Bartoszek|Bart','Bartoszu','24.8|21.4','Bartholomew (ang.)|Barthélemy (fr.)|Bartholomäus (niem.)|Bartolomeo (wł.)|Bartolomé (hiszp.)',
 'Wesoły, odważny i bezpośredni. Bartosz lubi przygody i ludzi, jest dobrym kumplem i nie zostawia nikogo w potrzebie.',
 'W miłości szczery i zabawny.',
 'Odnajduje się w sporcie, technice, sprzedaży i turystyce.', 2);
N('Przemysław','m','slow','przemyślny i sławny','Imię słowiańskie: „przemysł” (przemyślność, rozum) i „sława”.','Przemek|Przemuś|Przemko','Przemysławie','13.4|30.10','Přemysl (czes.)',
 'Pomysłowy i przedsiębiorczy. Przemysław myśli kilka kroków naprzód i dobrze planuje. Jest ambitny i lojalny.',
 'W miłości stały i troskliwy.',
 'Pasują do niego inżynieria, biznes, IT i zarządzanie.', 3);
N('Sławomir','m','slow','sławny pokojem','Imię słowiańskie: „sława” i „mir” (pokój).','Sławek|Sławuś|Mirek','Sławomirze','17.5','Slavomír (czes., słow.)',
 'Towarzyski, dyplomatyczny i pogodny. Sławomir lubi zgodę i umie ją budować. Jest ambitny, ale nie po trupach.',
 'W miłości ciepły i wierny.',
 'Odnajduje się w handlu, administracji, polityce i usługach.', 3);
N('Roman','m','lac','Rzymianin','Od łacińskiego Romanus, czyli „Rzymianin”.','Romek|Romuś|Romciu','Romanie','9.8|18.11|23.10','Roman (ang., niem., ros.)|Romain (fr.)|Romano (wł.)|Román (hiszp.)',
 'Pewny siebie i z klasą. Roman lubi porządek, prawo i tradycję. Jest dumny i stanowczy, ale uczciwy.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego prawo, administracja, wojsko i biznes.', 3);
N('Leszek','m','slow','przebiegły (znaczenie niepewne)','Imię dawnych władców Polski (Leszek Biały, Leszek Czarny). Znaczenie niepewne, łączone z „lest” (podstęp) albo „lech”.','Lesio|Leszeczek|Lesiu','Leszku','3.6','Lesław (pol.)|Lech (pol.)',
 'Bystry, zaradny i towarzyski. Leszek umie znaleźć wyjście z każdej sytuacji i ma dobre poczucie humoru.',
 'W miłości ciepły i lojalny.',
 'Odnajduje się w handlu, technice, administracji i rzemiośle.', 3);
N('Mirosław','m','slow','sławiący pokój','Imię słowiańskie: „mir” (pokój) i „sława”.','Mirek|Miruś|Mirka|Sławek','Mirosławie','26.2','Miroslav (czes., słow.)',
 'Spokojny, dyplomatyczny i pracowity. Mirosław dba o zgodę w rodzinie i w pracy. Jest rzetelny i wierny.',
 'W miłości stały i spokojny.',
 'Pasują do niego administracja, technika, rolnictwo i handel.', 3);
N('Henryk','m','germ','władca domu','Od germańskiego Heimirich: heim, czyli „dom”, i ric, czyli „władca”.','Heniek|Henio|Heniu|Henryś','Henryku','15.7|19.1|12.7','Henry (ang.)|Henri (fr.)|Heinrich (niem.)|Enrico (wł.)|Enrique (hiszp.)',
 'Gospodarz z krwi i kości. Henryk dba o dom i bliskich, ma naturalny autorytet i poczucie odpowiedzialności.',
 'W miłości opiekuńczy i wierny.',
 'Odnajduje się w zarządzaniu, rolnictwie, polityce i rzemiośle.', 3);
N('Zdzisław','m','slow','ten, który zdziała sławę','Imię słowiańskie: „zdziać” (uczynić, zdziałać) i „sława”.','Zdzisiek|Zdziś|Zdzisio','Zdzisławie','28.11|29.1','Zdislav (czes.)',
 'Praktyczny i rzetelny. Zdzisław woli czyny od słów i lubi efekty swojej pracy. Jest lojalny i rodzinny.',
 'W miłości stały i opiekuńczy.',
 'Pasują do niego rzemiosło, technika, rolnictwo i budownictwo.', 4);
N('Waldemar','m','germ','sławny władca','Od germańskiego Waldemar: wald, czyli „władza”, i mari, czyli „sławny”.','Waldek|Waldi|Waldzio','Waldemarze','11.12|5.5','Valdemar (duń., szw.)|Waldemar (niem.)',
 'Silny, rzeczowy i ambitny. Waldemar lubi kierować i bierze odpowiedzialność za decyzje.',
 'W miłości opiekuńczy i lojalny.',
 'Odnajduje się w zarządzaniu, handlu, technice i transporcie.', 3);
N('Wiesław','m','slow','bardziej sławny','Imię słowiańskie: „więcej” (wie-) i „sława”.','Wiesiek|Wiesio|Wiesiu','Wiesławie','22.5|7.6|21.11','Václav (czes.)|Wiesław (pol.)',
 'Pogodny, pracowity i gościnny. Wiesław dobrze czuje się w gronie przyjaciół i jest duszą towarzystwa.',
 'W miłości wierny i ciepły.',
 'Pasują do niego handel, technika, administracja i rolnictwo.', 3);
N('Edward','m','ang','strażnik bogactwa','Od staroangielskiego Eadweard: ead, czyli „bogactwo, szczęście”, i weard, czyli „strażnik”.','Edek|Edzio|Edi|Ed','Edwardzie','13.10|18.3','Edward (ang.)|Édouard (fr.)|Eduard (niem.)|Edoardo (wł.)|Eduardo (hiszp.)',
 'Rozważny, kulturalny i odpowiedzialny. Edward strzeże tego, co cenne: rodziny, tradycji, zasad.',
 'W miłości wierny i szarmancki.',
 'Odnajduje się w finansach, prawie, administracji i nauce.', 3);
N('Bogdan','m','slow','dany przez Boga','Imię słowiańskie: „Bóg” i „dan” (dany). Odpowiednik greckiego Teodora.','Bogdanek|Bodzio|Bodek|Danek','Bogdanie','19.3|17.7|10.8','Bohdan (ukr., czes.)|Bogdan (serb., rum.)',
 'Spokojny i dobry. Bogdan ma w sobie łagodność i silną wiarę w sens. Jest rodzinny i pomocny.',
 'W miłości wierny i czuły.',
 'Pasują do niego edukacja, rzemiosło, rolnictwo i opieka.', 3);

N('Antoni','m','lac','z rodu Antoniuszów','Od rzymskiego rodu Antoniuszów. Ludowo tłumaczy się je jako „kwitnący” lub „bezcenny”. Od kilku lat w czołówce imion nadawanych chłopcom w Polsce.','Antek|Antoś|Tosiek|Antuś|Tonio','Antoni','13.6|17.1','Anthony (ang.)|Antoine (fr.)|Anton (niem., ros.)|Antonio (wł., hiszp.)',
 'Rezolutny, ciepły i pełen życia. Antoni łączy chłopięcą energię z wrażliwością. Pomaga odnajdywać zgubione rzeczy i ludzi, jak święty Antoni z Padwy.',
 'W miłości czuły i lojalny.',
 'Odnajduje się w medycynie, nauce, rzemiośle, sztuce i biznesie.', 1);
N('Aleksander','m','gr','obrońca ludzi','Od greckiego Aleksandros: alexein, czyli „bronić”, i aner, czyli „mężczyzna, człowiek”. Imię Aleksandra Wielkiego.','Olek|Aleks|Oluś|Sasza|Alek','Aleksandrze','26.2|3.5|28.8|12.12','Alexander (ang., niem.)|Alexandre (fr.)|Alessandro (wł.)|Alejandro (hiszp.)|Aleksandr (ros.)',
 'Urodzony przywódca. Aleksander jest ambitny, odważny i lubi wielkie cele. Broni swoich i ma silne poczucie sprawiedliwości.',
 'W miłości namiętny i opiekuńczy.',
 'Pasują do niego zarządzanie, prawo, polityka, sport i przedsiębiorczość.', 1);
N('Franciszek','m','germ','Frank, wolny','Od włoskiego Francesco, czyli „Francuz, Frank”. Frankowie to germańskie plemię, a słowo frank znaczyło „wolny”. Imię świętego Franciszka z Asyżu.','Franek|Franio|Franuś|Frankie','Franciszku','4.10|3.12|2.4','Francis (ang.)|François (fr.)|Franz (niem.)|Francesco (wł.)|Francisco (hiszp.)',
 'Wolny duch z dobrym sercem. Franciszek kocha przyrodę i zwierzęta, jest prostolinijny i radosny.',
 'W miłości czuły i szczery.',
 'Odnajduje się w weterynarii, ochronie przyrody, sztuce, edukacji i medycynie.', 1);
N('Nikodem','m','gr','zwycięzca ludu','Od greckiego Nikodemos: nike, czyli „zwycięstwo”, i demos, czyli „lud”.','Nikoś|Niko|Nikodemek|Dyzio','Nikodemie','15.9|1.6|3.8','Nicodemus (ang., niem.)|Nicodème (fr.)|Nicodemo (wł., hiszp.)',
 'Ambitny, pomysłowy i towarzyski. Nikodem lubi wygrywać i porywać innych do działania.',
 'W miłości zaangażowany i lojalny.',
 'Pasują do niego biznes, sport, IT i media.', 1);
N('Leon','m','gr','lew','Od greckiego leon, czyli „lew”.','Leoś|Lolek|Leonek|Leo','Leonie','10.11|28.6|20.2','Leon (ang., niem.)|Léon (fr.)|Leone (wł.)|León (hiszp.)|Lew (ros.)',
 'Odważny i szlachetny jak lew. Leon ma naturalną charyzmę, jest pewny siebie i opiekuńczy wobec słabszych.',
 'W miłości dumny i wierny.',
 'Odnajduje się w zarządzaniu, sporcie, sztuce i prawie.', 1);
N('Mikołaj','m','gr','zwycięzca ludu','Od greckiego Nikolaos: nike, czyli „zwycięstwo”, i laos, czyli „lud”. Święty Mikołaj z Miry był znany z hojności.','Mikołajek|Miki|Mikuś|Nikolas','Mikołaju','6.12|10.9','Nicholas (ang.)|Nicolas (fr.)|Nikolaus, Klaus (niem.)|Nicola (wł.)|Nicolás (hiszp.)|Nikołaj (ros.)',
 'Hojny, wesoły i pełen ciepła. Mikołaj lubi dawać i sprawiać radość. Jest też bystry i ma swój plan.',
 'W miłości hojny i romantyczny.',
 'Pasują do niego edukacja, handel, sztuka i zarządzanie.', 1);
N('Filip','m','gr','miłujący konie','Od greckiego Philippos: philos, czyli „miłujący”, i hippos, czyli „koń”.','Filipek|Filo|Fifi|Filek','Filipie','26.5|6.5|11.5','Philip (ang.)|Philippe (fr.)|Philipp (niem.)|Filippo (wł.)|Felipe (hiszp.)',
 'Energiczny, odważny i lubiący swobodę. Filip ma w sobie ducha podróżnika i sportowca. Jest szczery i towarzyski.',
 'W miłości spontaniczny i lojalny.',
 'Odnajduje się w sporcie, podróżach, biznesie i mediach.', 1);
N('Ignacy','m','lac','ognisty','Od łacińskiego Ignatius, łączonego z ignis, czyli „ogień”.','Ignaś|Igo|Ignacek|Nacio','Ignacy','31.7|17.10|3.2','Ignatius (ang., niem.)|Ignace (fr.)|Ignazio (wł.)|Ignacio (hiszp.)',
 'Pełen zapału i pasji. Ignacy, gdy coś pokocha, poświęca się temu całkowicie. Jest inteligentny i ma silną wolę.',
 'W miłości żarliwy i wierny.',
 'Pasują do niego nauka, muzyka, edukacja i przedsiębiorczość.', 1);
N('Wiktor','m','lac','zwycięzca','Od łacińskiego victor, czyli „zwycięzca”.','Wiktorek|Wiki|Wiku|Witek','Wiktorze','21.7|8.11|28.7','Victor (ang., fr.)|Viktor (niem., ros.)|Vittorio (wł.)|Víctor (hiszp.)',
 'Zwycięzca z natury. Wiktor lubi wyzwania i dąży do celu z uporem. Jest pewny siebie i lojalny wobec drużyny.',
 'W miłości zdecydowany i wierny.',
 'Odnajduje się w sporcie, biznesie, prawie i technice.', 1);
N('Oskar','m','germ','włócznia Boga','Prawdopodobnie od staroangielskiego Osgar: os, czyli „bóg”, i gar, czyli „włócznia”. Może też pochodzić z gaelickiego, „przyjaciel jeleni”.','Oskarek|Oski|Osio','Oskarze','3.2','Oscar (ang., fr., wł., hiszp.)|Oskar (niem., skand.)',
 'Odważny, twórczy i z charyzmą. Oskar lubi się wyróżniać i ma w sobie dużo energii.',
 'W miłości namiętny i hojny.',
 'Pasują do niego sztuka, film, sport i biznes.', 1);
N('Igor','m','skand','wojownik (znaczenie niepewne)','Od staronordyckiego Ingvarr, przez staroruskie Igor. Łączone z bogiem Ingiem i słowem „strażnik, wojownik”.','Igorek|Igo|Igi','Igorze','1.10|5.10','Igor (ros., niem., ang.)|Ingvar (skand.)',
 'Silny, zdecydowany i lojalny. Igor nie lubi półśrodków i chroni swoich.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w sporcie, IT, służbach i inżynierii.', 2);
N('Hubert','m','germ','jasny umysłem','Od germańskiego hugu, czyli „umysł, duch”, i berht, czyli „jasny”. Święty Hubert jest patronem myśliwych.','Hubi|Hubercik|Hubek','Hubercie','3.11','Hubert (ang., fr., niem.)|Uberto (wł.)|Huberto (hiszp.)',
 'Bystry, spokojny i bliski naturze. Hubert lubi las, ciszę i dobre rozmowy.',
 'W miłości wierny i spokojny.',
 'Pasują do niego leśnictwo, nauka, IT i rzemiosło.', 2);
N('Adrian','m','lac','z Hadrii','Od łacińskiego Hadrianus, czyli „pochodzący z Hadrii” nad Adriatykiem. Imię cesarza Hadriana.','Adi|Adrianek|Adek','Adrianie','8.7|5.3|8.11','Adrian (ang., niem.)|Adrien (fr.)|Adriano (wł.)|Adrián (hiszp.)',
 'Pewny siebie, przedsiębiorczy i towarzyski. Adrian lubi sukces i ma wyczucie stylu.',
 'W miłości namiętny i oddany.',
 'Odnajduje się w biznesie, sprzedaży, sporcie i mediach.', 2);
N('Dominik','m','lac','należący do Pana','Od łacińskiego dominicus, czyli „należący do Pana (Boga)”, także „urodzony w niedzielę”.','Domek|Dominiczek|Domi|Nik','Dominiku','8.8|4.8|12.5','Dominic (ang.)|Dominique (fr.)|Dominik (niem.)|Domenico (wł.)|Domingo (hiszp.)',
 'Zdecydowany i ambitny. Dominik ma w sobie przywódczą siłę i wierność zasadom.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego prawo, zarządzanie, sport i nauka.', 2);
N('Karol','m','germ','mężczyzna, wolny człowiek','Od germańskiego karl, czyli „mężczyzna, wolny człowiek”. Imię Karola Wielkiego i świętego Jana Pawła II (Karol Wojtyła).','Karolek|Lolek|Karolcio','Karolu','4.11|28.1|4.6','Charles (ang., fr.)|Karl (niem.)|Carlo (wł.)|Carlos (hiszp.)',
 'Dojrzały, rzetelny i szlachetny. Karol ma naturalny autorytet i poczucie misji. Jest kulturalny i lojalny.',
 'W miłości szarmancki i wierny.',
 'Odnajduje się w prawie, zarządzaniu, edukacji, sztuce i polityce.', 2);
N('Konrad','m','germ','śmiały doradca','Od germańskiego kuoni, czyli „śmiały”, i rat, czyli „rada”. Konrad z „Dziadów” to symbol buntu romantycznego.','Konradek|Konio|Kondzio|Kondi','Konradzie','19.2|26.11|21.4','Conrad (ang., fr.)|Konrad (niem.)|Corrado (wł.)|Conrado (hiszp.)',
 'Odważny myśliciel. Konrad nie boi się mówić, co myśli, i często doradza innym. Ma w sobie romantyczny bunt.',
 'W miłości namiętny i szczery.',
 'Pasują do niego prawo, media, IT i doradztwo.', 2);
N('Krystian','m','lac','chrześcijanin','Od łacińskiego Christianus, czyli „chrześcijanin, należący do Chrystusa”.','Krystek|Krysiek|Krisu|Chris','Krystianie','4.12','Christian (ang., fr., niem.)|Cristiano (wł.)|Cristián (hiszp.)',
 'Pewny siebie i przyjazny. Krystian łatwo nawiązuje kontakty i umie zmotywować innych.',
 'W miłości lojalny i opiekuńczy.',
 'Odnajduje się w sporcie, sprzedaży, technice i usługach.', 2);
N('Norbert','m','germ','jasny z Północy','Od germańskiego nord, czyli „północ”, i berht, czyli „jasny, sławny”.','Norbi|Norbercik|Bercik','Norbercie','6.6','Norbert (ang., fr., niem.)|Norberto (wł., hiszp.)',
 'Spokojny, inteligentny i wytrwały. Norbert lubi porządek i robi rzeczy dokładnie.',
 'W miłości stały i wierny.',
 'Pasują do niego technika, nauka, finanse i IT.', 3);
N('Arkadiusz','m','gr','z Arkadii','Od greckiego Arkadios, czyli „pochodzący z Arkadii”, krainy uchodzącej za szczęśliwą.','Arek|Areczek|Aro','Arkadiuszu','12.1|13.11|4.3','Arcadius (ang.)|Arcadio (wł., hiszp.)',
 'Pogodny, towarzyski i lubiący spokój. Arkadiusz ceni dobre życie i umie się nim cieszyć.',
 'W miłości ciepły i lojalny.',
 'Odnajduje się w handlu, turystyce, technice i usługach.', 3);
N('Radosław','m','slow','radujący się sławą','Imię słowiańskie: „rad” (radosny, chętny) i „sława”.','Radek|Radzio|Radeczek','Radosławie','8.9|13.2|8.4','Radoslav (czes., serb.)',
 'Radosny, energiczny i towarzyski. Radosław wnosi optymizm i lubi działać z ludźmi.',
 'W miłości ciepły i szczery.',
 'Pasują do niego sprzedaż, media, sport i zarządzanie.', 3);
N('Bartłomiej','m','aram','syn Tolmaja','Od aramejskiego bar Talmaj, czyli „syn Tolmaja”. Święty Bartłomiej był apostołem.','Bartek|Bartuś|Bartosz|Bartolo','Bartłomieju','24.8','Bartholomew (ang.)|Barthélemy (fr.)|Bartholomäus (niem.)|Bartolomeo (wł.)|Bartolomé (hiszp.)',
 'Rzetelny i życzliwy. Bartłomiej ma w sobie spokojną siłę i poczucie humoru.',
 'W miłości wierny i troskliwy.',
 'Odnajduje się w technice, rzemiośle, sporcie i edukacji.', 2);
N('Stefan','m','gr','uwieńczony','Od greckiego stephanos, czyli „wieniec, korona”. Święty Szczepan (Stefan) był pierwszym męczennikiem.','Stefek|Stefcio|Stefuś','Stefanie','26.12|16.8|2.9','Stephen, Steven (ang.)|Étienne (fr.)|Stefan (niem.)|Stefano (wł.)|Esteban (hiszp.)',
 'Godny i rzetelny. Stefan zdobywa laury pracą i wytrwałością. Jest kulturalny i lojalny.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego nauka, prawo, edukacja i zarządzanie.', 3);
N('Władysław','m','slow','władający sławą','Imię słowiańskie: „władać” i „sława”. Imię wielu królów Polski, m.in. Władysława Jagiełły.','Władek|Władzio|Władeczek','Władysławie','27.6|25.9|12.6','Vladislav (czes., ros.)|Ladislaus (niem.)|Ladislao (wł., hiszp.)',
 'Silny, odpowiedzialny i z naturalnym autorytetem. Władysław wie, jak prowadzić innych.',
 'W miłości stały i opiekuńczy.',
 'Odnajduje się w zarządzaniu, wojsku, polityce i rzemiośle.', 3);
N('Czesław','m','slow','czczący sławę','Imię słowiańskie: „cześć” (cześć, honor) i „sława”.','Czesiek|Czesio|Czesiu','Czesławie','20.7|12.6','Česlav (czes.)',
 'Honorowy, rzetelny i spokojny. Czesław ceni słowo dane i stare dobre zasady.',
 'W miłości wierny i oddany.',
 'Pasują do niego rzemiosło, rolnictwo, administracja i technika.', 4);
N('Zenon','m','gr','należący do Zeusa','Od greckiego Zenon, czyli „należący do Zeusa”.','Zenek|Zenuś|Zenio','Zenonie','12.4|23.6|22.12','Zeno (ang.)|Zénon (fr.)|Zenone (wł.)|Zenón (hiszp.)',
 'Pogodny filozof. Zenon ma dystans i zdrowy rozsądek, nie lubi pośpiechu.',
 'W miłości spokojny i wierny.',
 'Odnajduje się w rzemiośle, rolnictwie i technice.', 4);
N('Eugeniusz','m','gr','szlachetnie urodzony','Od greckiego eugenes, czyli „dobrze urodzony, szlachetny”.','Gienek|Geniu|Eugeniuszek','Eugeniuszu','13.7|30.12|6.9','Eugene (ang.)|Eugène (fr.)|Eugen (niem.)|Eugenio (wł., hiszp.)',
 'Kulturalny i życzliwy. Eugeniusz ma szlachetne maniery i dobre serce.',
 'W miłości szarmancki i wierny.',
 'Pasują do niego edukacja, kultura i administracja.', 4);
N('Witold','m','lit','pan lasu (znaczenie niepewne)','Imię litewskie: Vytautas, wielki książę Litwy. Spolszczona forma Witold. Znaczenie niepewne.','Witek|Witoldek|Wituś','Witoldzie','15.6|12.10|12.11','Vytautas (lit.)|Witold (niem.)',
 'Dumny i ambitny jak wielki książę. Witold ma w sobie siłę i rozwagę.',
 'W miłości wierny i stanowczy.',
 'Odnajduje się w zarządzaniu, nauce, prawie i sztuce.', 3);
N('Wacław','m','slow','bardziej sławny','Imię słowiańskie (czes. Václav): „więcej” i „sława”. Święty Wacław jest patronem Czech.','Wacek|Wacio|Wacuś','Wacławie','28.9','Wenceslas (ang., fr.)|Wenzel (niem.)|Venceslao (wł.)|Václav (czes.)',
 'Dobry gospodarz i życzliwy sąsiad. Wacław jest spokojny, rzetelny i ceni tradycję.',
 'W miłości wierny i spokojny.',
 'Pasują do niego rolnictwo, rzemiosło i administracja.', 4);
N('Bolesław','m','slow','większa sława','Imię słowiańskie: „bole” (więcej, bardziej) i „sława”. Imię Bolesława Chrobrego, pierwszego króla Polski.','Bolek|Bolko|Bolcio','Bolesławie','19.8','Boleslav (czes.)|Boleslaus (niem.)',
 'Odważny, ambitny i dumny. Bolesław lubi duże wyzwania i nie boi się walki.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w zarządzaniu, polityce, sporcie i wojsku.', 4);
N('Ludwik','m','germ','sławny w boju','Od germańskiego Hludwig: hlud, czyli „sławny”, i wig, czyli „walka”.','Ludwiczek|Lutek|Ludek','Ludwiku','25.8|19.8|9.10','Louis (ang., fr.)|Ludwig (niem.)|Luigi (wł.)|Luis (hiszp.)',
 'Kulturalny i ambitny. Ludwik łączy dumę z dobrym wychowaniem.',
 'W miłości szarmancki i wierny.',
 'Pasują do niego sztuka, muzyka, prawo i nauka.', 3);
N('Julian','m','lac','z rodu Juliuszów','Od rzymskiego Iulianus, „należący do rodu Juliuszów”.','Julek|Julcio|Julo','Julianie','9.1|28.1|18.10','Julian (ang., niem.)|Julien (fr.)|Giuliano (wł.)|Julián (hiszp.)',
 'Twórczy, wrażliwy i błyskotliwy. Julian ma artystyczną duszę i dużo uroku.',
 'W miłości romantyczny i oddany.',
 'Odnajduje się w literaturze, sztuce, nauce i mediach.', 1);
N('Tymon','m','gr','szanowany','Od greckiego Timon, od słowa time, czyli „cześć, szacunek”.','Tymek|Tymuś|Tymo','Tymonie','19.4','Timon (ang., fr., niem.)|Timone (wł.)',
 'Pewny siebie, odważny i lubiany. Tymon ma charyzmę i poczucie humoru.',
 'W miłości wierny i zabawny.',
 'Pasują do niego sport, biznes, media i sztuka.', 1);
N('Tymoteusz','m','gr','czczący Boga','Od greckiego Timotheos: time, czyli „cześć”, i theos, czyli „Bóg”.','Tymek|Tymuś|Tim','Tymoteuszu','26.1|22.8|19.12','Timothy (ang.)|Timothée (fr.)|Timotheus (niem.)|Timoteo (wł., hiszp.)',
 'Rozważny, mądry i lojalny. Tymoteusz jest dobrym uczniem i dobrym nauczycielem.',
 'W miłości wierny i troskliwy.',
 'Odnajduje się w nauce, edukacji, IT i medycynie.', 1);
N('Gabriel','m','hebr','Bóg jest moją siłą','Od hebrajskiego Gawri’el, czyli „Bóg jest moją siłą”. Archanioł Gabriel zwiastował narodziny Jezusa.','Gabryś|Gabi|Gabrysiek','Gabrielu','29.9|24.3|27.2','Gabriel (ang., fr., niem., hiszp.)|Gabriele (wł.)',
 'Komunikatywny i pełen nadziei. Gabriel umie przekazywać dobre wieści i podnosić innych na duchu.',
 'W miłości czuły i romantyczny.',
 'Pasują do niego media, muzyka, edukacja i dyplomacja.', 1);
N('Miłosz','m','slow','miły','Imię słowiańskie od słowa „miły”, czyli „miły, kochany”. Rozsławił je Czesław Miłosz, laureat Nagrody Nobla.','Miłoszek|Miłek|Miło','Miłoszu','25.1','Miloš (czes., serb.)',
 'Wrażliwy, inteligentny i życzliwy. Miłosz ma dar słowa i głębokie przemyślenia.',
 'W miłości czuły i oddany.',
 'Odnajduje się w literaturze, sztuce, psychologii i nauce.', 1);
N('Natan','m','hebr','dany przez Boga','Od hebrajskiego Natan, czyli „dał” (Bóg dał). Biblijny prorok Natan doradzał królowi Dawidowi.','Natek|Natuś|Nati','Natanie','24.5|25.12','Nathan (ang., fr., niem.)|Natan (hiszp., wł.)',
 'Mądry i szczery. Natan mówi prawdę, nawet niewygodną, i umie doradzić.',
 'W miłości wierny i szczery.',
 'Pasują do niego prawo, doradztwo, nauka i IT.', 1);
N('Olaf','m','skand','potomek przodków','Od staronordyckiego Anleifr: anu, czyli „przodek”, i leifr, czyli „potomek, dziedzic”.','Olafek|Olo|Oluś','Olafie','29.7','Olaf (niem., ang.)|Olav, Ole (skand.)',
 'Spokojny, silny i lojalny jak wiking z dobrym sercem. Olaf lubi przyrodę i przygody.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w sporcie, technice, nawigacji i rzemiośle.', 1);
N('Borys','m','slow','walczący o sławę','Imię słowiańskie, prawdopodobnie skrót od Borysław: „bor” (walka) i „sława”.','Borysek|Boryś|Bori','Borysie','10.8','Boris (ros., niem., ang.)|Borys (ukr.)',
 'Silny, odważny i zdecydowany. Borys broni swojego zdania i ludzi, na których mu zależy.',
 'W miłości namiętny i lojalny.',
 'Pasują do niego sport, wojsko, technika i biznes.', 2);
N('Emil','m','lac','gorliwy','Od rzymskiego rodu Emiliuszów, łączonego z aemulus, czyli „gorliwy, współzawodniczący”.','Emilek|Emi|Milek','Emilu','22.5|28.5','Emil (ang., niem.)|Émile (fr.)|Emilio (wł., hiszp.)',
 'Pracowity, pomysłowy i dobry kolega. Emil lubi rywalizację, ale fair play.',
 'W miłości wierny i czuły.',
 'Odnajduje się w nauce, IT, sporcie i rzemiośle.', 2);
N('Marian','m','lac','należący do Marii','Od łacińskiego Marianus, czyli „należący do Mariusza” albo „poświęcony Maryi”.','Marianek|Maniek|Marianku','Marianie','30.4|17.10','Marian (ang.)|Marien (fr.)|Mariano (wł., hiszp.)',
 'Życzliwy, spokojny i pracowity. Marian jest opoką rodziny i dobrym sąsiadem.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego rzemiosło, rolnictwo, edukacja i technika.', 4);
N('Mieczysław','m','slow','sławny mieczem','Imię słowiańskie: „miecz” i „sława”. Bywa łączone z imieniem Mieszko.','Mietek|Miecio|Mieciu','Mieczysławie','1.1','Mečislav (czes.)',
 'Odważny i stanowczy. Mieczysław ma silny charakter i poczucie obowiązku.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w technice, wojsku, rzemiośle i administracji.', 4);
N('Bronisław','m','slow','broniący sławy','Imię słowiańskie: „bronić” i „sława”.','Bronek|Bronio|Broniu','Bronisławie','1.9|18.8','Bronislav (czes.)',
 'Odpowiedzialny obrońca rodziny i wartości. Bronisław jest spokojny, ale twardy.',
 'W miłości opiekuńczy i stały.',
 'Pasują do niego służby, rzemiosło, rolnictwo i technika.', 4);
N('Zygmunt','m','germ','obrońca zwycięstwa','Od germańskiego sigu, czyli „zwycięstwo”, i munt, czyli „ochrona”. Imię królów Polski z dynastii Jagiellonów i Wazów.','Zyga|Zygmuś|Zygi','Zygmuncie','2.5','Sigmund (niem., ang.)|Sigismond (fr.)|Sigismondo (wł.)|Segismundo (hiszp.)',
 'Mądry i rozważny władca. Zygmunt ceni kulturę, porządek i dobre decyzje.',
 'W miłości wierny i szarmancki.',
 'Odnajduje się w zarządzaniu, prawie, kulturze i nauce.', 4);
N('Jarosław','m','slow','mocny w sławie','Imię słowiańskie: „jary” (silny, gorący, wiosenny) i „sława”.','Jarek|Jareczek|Jaro','Jarosławie','25.4|21.1|7.6','Jaroslav (czes.)|Jarosław (ros.)',
 'Energiczny, ambitny i stanowczy. Jarosław lubi działać i ma silną wolę.',
 'W miłości namiętny i lojalny.',
 'Pasują do niego biznes, polityka, technika i sport.', 3);
N('Bogusław','m','slow','sławiący Boga','Imię słowiańskie: „bóg” i „sława”. Imię książąt pomorskich.','Bogusiek|Boguś|Bogo','Bogusławie','18.12|23.9','Bohuslav (czes.)',
 'Pobożny w najlepszym sensie: uczciwy i dobry. Bogusław ma spokój i wierność zasadom.',
 'W miłości wierny i stały.',
 'Odnajduje się w edukacji, administracji i rzemiośle.', 4);
N('Kajetan','m','lac','z Gaety','Od łacińskiego Caietanus, czyli „pochodzący z Gaety”, miasta we Włoszech.','Kajtek|Kajtuś|Kaj','Kajetanie','7.8','Cajetan (ang., niem.)|Gaétan (fr.)|Gaetano (wł.)|Cayetano (hiszp.)',
 'Pogodny, pomysłowy i pełen uroku. Kajetan łączy dawny wdzięk z nowoczesną energią.',
 'W miłości czuły i lojalny.',
 'Pasują do niego sztuka, nauka, media i przedsiębiorczość.', 1);
N('Cezary','m','lac','cesarski','Od łacińskiego Caesar, przydomka rodu Juliuszów, który stał się tytułem cesarzy.','Czarek|Cezar|Czaruś','Cezary','27.8|25.2|27.12','Caesar (ang.)|César (fr., hiszp.)|Cesare (wł.)',
 'Pewny siebie i ambitny. Cezary lubi być liderem i ma w sobie dużo uroku.',
 'W miłości namiętny i opiekuńczy.',
 'Odnajduje się w biznesie, prawie, mediach i polityce.', 3);
N('Fryderyk','m','germ','władca pokoju','Od germańskiego fridu, czyli „pokój”, i ric, czyli „władca”. Imię Fryderyka Chopina.','Fryc|Fredek|Fryderyczek','Fryderyku','5.3|29.11','Frederick (ang.)|Frédéric (fr.)|Friedrich (niem.)|Federico (wł., hiszp.)',
 'Wrażliwy artysta z wewnętrzną siłą. Fryderyk ma talent i dobre maniery.',
 'W miłości romantyczny i wierny.',
 'Pasują do niego muzyka, sztuka, dyplomacja i nauka.', 2);
N('Feliks','m','lac','szczęśliwy','Od łacińskiego felix, czyli „szczęśliwy, pomyślny”.','Felek|Feluś|Feli','Feliksie','20.11|30.5|14.1','Felix (ang., niem.)|Félix (fr., hiszp.)|Felice (wł.)',
 'Pogodny szczęściarz. Feliks ma lekkość i optymizm, które przyciągają dobre okazje.',
 'W miłości wesoły i czuły.',
 'Odnajduje się w sztuce, edukacji, biznesie i mediach.', 1);
N('Teodor','m','gr','dar Boga','Od greckiego Theodoros: theos, czyli „Bóg”, i doron, czyli „dar”.','Teoś|Teo|Tedi|Tedzio','Teodorze','9.11|20.4|24.9','Theodore (ang.)|Théodore (fr.)|Theodor (niem.)|Teodoro (wł., hiszp.)|Fiodor (ros.)',
 'Mądry, łagodny i kreatywny. Teodor ma w sobie spokój i dużo wyobraźni.',
 'W miłości czuły i wierny.',
 'Pasują do niego nauka, sztuka, edukacja i medycyna.', 1);
N('Ksawery','m','bask','nowy dom','Od baskijskiego Etxeberri, czyli „nowy dom”, przez nazwisko świętego Franciszka Ksawerego.','Ksawerek|Ksawi|Xavi','Ksawery','3.12','Xavier (ang., fr.)|Xaver (niem.)|Saverio (wł.)|Javier (hiszp.)',
 'Odważny podróżnik i misjonarz z natury. Ksawery lubi poznawać świat i ludzi.',
 'W miłości wierny i szczery.',
 'Odnajduje się w podróżach, dyplomacji, edukacji i biznesie.', 1);
N('Maksymilian','m','lac','największy','Od łacińskiego maximus, czyli „największy”. Święty Maksymilian Kolbe oddał życie za współwięźnia w Auschwitz.','Maks|Maksio|Maksiu|Max','Maksymilianie','14.8|12.10','Maximilian (ang., niem.)|Maximilien (fr.)|Massimiliano (wł.)|Maximiliano (hiszp.)',
 'Ambitny i szlachetny. Maksymilian sięga wysoko, ale ma też wielkie serce.',
 'W miłości oddany i opiekuńczy.',
 'Pasują do niego zarządzanie, nauka, medycyna i sport.', 1);
N('Fabian','m','lac','z rodu Fabiuszów','Od rzymskiego rodu Fabiuszów, łączonego z faba, czyli „bób”.','Fabek|Fabi|Fabianek','Fabianie','20.1','Fabian (ang., niem.)|Fabien (fr.)|Fabiano (wł.)|Fabián (hiszp.)',
 'Wesoły, towarzyski i pomysłowy. Fabian lubi ludzi i dobrą zabawę.',
 'W miłości wesoły i szczery.',
 'Odnajduje się w mediach, handlu, sporcie i gastronomii.', 2);
N('Albert','m','germ','jaśniejący szlachetnością','Od germańskiego Adalbert: adal, czyli „szlachetny”, i berht, czyli „jasny”. Odpowiednik imienia Wojciech.','Albercik|Alek|Bercik','Albercie','15.11|7.8','Albert (ang., fr., niem.)|Alberto (wł., hiszp.)',
 'Inteligentny, szlachetny i dociekliwy. Albert lubi rozumieć świat i pomagać ludziom.',
 'W miłości wierny i spokojny.',
 'Pasują do niego nauka, medycyna, IT i edukacja.', 2);
N('Benedykt','m','lac','błogosławiony','Od łacińskiego benedictus, czyli „błogosławiony”. Święty Benedykt jest patronem Europy.','Benek|Bendek|Benio','Benedykcie','11.7|21.3','Benedict (ang.)|Benoît (fr.)|Benedikt (niem.)|Benedetto (wł.)|Benito (hiszp.)',
 'Spokojny, mądry i uporządkowany. Benedykt ceni harmonię, pracę i ciszę.',
 'W miłości wierny i spokojny.',
 'Odnajduje się w nauce, edukacji, rzemiośle i ogrodnictwie.', 2);
N('Błażej','m','lac','jąkała (znaczenie dawne)','Od łacińskiego Blasius, łączonego z blaesus, czyli „jąkający się, sepleniący”. Święty Błażej chroni od chorób gardła.','Błażejek|Błażek','Błażeju','3.2','Blaise (ang., fr.)|Blasius (niem.)|Biagio (wł.)|Blas (hiszp.)',
 'Pogodny i pomocny. Błażej ma dobre serce i lubi naprawiać to, co zepsute.',
 'W miłości ciepły i wierny.',
 'Odnajduje się w medycynie, rzemiośle, technice i edukacji.', 2);
N('Eryk','m','skand','wiecznie panujący','Od staronordyckiego Eiríkr: ei, czyli „zawsze”, i ríkr, czyli „władca”.','Eryczek|Ery|Rick','Eryku','18.5|9.2','Eric (ang., fr.)|Erik (niem., skand.)|Erico (wł.)|Erico (hiszp.)',
 'Odważny i niezależny. Eryk ma w sobie ducha odkrywcy i lubi samodzielność.',
 'W miłości wierny i opiekuńczy.',
 'Pasują do niego technika, sport, IT i podróże.', 2);
N('Juliusz','m','lac','z rodu Juliuszów','Od rzymskiego rodu Juliuszów, do którego należał Juliusz Cezar. Juliusz Słowacki był wielkim poetą romantyzmu.','Julek|Juluś|Jules','Juliuszu','12.4|19.8','Julius (ang., niem.)|Jules (fr.)|Giulio (wł.)|Julio (hiszp.)',
 'Ambitny romantyk. Juliusz ma talent, dumę i wielką wrażliwość.',
 'W miłości namiętny i romantyczny.',
 'Odnajduje się w literaturze, sztuce, polityce i prawie.', 2);
N('Leonard','m','germ','silny jak lew','Od germańskiego leon (lew) i hard (silny, mężny).','Leoś|Leo|Leonek','Leonardzie','6.11','Leonard (ang., niem.)|Léonard (fr.)|Leonardo (wł., hiszp.)',
 'Twórczy i wszechstronny, jak Leonardo da Vinci. Leonard łączy siłę z wyobraźnią.',
 'W miłości czuły i wierny.',
 'Pasują do niego sztuka, nauka, inżynieria i projektowanie.', 2);
N('Lucjan','m','lac','świetlisty','Od łacińskiego Lucianus, od lux, czyli „światło”.','Lucek|Lucuś|Lucjanek','Lucjanie','7.1|13.6','Lucian (ang.)|Lucien (fr.)|Luciano (wł., hiszp.)',
 'Bystry i dowcipny. Lucjan ma jasny umysł i dar słowa.',
 'W miłości wierny i zabawny.',
 'Odnajduje się w mediach, literaturze, nauce i edukacji.', 3);
N('Seweryn','m','lac','surowy, poważny','Od łacińskiego severus, czyli „surowy, poważny”.','Sewek|Sewerynek|Siwy','Sewerynie','8.1|23.10','Severin (ang., niem., fr.)|Severino (wł., hiszp.)',
 'Poważny, rzetelny i godny zaufania. Seweryn ma zasady i ich się trzyma.',
 'W miłości stały i wierny.',
 'Pasują do niego prawo, nauka, finanse i medycyna.', 2);
N('Tobiasz','m','hebr','Bóg jest dobry','Od hebrajskiego Towijjahu, czyli „Bóg jest dobry”. Biblijna Księga Tobiasza opowiada o podróży z archaniołem Rafałem.','Tobi|Tobek|Tobiaszek','Tobiaszu','13.6|2.11','Tobias (ang., niem., hiszp.)|Tobie (fr.)|Tobia (wł.)',
 'Dobry, cierpliwy i ufny. Tobiasz wierzy w ludzi i ma w sobie łagodną odwagę.',
 'W miłości wierny i troskliwy.',
 'Odnajduje się w medycynie, edukacji, podróżach i opiece.', 1);
N('Wincenty','m','lac','zwyciężający','Od łacińskiego vincens, czyli „zwyciężający”.','Wicek|Wincuś|Wincek','Wincenty','22.1|5.4|19.7','Vincent (ang., fr.)|Vinzenz (niem.)|Vincenzo (wł.)|Vicente (hiszp.)',
 'Wytrwały i pomocny. Wincenty nie poddaje się łatwo i chętnie pomaga potrzebującym.',
 'W miłości wierny i dobry.',
 'Pasują do niego medycyna, praca społeczna, rzemiosło i sztuka.', 1);
N('Kornel','m','lac','z rodu Korneliuszów','Od łacińskiego Cornelius, rodu Korneliuszów; nazwa łączona z cornu, czyli „róg”. Kornel Makuszyński pisał dla dzieci.','Kornelek|Kori|Nelek','Kornelu','16.9','Cornelius (ang., niem.)|Corneille (fr.)|Cornelio (wł., hiszp.)',
 'Pogodny, twórczy i inteligentny. Kornel lubi książki, humor i dobre pomysły.',
 'W miłości ciepły i wierny.',
 'Odnajduje się w literaturze, edukacji, sztuce i nauce.', 1);
N('Marcel','m','lac','poświęcony Marsowi','Od łacińskiego Marcellus, zdrobnienia od Marcus (od boga Marsa). W kalendarzu jako Marceli.','Marcelek|Celek|Marcelo','Marcelu','16.1|19.2|14.7','Marcel (fr., ang., niem.)|Marcello (wł.)|Marcelo (hiszp.)',
 'Energiczny, towarzyski i błyskotliwy. Marcel lubi się wyróżniać i ma swój styl.',
 'W miłości namiętny i szczery.',
 'Pasują do niego sport, sztuka, media i biznes.', 1);
N('Szczepan','m','gr','uwieńczony','Staropolska forma imienia Stefan, od greckiego stephanos, czyli „wieniec”. Na świętego Szczepana obsypuje się owsem.','Szczepek|Szczepcio','Szczepanie','26.12|3.8','Stephen (ang.)|Étienne (fr.)|Stephan (niem.)|Stefano (wł.)|Esteban (hiszp.)',
 'Spokojny, rzetelny i oddany. Szczepan ma w sobie stałość i odwagę przekonań.',
 'W miłości wierny i stały.',
 'Odnajduje się w rzemiośle, rolnictwie, edukacji i duszpasterstwie.', 3);
N('Sylwester','m','lac','leśny','Od łacińskiego silvester, czyli „leśny”, od silva, „las”. Ostatni dzień roku nosi nazwę od papieża Sylwestra I.','Sylwek|Sylwuś|Sly','Sylwestrze','31.12|26.11','Sylvester (ang., niem.)|Sylvestre (fr.)|Silvestro (wł.)|Silvestre (hiszp.)',
 'Towarzyski i wesoły, dusza każdej zabawy. Sylwester lubi świętować i łączyć ludzi.',
 'W miłości wesoły i lojalny.',
 'Pasują do niego gastronomia, turystyka, media i handel.', 3);
N('Walenty','m','lac','zdrowy, silny','Od łacińskiego valens, czyli „zdrowy, silny”. Święty Walenty jest patronem zakochanych.','Walek|Waluś|Walentek','Walenty','14.2','Valentine (ang.)|Valentin (fr., niem.)|Valentino (wł.)|Valentín (hiszp.)',
 'Romantyczny i silny. Walenty ma wielkie serce i lubi okazywać uczucia.',
 'W miłości romantyczny i oddany.',
 'Odnajduje się w medycynie, sztuce, rzemiośle i usługach.', 3);
N('Wawrzyniec','m','lac','z Laurentum, uwieńczony laurem','Od łacińskiego Laurentius, czyli „pochodzący z Laurentum”, łączonego z laurus, „wawrzyn”. Na świętego Wawrzyńca spadają Perseidy.','Wawrzek|Wawrzuś|Laurek','Wawrzyńcze','10.8','Lawrence (ang.)|Laurent (fr.)|Lorenz (niem.)|Lorenzo (wł., hiszp.)',
 'Odważny i pogodny. Wawrzyniec ma poczucie humoru nawet w trudnych chwilach.',
 'W miłości ciepły i wierny.',
 'Pasują do niego gastronomia, astronomia, rzemiosło i edukacja.', 4);
N('Bruno','m','germ','brązowy','Od germańskiego brun, czyli „brązowy”, kojarzonego z niedźwiedziem.','Brunek|Bruni|Brunuś','Brunonie','6.10|15.10','Bruno (ang., niem., wł., hiszp.)|Bruno (fr.)',
 'Silny, spokojny i dobroduszny jak niedźwiedź. Bruno jest lojalny i opiekuńczy.',
 'W miłości wierny i ciepły.',
 'Odnajduje się w sporcie, rzemiośle, technice i edukacji.', 1);
N('Ernest','m','germ','poważny, stanowczy','Od germańskiego ernust, czyli „powaga, stanowczość”.','Ernuś|Ernie|Ernek','Erneście','12.1|13.7','Ernest (ang., fr.)|Ernst (niem.)|Ernesto (wł., hiszp.)',
 'Szczery i stanowczy. Ernest mówi wprost i bierze życie na serio, ale z klasą.',
 'W miłości wierny i stały.',
 'Pasują do niego literatura, prawo, nauka i dziennikarstwo.', 2);
N('Gustaw','m','skand','laska Gotów (znaczenie niepewne)','Ze szwedzkiego Gustav, prawdopodobnie „laska, podpora Gotów”. Imię szwedzkich królów; Gustaw z „Dziadów” to romantyczny kochanek.','Gucio|Gutek|Gustek','Gustawie','2.8|27.11','Gustav (niem., skand.)|Gustave (fr.)|Gustavo (wł., hiszp.)',
 'Romantyczny i z temperamentem. Gustaw ma bogate życie wewnętrzne i dużo uroku.',
 'W miłości namiętny i romantyczny.',
 'Odnajduje się w sztuce, literaturze, muzyce i nauce.', 2);
N('Remigiusz','m','lac','wioślarz','Od łacińskiego remigius, od remex, czyli „wioślarz”.','Remek|Remi|Remik','Remigiuszu','1.10','Remy (ang.)|Rémi (fr.)|Remigius (niem.)|Remigio (wł., hiszp.)',
 'Wytrwały i spokojny. Remigiusz konsekwentnie płynie do celu, nie zważając na fale.',
 'W miłości wierny i stały.',
 'Pasują do niego sport, technika, zarządzanie i medycyna.', 3);
N('Ireneusz','m','gr','pokojowy','Od greckiego eirene, czyli „pokój”.','Irek|Ireczek|Iruś','Ireneuszu','28.6','Irenaeus (ang.)|Irénée (fr.)|Irenäus (niem.)|Ireneo (wł., hiszp.)',
 'Spokojny i dyplomatyczny. Ireneusz unika kłótni i umie godzić ludzi.',
 'W miłości łagodny i wierny.',
 'Odnajduje się w mediacjach, edukacji, administracji i technice.', 3);
N('Hieronim','m','gr','święte imię','Od greckiego Hieronymos: hieros, czyli „święty”, i onoma, czyli „imię”. Święty Hieronim przełożył Biblię na łacinę.','Hirek|Hieronimek|Romek','Hieronimie','30.9','Jerome (ang.)|Jérôme (fr.)|Hieronymus (niem.)|Girolamo (wł.)|Jerónimo (hiszp.)',
 'Uczony i dociekliwy. Hieronim kocha książki i wiedzę, ma ironiczne poczucie humoru.',
 'W miłości wierny i spokojny.',
 'Pasują do niego nauka, tłumaczenia, edukacja i literatura.', 4);
N('Lech','m','slow','praojciec Polaków','Imię legendarnego praojca Polaków, brata Czecha i Rusa. Od niego pochodzi dawna nazwa Polaków: Lechici.','Lesio|Lechu|Leszek','Lechu','12.8','Lech (pol.)',
 'Twardy, dumny i patriotyczny. Lech ma przywódcze cechy i silne korzenie.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w polityce, wojsku, technice i zarządzaniu.', 3);
N('Iwo','m','germ','cis','Od germańskiego iv, czyli „cis”, drzewo trwałe i odporne. Święty Iwo jest patronem prawników.','Iwek|Iwuś','Iwonie','19.5','Yves (fr.)|Ivo (niem., wł., ang.)',
 'Sprawiedliwy i wytrwały. Iwo ma silne poczucie racji i umie jej bronić.',
 'W miłości wierny i stały.',
 'Pasują do niego prawo, nauka, IT i sport.', 2);
N('Alan','m','celt','skała, przystojny (znaczenie niepewne)','Prawdopodobnie celtyckie, tłumaczone jako „skała”, „przystojny” albo „mały”.','Alanek|Ali|Al','Alanie','14.10','Alan (ang.)|Alain (fr.)|Alano (wł., hiszp.)',
 'Spokojny, pewny siebie i lojalny. Alan nie lubi zbędnych słów.',
 'W miłości wierny i opiekuńczy.',
 'Odnajduje się w IT, sporcie, technice i biznesie.', 2);
N('Nataniel','m','hebr','dar Boga','Od hebrajskiego Natan’el, czyli „Bóg dał”.','Natek|Nati|Nat','Natanielu','4.2','Nathaniel (ang.)|Nathanaël (fr.)|Natanael (niem., hiszp.)|Natanaele (wł.)',
 'Szczery i otwarty. Nataniel ma w sobie dobroć i jasne intencje.',
 'W miłości wierny i czuły.',
 'Pasują do niego nauka, edukacja, sztuka i IT.', 1);
N('Edmund','m','ang','obrońca bogactwa','Od staroangielskiego Eadmund: ead, czyli „bogactwo, szczęście”, i mund, czyli „ochrona”.','Edek|Mundek|Edzio','Edmundzie','16.11|20.11','Edmund (ang., niem.)|Edmond (fr.)|Edmondo (wł.)|Edmundo (hiszp.)',
 'Rozważny i opiekuńczy. Edmund strzeże tego, co ważne, i myśli długofalowo.',
 'W miłości wierny i szarmancki.',
 'Odnajduje się w finansach, prawie, nauce i administracji.', 4);
N('Oliwier','m','lac','oliwka','Od łacińskiego oliva, czyli „oliwka”, symbol pokoju. Oliwier był towarzyszem Rolanda w średniowiecznej pieśni.','Oli|Oliwierek|Olo','Oliwierze','11.7|27.5','Oliver (ang., niem.)|Olivier (fr.)|Oliviero (wł.)|Oliverio (hiszp.)',
 'Pogodny, życzliwy i pomysłowy. Oliwier umie łagodzić spory i zjednywać ludzi.',
 'W miłości czuły i lojalny.',
 'Pasują do niego sztuka, IT, dyplomacja i sport.', 1);
N('Jeremi','m','hebr','Bóg wywyższa','Od hebrajskiego Jirmejahu, czyli „Bóg wywyższa”. Imię proroka Jeremiasza.','Jerek|Jeremek|Jerry','Jeremi','1.5','Jeremy (ang.)|Jérémie (fr.)|Jeremias (niem.)|Geremia (wł.)|Jeremías (hiszp.)',
 'Wrażliwy i mądry. Jeremi ma w sobie dojrzałość i głębokie przemyślenia.',
 'W miłości wierny i czuły.',
 'Odnajduje się w literaturze, nauce, sztuce i psychologii.', 1);

window.IMIONA = I;
