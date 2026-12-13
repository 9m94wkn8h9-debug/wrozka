// Teksty horoskopu dziennego. Pisane od podstaw dla tego serwisu, forma „ty”, bez form zależnych od płci.
// Indeks domu 1–12 = dom liczony od znaku czytelnika (metoda domów słonecznych).

// Krótkie nazwy dziedzin życia (do zdań „u ciebie dotyczy to…”)
export const DOM = [, 'ciebie, twojego wyglądu i własnych planów', 'pieniędzy i poczucia bezpieczeństwa', 'rozmów, wiadomości i krótkich wyjazdów', 'domu i rodziny', 'miłości, przyjemności i dzieci', 'codziennej pracy i zdrowia', 'związku i współpracy', 'wspólnych pieniędzy i bliskości', 'podróży, nauki i dalekich planów', 'kariery i ambicji', 'przyjaciół i planów na przyszłość', 'odpoczynku i spraw ukrytych'];
export const DOMK = [, 'ty i twoje plany', 'pieniądze', 'rozmowy i sprawy do załatwienia', 'dom i rodzina', 'miłość i przyjemności', 'praca i zdrowie', 'związek i współpraca', 'bliskość i wspólne finanse', 'podróże i nauka', 'kariera', 'przyjaciele i plany', 'odpoczynek i wyciszenie'];

// Nagłówek dnia (wg domu Księżyca)
export const NAGLOWEK = [,
  ['Twój dzień: działaj po swojemu', 'Więcej energii i odwagi', 'Postaw dziś na siebie'],
  ['Dzień konkretów i pieniędzy', 'Zadbaj o to, co już masz', 'Spokój i poczucie bezpieczeństwa'],
  ['Dzień rozmów i wiadomości', 'Słowa otwierają dziś drzwi', 'Dużo spraw do załatwienia'],
  ['Dom i bliscy na pierwszym planie', 'Czas dla rodziny', 'Wróć do swojego gniazda'],
  ['Dzień radości i romansu', 'Miłość i przyjemności', 'Baw się, twórz, kochaj'],
  ['Porządek i zdrowe nawyki', 'Dzień sumiennej pracy', 'Drobne sprawy, duże efekty'],
  ['Dzień dla dwojga', 'Współpraca i kompromis', 'Inni grają dziś pierwsze skrzypce'],
  ['Głębokie emocje i ważne rozliczenia', 'Szczerość ponad wszystko', 'Domknij zaległe sprawy'],
  ['Szersze horyzonty', 'Dzień planów i nauki', 'Ciągnie cię w świat'],
  ['Dzień kariery i ambicji', 'Pokaż, co potrafisz', 'Cel na wyciągnięcie ręki'],
  ['Przyjaciele i nowe kontakty', 'Siła w grupie', 'Myśl o przyszłości'],
  ['Zwolnij i odpocznij', 'Dzień ciszy i intuicji', 'Czas na regenerację'],
];

// Ogólna ocena dnia (1–5 gwiazdek)
export const OGOLNIE = [,
  ['To jeden z trudniejszych dni w tym miesiącu, więc nie wymagaj od siebie zbyt wiele.', 'Dzień prosi o ostrożność i cierpliwość: lepiej zrobić mniej, ale dobrze.', 'Niebo raczej nie pomaga, ale znając przeszkody, łatwiej je ominąć.', 'Dziś opłaca się spokój. Odłóż ważne decyzje, jeśli tylko możesz.'],
  ['Dzień ma swoje wyboje, ale nie brakuje w nim dobrych chwil.', 'Więcej tu do przeczekania niż do zdobycia, więc postaw na spokojne tempo.', 'Kilka spraw może iść pod górę, dlatego zostaw sobie zapas czasu.', 'Nie wszystko pójdzie gładko, ale z cierpliwością przejdziesz przez ten dzień bez strat.'],
  ['Dzień jest wyrównany: ani bardzo łatwy, ani trudny. Wiele zależy od twojego nastawienia.', 'Spokojny dzień, w którym rutyna dobrze ci posłuży.', 'Dobre i trudniejsze wpływy się równoważą, więc wybieraj swoje bitwy.', 'Zwyczajny dzień z kilkoma dobrymi momentami. Warto je wyłapać.'],
  ['To dobry dzień, w którym wiele spraw układa się po twojej myśli.', 'Niebo ci sprzyja, więc śmiało realizuj plany.', 'Masz wiatr w żagle: wykorzystaj go na to, co naprawdę ważne.', 'Dużo rzeczy idzie dziś łatwiej niż zwykle. Nie zmarnuj tej passy.'],
  ['To jeden z najlepszych dni w miesiącu dla twojego znaku.', 'Gwiazdy wyraźnie ci sprzyjają: dobry moment na ważne kroki.', 'Dzień pełen szans. Działaj odważnie, bo okoliczności są po twojej stronie.', 'Rzadko układa się tak dobrze. Zrób dziś to, co od dawna odkładasz.'],
];

// Księżyc w domu: zdania dla czterech dziedzin (po 3 warianty, żeby w kolejnych dniach się nie powtarzały)
export const MILOSC = [,
  ['Księżyc w twoim znaku dodaje ci wyrazistości: łatwiej pokazujesz, czego chcesz, i trudniej cię przeoczyć.', 'Dziś to ty nadajesz ton w relacji. Twój nastrój szybko udziela się drugiej osobie, więc zacznij dzień od czegoś, co poprawia ci humor.', 'Masz w sobie więcej uroku niż zwykle, a ludzie reagują na twoją spontaniczność. Dobry dzień, żeby wyjść z inicjatywą.'],
  ['W uczuciach liczy się dziś poczucie bezpieczeństwa. Bardziej niż wielkie słowa ujmie cię drobny, konkretny gest.', 'Miłość wyraża się dziś przez troskę o codzienność: wspólny posiłek, prezent bez okazji, pomoc w sprawie, która komuś ciąży.', 'Możesz potrzebować dowodu, że ktoś naprawdę na tobie polega. Powiedz o tym spokojnie, zamiast sprawdzać drugą osobę.'],
  ['Dzień na rozmowy i wiadomości. Krótki, ciepły SMS może zrobić więcej niż długie tłumaczenie.', 'Flirt przychodzi dziś przez słowa: żart, komplement, wymianę wiadomości. W stałym związku warto pogadać o planach na najbliższe dni.', 'Ciekawość zbliża ludzi. Zadaj drugiej osobie pytanie, na które odpowiedź naprawdę cię interesuje, i słuchaj bez przerywania.'],
  ['Serce ciągnie do domu. Najlepiej czujesz się w znanym miejscu, z bliską osobą i bez pośpiechu.', 'Dobry dzień na wspólny wieczór w domu, gotowanie albo rozmowę o rodzinie. Wspomnienia zbliżają bardziej niż nowe atrakcje.', 'Twoja wrażliwość jest dziś większa, a stare urazy łatwiej wracają. Nie rozstrzygaj ważnych spraw w emocjach.'],
  ['To jeden z najbardziej romantycznych dni w miesiącu. Randka, zabawa, flirt: wszystko przychodzi lżej.', 'Księżyc w twojej strefie miłości budzi chęć przyjemności i zabawy. Pozwól sobie na odrobinę szaleństwa we dwoje.', 'Kto szuka miłości, ma dziś lepsze szanse niż zwykle, zwłaszcza tam, gdzie dobrze się bawi. W związku postaw na radość, nie na obowiązki.'],
  ['W uczuciach mniej poezji, więcej codzienności. Miłość pokazujesz dziś przez pomoc i wspólnie załatwione sprawy.', 'Łatwo dziś o drobne pretensje o porządek i obowiązki. Zamiast wytykać, zaproponuj podział zadań.', 'Nowa znajomość może pojawić się w pracy albo przy codziennych sprawach. W związku doceń zwykłą życzliwość.'],
  ['Druga osoba jest dziś w centrum. Dobry dzień na rozmowę o związku, wspólne decyzje i kompromis.', 'Księżyc naprzeciw twojego znaku sprawia, że bardziej potrzebujesz bliskości i odpowiedzi. Mów wprost, czego oczekujesz.', 'Partner lub partnerka może dziś potrzebować więcej uwagi. Osoby wolne łatwiej poznają kogoś przez innych albo przy wspólnym działaniu.'],
  ['Emocje są dziś głębokie i intensywne. Bliskość przychodzi przez szczerość, nie przez grę.', 'Dzień na rozmowy, których zwykle się unika: o zaufaniu, zazdrości, wspólnych pieniądzach. Spokojny ton zdziała więcej niż presja.', 'Namiętność rośnie, a razem z nią czujność. Zamiast sprawdzać telefon drugiej osoby, zapytaj o to, co cię niepokoi.'],
  ['W miłości szukasz dziś czegoś więcej niż rutyny. Zaplanujcie wspólny wyjazd albo zróbcie coś, czego jeszcze razem nie znacie.', 'Ciągnie cię do osób z innego świata: z innego miasta, kultury, branży. Rozmowa o marzeniach zbliża.', 'Dobry dzień na szczerą rozmowę o tym, dokąd zmierza związek. Osoby wolne mogą poznać kogoś w podróży, na kursie lub w internecie.'],
  ['Uwagę zabierają dziś obowiązki i ambicje, więc na uczucia zostaje mniej czasu. Krótka wiadomość w ciągu dnia pokaże, że pamiętasz.', 'W związku liczy się dziś wsparcie w twoich celach. Powiedz bliskiej osobie, nad czym pracujesz, i pozwól sobie pomóc.', 'Możesz zwrócić uwagę kogoś, kto ceni twoje kompetencje. Uważaj jednak z mieszaniem romansu i spraw służbowych.'],
  ['Miłość rodzi się dziś z przyjaźni i wspólnych zainteresowań. Spotkanie w grupie może przynieść ciekawą znajomość.', 'W związku potrzebujesz więcej swobody i luzu. Wyjdźcie razem do znajomych albo zróbcie coś niezobowiązującego.', 'Dobry dzień na rozmowę o wspólnych planach na przyszłość. Osoby wolne mają szansę dzięki aplikacjom randkowym i znajomym.'],
  ['Uczucia są dziś ciche i schowane. Bardziej niż towarzystwa potrzebujesz czułości i spokoju.', 'Możesz myśleć o kimś, o kim nikt nie wie, albo wracać do dawnej historii. Nie podejmuj dziś decyzji pod wpływem tęsknoty.', 'Dzień na wyciszenie w związku: wspólny film, spacer bez telefonu, przytulenie bez słów. Ważne rozmowy lepiej przełożyć.'],
];

export const PRACA = [,
  ['Masz dziś inicjatywę. Zacznij od zadania, które wymaga odwagi, póki energia jest wysoka.', 'Ludzie widzą dziś twoją pewność siebie. Dobry moment, żeby zgłosić pomysł albo przejąć prowadzenie sprawy.', 'Pracujesz najlepiej po swojemu i we własnym tempie. Ustal priorytety rano, zanim inni zaczną je ustalać za ciebie.'],
  ['Praca skupia się na konkretach i wynikach. Dokończ to, za co ktoś ma ci zapłacić.', 'Dobry dzień na wycenę swojej pracy, ofertę albo rozmowę o warunkach. Wyraźnie czujesz, ile jest warta twoja praca.', 'Lepiej sprawdza się dziś wytrwałość niż efektowne pomysły. Rób swoje, a efekty będą widoczne.'],
  ['Dużo maili, telefonów i krótkich spraw. Rób listę i odhaczaj zadania jedno po drugim.', 'Dobry dzień na negocjacje, prezentacje i pisanie. Słowa trafiają dziś do celu.', 'Możesz musieć coś szybko załatwić na mieście lub w urzędzie. Miej pod ręką dokumenty i dwa razy sprawdzaj adresy i daty.'],
  ['W pracy lepiej idzie to, co robisz w spokoju, z dala od zgiełku. Jeśli możesz, popracuj z domu.', 'Dzień na porządkowanie fundamentów: dokumentów, archiwum, planów. Mniej widoczne zadania przyniosą dziś najwięcej.', 'Sprawy rodzinne mogą przeszkadzać w pracy. Ustal z góry, ile czasu na co przeznaczasz.'],
  ['Twórcze pomysły przychodzą łatwo. Daj sobie przestrzeń na zabawę formą i nowe rozwiązania.', 'Praca idzie dobrze, jeśli lubisz to, co robisz. Zacznij od zadania, które sprawia ci przyjemność, a reszta pójdzie z rozpędu.', 'Dobry dzień na pokazanie projektu, w którym widać ciebie. Uważaj tylko na ryzykowne zakłady i pochopne obietnice.'],
  ['Dzień porządkowania obowiązków. Zrobisz dużo, jeśli podzielisz pracę na małe kroki.', 'Szczegóły mają dziś znaczenie. Sprawdź, popraw, uzupełnij: to, co dziś dopniesz, oszczędzi ci kłopotów.', 'Współpracownicy mogą prosić cię o pomoc. Pomagaj, ale nie kosztem własnych zadań.'],
  ['Najwięcej osiągniesz we współpracy. Dobry dzień na spotkania, umowy i rozmowy z klientami.', 'Ktoś może postawić ci warunki albo zgłosić zastrzeżenia. Słuchaj uważnie, bo kompromis jest dziś w zasięgu.', 'Wspólnik lub klient potrzebuje twojej uwagi. Zadbaj o relacje, a praca pójdzie gładko.'],
  ['Dzień na sprawy, które wymagają dyskrecji i analizy. Szukaj przyczyn, a nie tylko objawów problemu.', 'Dobry czas na rozliczenia oraz sprawy podatkowe, kredytowe i ubezpieczeniowe. Domykaj to, co ciągnie się od dawna.', 'W pracy wyczuwasz ukryte napięcia. Nie daj się wciągnąć w rozgrywki i trzymaj się faktów.'],
  ['Myślisz dziś szerzej niż zwykle. Dobry dzień na plany długoterminowe, szkolenia i kontakty z zagranicą.', 'Rutyna cię męczy, więc poszukaj w pracy czegoś nowego do nauczenia się. Ktoś doświadczony może dać cenną wskazówkę.', 'Sprawy prawne, wydawnicze i edukacyjne idą dziś łatwiej. Uważaj tylko, żeby nie obiecać więcej, niż zdążysz zrobić.'],
  ['Jeden z najlepszych dni w miesiącu na karierę. Pokaż swoje wyniki osobom, które o czymś decydują.', 'Jesteś dziś na widoku, więc twoje decyzje zostaną zauważone. Działaj z rozmysłem i dbaj o wizerunek.', 'Dobry dzień na rozmowę z przełożonym, wysłanie CV albo ważne spotkanie. Cel jest bliżej, niż myślisz.'],
  ['W pracy pomogą ci dziś ludzie. Zapytaj znajomych o kontakt, poleć siebie, dołącz do zespołu.', 'Dobry dzień na pracę w grupie, burzę mózgów i projekty w sieci. Jeden telefon do znajomego może otworzyć drzwi.', 'Pomyśl, dokąd chcesz dojść za rok. Plan zapisany dziś łatwiej będzie potem wykonać.'],
  ['Energia do pracy jest niższa. Zajmij się tym, co możesz zrobić w ciszy, a ważne decyzje odłóż na kilka dni.', 'Dzień na kończenie, porządki i przygotowania. Nie zaczynaj nowego projektu, tylko domknij stare.', 'Możesz mieć wrażenie, że coś dzieje się za twoimi plecami. Nie zgaduj: zapytaj wprost albo poczekaj na fakty.'],
];

export const KASA = [,
  ['Masz ochotę wydać na siebie. Kup coś, co naprawdę poprawi ci codzienność, a nie tylko humor na godzinę.', 'Pieniądze idą dziś za inicjatywą. Przypomnij się w sprawie zapłaty, na którą czekasz.', 'Dobry dzień na decyzję o własnym budżecie. Ustal jedną zasadę i trzymaj się jej przez cały tydzień.'],
  ['To najlepszy dzień w miesiącu na sprawy pieniędzy: budżet, oszczędności, rozsądne zakupy.', 'Księżyc w twoim domu pieniędzy wyostrza wyczucie wartości. Łatwiej rozpoznasz okazję i odróżnisz ją od pułapki.', 'Możesz chcieć poprawić sobie nastrój zakupami. Kup to, co zaplanowane, a resztę odłóż na jutro.'],
  ['Drobne wydatki szybko się sumują: dojazdy, telefon, kawa na mieście. Zerknij wieczorem na konto.', 'Dobry dzień na porównywanie ofert, rozmowę o cenie i handel. Pytaj o rabat, bo kto pyta, płaci mniej.', 'Wiadomość lub rozmowa może dotyczyć pieniędzy. Czytaj warunki dokładnie, zwłaszcza drobny druk.'],
  ['Pieniądze krążą dziś wokół domu: rachunki, zakupy do mieszkania, sprawy rodzinne.', 'Dobry dzień na planowanie większych wydatków domowych, ale z decyzją poczekaj, aż porównasz kilka ofert.', 'Ktoś z rodziny może poprosić o wsparcie albo zaproponować pomoc. Ustalcie jasne warunki.'],
  ['Ryzyko kusi. Rozrywka i przyjemności kosztują dziś więcej, niż się wydaje, więc ustal limit.', 'Możesz zarobić na pasji lub talencie. Nie stawiaj jednak wszystkiego na jedną kartę.', 'Wydatki na dzieci, hobby i przyjemności są w porządku, jeśli mieszczą się w budżecie. Zakłady i loterie lepiej sobie odpuść.'],
  ['Pieniądze zależą dziś od solidnej pracy. Rachunki, faktury, drobne płatności: dobry dzień, żeby je uporządkować.', 'Szukaj oszczędności w codzienności: abonamenty i opłaty, z których nie korzystasz.', 'Wydatek na zdrowie lub narzędzia do pracy jest dziś rozsądny. Reszta może poczekać.'],
  ['Wspólne decyzje finansowe wymagają dziś zgody obu stron. Rozmawiaj, zanim coś podpiszesz.', 'Dobry dzień na umowy i negocjacje, w których obie strony coś zyskują. Nie przyjmuj jednak pierwszej propozycji.', 'Partner lub wspólnik może mieć inne zdanie o wydatkach. Wysłuchaj argumentów, a potem policz.'],
  ['Dzień na sprawy kredytów, długów, podatków i wspólnych pieniędzy. Domykaj zaległe rozliczenia.', 'Możliwy zwrot, prezent albo wsparcie od kogoś bliskiego. Dużych kwot jednak dziś nie pożyczaj.', 'Sprawdź, komu i ile jesteś winien, a kto jest winien tobie. Porządek w finansach daje dziś spokój.'],
  ['Wydatki na podróże, naukę i rozwój są dziś dobrą inwestycją, jeśli mają konkretny cel.', 'Patrz na pieniądze długoterminowo. Plan na rok da ci więcej niż okazja na dziś.', 'Zakupy z zagranicy sprawdzaj dwa razy: koszt wysyłki, kurs waluty, zasady zwrotu.'],
  ['Pieniądze idą za twoją pozycją. Dobry dzień na rozmowę o podwyżce, premii lub nowym zleceniu.', 'Twoje decyzje finansowe są dziś widoczne dla innych. Działaj rozważnie i nie wydawaj na pokaz.', 'Inwestuj w to, co buduje twoją markę i dobrą opinię. Reszta wydatków może poczekać.'],
  ['Znajomi mogą podsunąć okazję albo kontakt, który się opłaci. Sprawdź jednak każdą propozycję.', 'Uważaj na wspólne zrzutki i grupowe zakupy. Płać za to, czego naprawdę potrzebujesz.', 'Dobry dzień, żeby odłożyć pieniądze na konkretny cel. Nawet mała kwota coś zmienia.'],
  ['Pieniądze mogą dziś wyciekać po cichu. Sprawdź subskrypcje, ukryte opłaty i automatyczne płatności.', 'Nie podejmuj dziś dużych decyzji finansowych. Ten dzień lepiej nadaje się do przeglądu niż do działania.', 'Możesz mieć ochotę komuś pomóc finansowo. Pomagaj z serca, ale w granicach rozsądku.'],
];

export const ZDROWIE = [,
  ['Energii masz dziś więcej niż zwykle. Wykorzystaj ją na ruch, który lubisz.', 'Ciało szybko reaguje na emocje. Głowa i oczy mogą być dziś wrażliwsze, więc rób przerwy od ekranu.', 'Dobry dzień, żeby zacząć zdrowy nawyk. Zrób pierwszy mały krok jeszcze dziś.'],
  ['Zadbaj o gardło i szyję: ciepły szalik, mniej mówienia podniesionym głosem, więcej wody.', 'Masz ochotę na przyjemności podniebienia. Zjedz coś dobrego, ale nie objadaj się wieczorem.', 'Energia jest stabilna, ale wolniejsza. Spacer w spokojnym tempie zrobi ci lepiej niż intensywny trening.'],
  ['Głowa pracuje na wysokich obrotach. Rób przerwy, żeby nie rozpraszać się co chwilę.', 'Ręce, barki i oddech potrzebują dziś uwagi. Porozciągaj się po kilku godzinach pracy.', 'Krótkie spacery i świeże powietrze dobrze zrobią ci na nerwy.'],
  ['Potrzebujesz odpoczynku w domu. Dobrze zjedz, wyśpij się i nie obiecuj zbyt wiele.', 'Żołądek reaguje dziś na stres. Postaw na ciepłe, proste posiłki.', 'Emocje wpływają na samopoczucie. Ciepła kąpiel lub herbata wieczorem pomogą się wyciszyć.'],
  ['Masz dobry nastrój i ochotę na aktywność. Taniec, sport, zabawa: ruch przez przyjemność.', 'Serce i plecy lubią ruch, ale bez przesady. Nie forsuj się, żeby komuś zaimponować.', 'Dobra zabawa jest dziś najlepszym lekarstwem. Uważaj tylko z alkoholem i słodyczami.'],
  ['Dzień na zdrowe nawyki: plan posiłków, krótki trening, wizyta kontrolna.', 'Układ trawienny jest wrażliwszy. Jedz regularnie i nie pomijaj śniadania.', 'Łatwo o przepracowanie. Wyznacz godzinę, o której kończysz obowiązki.'],
  ['Twoje samopoczucie zależy dziś od ludzi wokół. Unikaj osób, które cię męczą.', 'Szukaj równowagi: tyle samo pracy co odpoczynku. Nerki i krzyż lubią wodę i ruch.', 'Ruch we dwoje motywuje bardziej. Zaproś kogoś na spacer lub trening.'],
  ['Emocje mogą odbierać ci siły. Zrób coś, co pozwoli się wyładować: bieg, porządki, pływanie.', 'Ciało potrzebuje regeneracji. Sen jest dziś ważniejszy niż kolejny odcinek serialu.', 'Dobry dzień na odpoczynek od nadmiaru: mniej cukru, mniej informacji, więcej wody.'],
  ['Ciągnie cię na zewnątrz. Długi spacer albo wycieczka za miasto naładuje baterie.', 'Uważaj na biodra i uda przy sporcie. Rozgrzewka jest dziś obowiązkowa.', 'Optymizm podnosi odporność. Nie przesadzaj jednak z jedzeniem na mieście.'],
  ['Praca może cię dziś pochłonąć. Pamiętaj o przerwach i o kręgosłupie.', 'Kolana, kości i zęby potrzebują uwagi. Nie odkładaj wizyty, którą masz w planach.', 'Stres związany z obowiązkami może dać się we znaki. Wieczorem zrób coś tylko dla siebie.'],
  ['Lepiej czujesz się w ruchu i wśród ludzi. Trening w grupie doda ci energii.', 'Krążenie i nogi lubią dziś ruch. Wstawaj od biurka co godzinę.', 'Głowa pełna planów może nie dać zasnąć. Odłóż telefon godzinę przed snem.'],
  ['Energia jest dziś niższa, a ciało prosi o odpoczynek. Śpij dłużej, jeśli tylko możesz.', 'Odporność może być słabsza. Ciepło się ubieraj i unikaj przemęczenia.', 'Dobry dzień na medytację, jogę lub spokojną kąpiel. Stopy też potrzebują odpoczynku.'],
];

// Aspekty Księżyca do planet w ciągu dnia: [harmonijny, napięty], po 2 warianty
export const ASPEKT_KSIEZYCA = {
  milosc: {
    Venus: [['To najlepsza pora na czułość, komplementy i randkę.', 'Rośnie potrzeba bliskości, a gesty sympatii są dobrze przyjmowane.'],
      ['Łatwo o rozczarowanie, gdy ktoś nie odgadnie twoich potrzeb. Powiedz je na głos.', 'Możesz chcieć więcej uwagi, niż druga strona ma dziś do dania. Nie bierz tego do siebie.']],
    Mars: [['Przybywa odwagi i namiętności, więc łatwiej o pierwszy krok.', 'Dobra pora na spontaniczny pomysł we dwoje i więcej ognia w związku.'],
      ['Rośnie drażliwość, więc drobiazg może urosnąć do kłótni. Policz do dziesięciu.', 'Namiętność łatwo zamienia się w spór. Nie stawiaj ultimatum.']],
    Neptune: [['Romantyczny nastrój sprzyja marzeniom we dwoje, muzyce i czułości.', 'Intuicja podpowiada, czego potrzebuje bliska osoba. Zaufaj jej.'],
      ['Łatwo o złudzenia i niedomówienia. Nie dopowiadaj sobie tego, czego nie usłyszysz wprost.', 'Możesz idealizować kogoś, kogo dobrze nie znasz. Daj sprawom czas.']],
  },
  praca: {
    Mercury: [['To dobra pora na ważny telefon, maila lub negocjacje.', 'Myśli są jasne, a słowa trafiają w punkt.'],
      ['Łatwo o nieporozumienie lub pomyłkę w szczegółach. Przeczytaj wiadomość jeszcze raz, zanim ją wyślesz.', 'Nerwowa atmosfera sprzyja plotkom i zamieszaniu. Trzymaj się faktów.']],
    Saturn: [['Dobra pora na żmudne zadania i rozmowy z przełożonymi. Konsekwencja zostanie doceniona.', 'Łatwiej o dyscyplinę i porządne domknięcie trudnej sprawy.'],
      ['Możesz poczuć presję, opór lub zmęczenie. Rób swoje i nie oczekuj szybkich efektów.', 'Ktoś może cię skrytykować lub postawić przeszkodę. Odpowiedz rzeczowo, bez emocji.']],
    Sun: [['Wewnętrznie wszystko gra, więc łatwiej zgrać własne plany z oczekiwaniami innych.', 'Masz wsparcie osób, od których coś zależy.'],
      ['Potrzeby i obowiązki ciągną w różne strony. Nie musisz zadowolić wszystkich naraz.', 'Możesz poczuć zmęczenie i wewnętrzny konflikt. Zrób przerwę, zanim podejmiesz decyzję.']],
  },
  kasa: {
    Jupiter: [['Rośnie szansa na korzystną propozycję lub dobrą okazję.', 'Optymizm sprzyja pieniądzom: dobry moment, żeby poprosić o lepsze warunki.'],
      ['Łatwo przesadzić z wydatkami lub obietnicami. Kupuj z listy.', 'Rośnie skłonność do rozrzutności. Decyzję o dużym zakupie odłóż na później.']],
    Venus: [['Dobra pora na przyjemne zakupy i rozmowę o pieniądzach.', 'Pieniądze mogą przyjść dzięki uprzejmości i dobrym relacjom.'],
      ['Kusi wydawanie pieniędzy dla poprawy nastroju. Zastanów się, czy to naprawdę potrzebne.', 'Uważaj na drogie przyjemności i promocje, które tylko wyglądają korzystnie.']],
    Saturn: [['Dobra pora na budżet, oszczędności i rozsądne decyzje.', 'Ostrożność się opłaca: lepiej mniej, a pewniej.'],
      ['Możesz odczuć ograniczenia finansowe. Skup się na tym, co niezbędne.', 'Nie pożyczaj i nie bierz zobowiązań pod presją.']],
    Uranus: [['Możliwy nieoczekiwany zastrzyk gotówki lub nietypowy pomysł na zarobek.', 'Nowe rozwiązanie, na przykład zmiana dostawcy, może przynieść oszczędności.'],
      ['Możliwy nagły wydatek. Miej mały zapas na nieprzewidziane sytuacje.', 'Nie kupuj pod wpływem impulsu, bo jutro możesz zmienić zdanie.']],
  },
  zdrowie: {
    Mars: [['Przybywa sił, więc to dobra pora na trening lub wysiłek fizyczny.', 'Masz energię do działania. Wykorzystaj ją na ruch.'],
      ['Łatwo o pośpiech, skaleczenie lub ból głowy. Zwolnij i uważaj na drodze.', 'Napięcie szuka ujścia. Intensywny spacer będzie lepszy niż kłótnia.']],
    Sun: [['Samopoczucie jest dobre, a ciało i emocje współpracują.', 'Czujesz się w zgodzie ze sobą, więc łatwiej o dobry nastrój.'],
      ['Możliwe zmęczenie i rozdrażnienie. Nie wymagaj od siebie zbyt wiele.', 'Energia spada. Krótka drzemka lub spacer pomogą wrócić do formy.']],
    Neptune: [['Dobra pora na relaks, muzykę, wodę i wyciszenie.', 'Intuicja podpowiada, czego potrzebuje ciało. Posłuchaj jej.'],
      ['Łatwo o rozkojarzenie i spadek sił. Pij wodę i unikaj używek.', 'Możesz mieć mniej energii i motywacji. Nie walcz z tym, tylko odpocznij.']],
  },
};

// Gdy w danej dziedzinie nie ma aspektu Księżyca: zdanie wg fazy Księżyca (0 nów … 7 ubywający sierp)
export const FAZA_DZIEDZINA = {
  milosc: ['Nów sprzyja nowym początkom w uczuciach. Pomyśl, czego naprawdę chcesz w miłości.', 'Księżyc przybywa, więc rośnie ochota na nowe znajomości i plany we dwoje.', 'Pierwsza kwadra sprawdza, czy obie strony chcą tego samego. Działaj zamiast czekać.', 'Księżyc zbliża się do pełni, a emocje rosną. Pielęgnuj to, co już się zaczęło.', 'Pełnia wyciąga uczucia na wierzch. Co było niewypowiedziane, może dziś wybrzmieć.', 'Po pełni przychodzi czas na wdzięczność i spokojne rozmowy o tym, co się wydarzyło.', 'Ostatnia kwadra pomaga odpuścić stare żale. Zrób miejsce na coś lepszego.', 'Przed nowiem uczucia się wyciszają. To czas na odpoczynek od dramatów, nie na wielkie deklaracje.'],
  praca: ['Nów to dobry moment, by zapisać nowy cel zawodowy, nawet jeśli start nastąpi za kilka dni.', 'Przybywający Księżyc sprzyja rozpoczynaniu projektów i szukaniu nowych zleceń.', 'Pierwsza kwadra przynosi pierwsze przeszkody w nowych sprawach. Rozwiązuj je od razu.', 'Przed pełnią dopracowuje się szczegóły. Popraw to, co prawie gotowe.', 'Pełnia pokazuje efekty pracy, ale też podnosi emocje w zespole. Zachowaj spokój.', 'Po pełni łatwiej oceniać, co działa, a co nie. Dobry czas na wnioski.', 'Ostatnia kwadra sprzyja porządkom i rezygnacji z zadań, które nic nie dają.', 'Przed nowiem kończ, zamiast zaczynać. Nowe projekty ruszą lepiej za kilka dni.'],
  kasa: ['Nów sprzyja planom finansowym: ustal cel oszczędzania na najbliższy miesiąc.', 'Przybywający Księżyc pomaga w zarabianiu, gorzej w oszczędzaniu. Pilnuj wydatków.', 'Pierwsza kwadra może przynieść nieplanowany koszt. Nie panikuj, tylko przelicz budżet.', 'Księżyc rośnie, a z nim ochota na zakupy. Wstrzymaj się z tym, co niekonieczne.', 'Przy pełni łatwo o zakupy pod wpływem emocji. Prześpij się z decyzją.', 'Po pełni dobrze jest spłacać długi i porządkować rachunki.', 'Ostatnia kwadra sprzyja cięciu kosztów i pozbywaniu się zbędnych rzeczy.', 'Przed nowiem lepiej nie inwestować. Dobry czas na przegląd wydatków.'],
  zdrowie: ['W nów energia jest niska, ale to świetny dzień na postanowienie zdrowotne.', 'Przybywający Księżyc dodaje sił z dnia na dzień. Zwiększaj wysiłek stopniowo.', 'Przy pierwszej kwadrze ciało potrzebuje ruchu, by rozładować napięcie.', 'Przed pełnią organizm łatwiej zatrzymuje wodę. Pij więcej i solić mniej.', 'Pełnia może zakłócić sen. Zadbaj o ciemną sypialnię i spokojny wieczór.', 'Po pełni ciało dobrze reaguje na oczyszczanie i lekką dietę.', 'Ostatnia kwadra sprzyja zrywaniu ze złymi nawykami.', 'Przed nowiem sił jest mniej. Odpoczywaj bez wyrzutów sumienia.'],
};
FAZA_DZIEDZINA.zdrowie[3] = 'Przed pełnią organizm łatwiej zatrzymuje wodę. Pij więcej, a sól ogranicz.';

// Krótka rada w każdej dziedzinie wg oceny: [słaba (1–2), średnia (3), dobra (4–5)], po 5 wariantów
export const PORADA = {
  milosc: [['Nie rozstrzygaj dziś sporów, tylko je nazwij.', 'Zamiast czekać na gest, zrób coś miłego bez oczekiwań.', 'Daj sobie i drugiej osobie trochę przestrzeni.', 'Wieczorem wybierz spokojny plan, nie wielkie rozmowy.', 'Nie czytaj milczenia jako odrzucenia: ktoś może mieć po prostu gorszy dzień.'],
    ['Jeden szczery komplement wystarczy, żeby poprawić atmosferę.', 'Zaplanuj coś miłego na weekend i powiedz o tym.', 'Słuchaj uważniej niż zwykle, bo odpowiedź kryje się w szczegółach.', 'Wyślij wiadomość, która nie dotyczy obowiązków.', 'Pozwól sobie na odrobinę spontaniczności.'],
    ['Zrób pierwszy krok: zaproś, napisz, zapytaj.', 'To dobry wieczór na randkę, także w stałym związku.', 'Powiedz to, co czujesz, prostymi słowami.', 'Osoby wolne: wyjdźcie dziś do ludzi, zamiast zostawać w domu.', 'Zaskocz kogoś drobiazgiem, który pokaże, że pamiętasz.']],
  praca: [['Nie podpisuj dziś niczego w pośpiechu.', 'Zrób tylko trzy najważniejsze rzeczy i nie dokładaj sobie nowych.', 'Unikaj sporów z przełożonymi i wróć do tematu za dzień lub dwa.', 'Rób kopie zapasowe i sprawdzaj terminy.', 'Odłóż prezentację lub ważną decyzję, jeśli to możliwe.'],
    ['Zacznij od zadania, które odkładasz najdłużej.', 'Zaplanuj dzień w blokach i trzymaj się planu.', 'Zapytaj o opinię na temat swojej pracy. Dowiesz się czegoś cennego.', 'Domknij jedną sprawę, zanim zaczniesz kolejną.', 'Porządek na biurku i w skrzynce mailowej pomoże się skupić.'],
    ['Zgłoś pomysł, nad którym myślisz od dawna.', 'Dobry dzień na ważną rozmowę, wysłanie CV lub oferty.', 'Weź na siebie zadanie, które pokaże twoje możliwości.', 'Umów spotkanie, które przesuwasz od tygodni.', 'Wykorzystaj dobrą passę i zrób dziś więcej niż minimum.']],
  kasa: [['Nie pożyczaj dziś pieniędzy i nie bierz kredytu.', 'Odłóż duże zakupy na lepszy dzień.', 'Sprawdź rachunek dwa razy, zanim zapłacisz.', 'Uważaj na oferty, które wyglądają zbyt dobrze.', 'Zapisuj każdy wydatek do wieczora. To otwiera oczy.'],
    ['Porównaj ceny, zanim coś kupisz.', 'Odłóż choćby małą kwotę na oszczędności.', 'Uporządkuj faktury i rachunki.', 'Zrezygnuj z jednej subskrypcji, z której nie korzystasz.', 'Ustal limit wydatków do końca tygodnia.'],
    ['Dobry dzień na rozmowę o pieniądzach lub podwyżce.', 'Sprzedaj rzecz, której nie potrzebujesz.', 'Wyślij ofertę lub fakturę, na którą ktoś czeka.', 'Kup coś, co będzie ci służyć latami.', 'Przypomnij się klientowi lub dłużnikowi.']],
  zdrowie: [['Połóż się wcześniej niż zwykle.', 'Pij więcej wody i ogranicz kawę.', 'Zamiast ciężkiego treningu wybierz spacer.', 'Zjedz ciepły, prosty posiłek.', 'Zrób przerwę od ekranów przed snem.'],
    ['Dziesięć minut rozciągania zrobi różnicę.', 'Wyjdź na zewnątrz w ciągu dnia, choćby na kwadrans.', 'Jedz regularnie, bez długich przerw.', 'Zadbaj o wygodne krzesło i prostą postawę.', 'Wieczorem zrób coś, co cię wycisza.'],
    ['Wykorzystaj energię na dłuższy trening.', 'Spróbuj nowej aktywności, która od dawna cię ciekawi.', 'Dobry dzień na zdrowe zakupy i przygotowanie posiłków na kilka dni.', 'Umów wizytę kontrolną, którą przekładasz.', 'Wybierz schody zamiast windy i spacer zamiast autobusu.']],
};

// Rada dnia (wg domu Księżyca)
export const RADA = [,
  ['Zrób dziś jedną rzecz tylko dla siebie i nie tłumacz się z tego.', 'Nie czekaj na idealny moment. Zacznij od pierwszego kroku.', 'Twoje zdanie jest ważne. Wypowiedz je spokojnie i wyraźnie.'],
  ['Doceń to, co już masz, zanim sięgniesz po więcej.', 'Spokój jest dziś cenniejszy niż pośpiech.', 'Wartość nie zależy od ceny. Pamiętaj o tym przy zakupach i przy ludziach.'],
  ['Słuchaj dwa razy więcej, niż mówisz.', 'Napisz do kogoś, o kim myślisz od dawna.', 'Jedna jasna wiadomość zastąpi dziesięć niedomówień.'],
  ['Zadzwoń do kogoś z rodziny bez konkretnej sprawy.', 'Zrób porządek w jednym kącie domu, a w głowie też się rozjaśni.', 'Twoje korzenie są twoją siłą. Wróć do tego, co dodaje ci otuchy.'],
  ['Zrób coś tylko dla przyjemności, bez celu i bez wyrzutów sumienia.', 'Uśmiech otworzy dziś więcej drzwi niż argumenty.', 'Pozwól sobie na odrobinę zabawy, nawet w poważnych sprawach.'],
  ['Małe kroki też prowadzą do celu.', 'Zrób listę i skreślaj. Satysfakcja przyjdzie sama.', 'Zadbaj o ciało tak, jak dbasz o obowiązki.'],
  ['Spróbuj zobaczyć sprawę oczami drugiej osoby.', 'Kompromis to nie przegrana, tylko wspólne zwycięstwo.', 'Podziękuj komuś, kto pomaga ci na co dzień.'],
  ['Puść to, czego nie możesz kontrolować.', 'Szczerość boli krócej niż niedomówienie.', 'Zamknij jedną starą sprawę, a poczujesz ulgę.'],
  ['Naucz się dziś czegoś nowego, choćby jednego słowa.', 'Spójrz na problem z dystansu, bo z góry widać więcej.', 'Zaplanuj podróż, nawet jeśli wyruszysz dopiero za kilka miesięcy.'],
  ['Pokaż, co potrafisz, bez fałszywej skromności.', 'Pomyśl, gdzie chcesz być za rok, i zrób dziś jeden krok w tę stronę.', 'Odpowiedzialność to także umiejętność mówienia „nie”.'],
  ['Odezwij się do przyjaciela, z którym dawno nie rozmawiasz.', 'Twoje marzenia potrzebują planu. Zapisz pierwszy punkt.', 'Bądź sobą w grupie. Nie musisz się dopasowywać.'],
  ['Odpoczynek to nie lenistwo, tylko inwestycja.', 'Posłuchaj intuicji, zanim posłuchasz innych.', 'Wybacz komuś, a przede wszystkim sobie.'],
];

// Znaczenia aspektów między planetami (harmonijny, napięty)
export const PARY = {
  'Sun-Mercury': ['jasne myśli i dobra pora na ważne rozmowy i decyzje', 'jasne myśli i dobra pora na ważne rozmowy i decyzje'],
  'Sun-Venus': ['urok, przyjemności i miłe spotkania', 'urok, przyjemności i miłe spotkania'],
  'Sun-Mars': ['odwaga i siła do działania', 'pośpiech, upór i skłonność do sporów'],
  'Sun-Jupiter': ['optymizm, hojność i dobre okazje', 'skłonność do przesady i obiecywania zbyt wiele'],
  'Sun-Saturn': ['dyscyplina i trwałe efekty pracy', 'zmęczenie, presja i poczucie ograniczeń'],
  'Sun-Uranus': ['nagłe olśnienia i chęć zmian', 'niespodzianki, bunt i nerwowość'],
  'Sun-Neptune': ['wrażliwość, intuicja i natchnienie', 'mgła, złudzenia i spadek energii'],
  'Sun-Pluto': ['siła przemiany i determinacja', 'walka o wpływy i silne emocje'],
  'Mercury-Venus': ['miłe słowa, dyplomacja i flirt', 'miłe słowa, dyplomacja i flirt'],
  'Mercury-Mars': ['szybkie myślenie i celne argumenty', 'ostre słowa, kłótnie i pośpiech w pisaniu'],
  'Mercury-Jupiter': ['dobre wieści, duże plany i udane negocjacje', 'przesadne obietnice i przeoczone szczegóły'],
  'Mercury-Saturn': ['skupienie, porządek i rzetelne umowy', 'opóźnienia, pesymizm i trudne rozmowy'],
  'Mercury-Uranus': ['błyskotliwe pomysły i szybkie decyzje', 'zamieszanie w komunikacji i usterki sprzętu'],
  'Mercury-Neptune': ['wyobraźnia i twórcze pisanie', 'nieporozumienia, zapominanie i niejasne informacje'],
  'Mercury-Pluto': ['dociekliwość i siła przekonywania', 'manipulacja i natrętne myśli'],
  'Venus-Mars': ['namiętność i wzajemne przyciąganie', 'napięcie między pragnieniem a dumą, miłosne spory'],
  'Venus-Jupiter': ['szczęście w miłości i w pieniądzach', 'rozrzutność i przesada w przyjemnościach'],
  'Venus-Saturn': ['wierność, trwałe uczucia i rozsądne zakupy', 'chłód w uczuciach i oszczędzanie na siłę'],
  'Venus-Uranus': ['nagłe zauroczenia i miłe niespodzianki', 'zmienność uczuć i nieprzewidziane wydatki'],
  'Venus-Neptune': ['romantyzm i natchnienie w sztuce', 'idealizowanie i rozczarowania'],
  'Venus-Pluto': ['głęboka bliskość i silne przyciąganie', 'zazdrość i zaborczość'],
  'Mars-Jupiter': ['rozmach i sukces w działaniu', 'brawura i zbyt duże ryzyko'],
  'Mars-Saturn': ['wytrwałość i ciężka praca, która daje efekty', 'frustracja, blokady i zmęczenie'],
  'Mars-Uranus': ['odwaga do zmian i szybkie działanie', 'nagłe zwroty akcji i porywczość, więc uważaj na drodze'],
  'Mars-Neptune': ['działanie z intuicji i pomoc innym', 'brak sił, rozproszenie i ukryte działania'],
  'Mars-Pluto': ['ogromna siła woli i determinacja', 'konfrontacje i walka o kontrolę'],
};

// Zmiana kierunku ruchu planety: [wsteczny, prosty]
export const POSTOJ = {
  Mercury: ['czas na poprawki, powroty do starych spraw i sprawdzanie szczegółów; umowy i zakupy sprzętu lepiej odłożyć', 'sprawy ruszają z miejsca, a wiadomości i plany przestają się plątać'],
  Venus: ['wracają dawne uczucia i pytanie, czego naprawdę chcesz w miłości; nie zmieniaj teraz radykalnie wyglądu', 'uczucia i finanse się porządkują, a decyzje w miłości stają się łatwiejsze'],
  Mars: ['energia idzie do środka; lepiej poprawiać niż zaczynać i nie wdawać się w konflikty', 'wraca rozpęd: wstrzymane projekty mogą znowu ruszyć'],
  Jupiter: ['rozwój przenosi się do wnętrza; to czas na przegląd planów i przekonań', 'plany rozwoju znowu nabierają tempa'],
  Saturn: ['czas na powtórkę z odpowiedzialności i poprawki w długich planach', 'zobowiązania i plany na lata znów ruszają do przodu'],
  Uranus: ['zmiany dojrzewają po cichu', 'nowe pomysły i zmiany zyskują rozpęd'],
  Neptune: ['łatwiej przejrzeć złudzenia i zobaczyć sprawy wyraźniej', 'wyobraźnia i marzenia znowu płyną swobodnie'],
  Pluto: ['przemiany dzieją się w głębi', 'głęboka przemiana zaczyna być widoczna na zewnątrz'],
};

// Wejście planety do znaku: co zmienia się ogólnie
export const WEJSCIE = {
  Sun: 'zaczyna się nowy miesiąc słoneczny i zmienia się główny temat najbliższych tygodni',
  Mercury: 'zmienia się sposób myślenia i rozmawiania',
  Venus: 'zmienia się klimat w miłości i w wydatkach',
  Mars: 'energia i ambicje kierują się w nową stronę',
  Jupiter: 'zaczyna się nowy, mniej więcej roczny okres szczęścia i rozwoju',
  Saturn: 'zaczyna się kilkuletni okres nauki odpowiedzialności',
  Uranus: 'zaczyna się wieloletni okres zmian',
  Neptune: 'zaczyna się wieloletni okres marzeń i przemian duchowych',
  Pluto: 'zaczyna się bardzo długi okres głębokiej przemiany',
};

// Kolory dnia
export const KOLORY = ['czerwień', 'zieleń', 'żółć', 'srebro', 'złoto', 'beż', 'pudrowy róż', 'bordo', 'fiolet', 'grafit', 'turkus', 'morski błękit', 'biel', 'granat', 'brzoskwinia', 'oliwka'];

// Drugi wariant zdań fazowych (zmieniany co drugi dzień, bo faza trwa 3–4 dni)
export const FAZA_DZIEDZINA2 = {
  milosc: ['Księżyc jest niewidoczny, a uczucia ciche. Dobry moment, by w spokoju pomyśleć o tym, kogo naprawdę chcesz obok siebie.', 'Rosnący sierp Księżyca sprzyja pierwszym krokom: wiadomości, zaproszeniu, nieśmiałemu flirtowi.', 'W pierwszej kwadrze widać, czy uczucie ma siłę przetrwać drobne przeszkody. Nie poddawaj się po pierwszym nieporozumieniu.', 'Uczucia dojrzewają jak Księżyc przed pełnią. Cierpliwość popłaci bardziej niż naciskanie.', 'Pełnia działa jak lupa: duże sprawy wyglądają na jeszcze większe. Zanim coś powiesz, weź głęboki oddech.', 'Ubywający Księżyc łagodzi emocje. Łatwiej o przeprosiny i powrót do spokoju.', 'Ostatnia kwadra to dobry czas, by zakończyć to, co cię rani, i zostawić to, co cieszy.', 'Ostatnie dni przed nowiem sprzyjają czułości bez słów i odpoczynkowi we dwoje.'],
  praca: ['Przy nowiu najlepiej działa planowanie. Rozpisz kroki, a działanie zacznij za dzień lub dwa.', 'Księżyc rośnie i razem z nim rośnie zapał. Wyślij ofertę lub zgłoś pomysł.', 'W pierwszej kwadrze projekt może wymagać korekty kursu. Elastyczność to dziś twoja przewaga.', 'Przed pełnią warto dopiąć termin, zanim zrobi się nerwowo.', 'W pełnię wiele spraw wychodzi na jaw, także błędy. Sprawdź dwa razy, zanim oddasz pracę.', 'Ubywający Księżyc sprzyja przekazywaniu zadań i dzieleniu się wiedzą.', 'W ostatniej kwadrze zrób przegląd zadań i skreśl to, co nieaktualne.', 'Ostatnie dni cyklu najlepiej poświęcić na porządki w plikach i dokumentach.'],
  kasa: ['Nów to dobry moment na nowy plan oszczędzania albo założenie konta celowego.', 'Rosnący Księżyc sprzyja wpływom. Wystaw fakturę lub przypomnij się z należnością.', 'Pierwsza kwadra testuje budżet. Trzymaj się listy zakupów.', 'Przed pełnią rośnie apetyt na wydatki. Daj sobie dobę na zastanowienie.', 'W pełnię łatwo o rozrzutność albo przeciwnie, o nagły strach o pieniądze. Szukaj środka.', 'Ubywający Księżyc sprzyja spłacaniu zobowiązań i zamykaniu rachunków.', 'Ostatnia kwadra to dobry czas, by sprzedać rzeczy, których nie używasz.', 'Przed nowiem lepiej oszczędzać niż wydawać. Odłóż większy zakup o kilka dni.'],
  zdrowie: ['Przy nowiu ciało prosi o lżejszy dzień. Dobry moment na początek nowego nawyku.', 'Siły rosną z każdym dniem. Dodaj do dnia trochę więcej ruchu.', 'Napięcie z pierwszej kwadry najlepiej rozładować ruchem na świeżym powietrzu.', 'Przed pełnią sen bywa płytszy. Wieczorem ogranicz kawę i ekran.', 'W pełnię emocje i energia są wysoko. Uważaj, by nie przesadzić z wysiłkiem.', 'Po pełni dobrze robi lekkie jedzenie i więcej wody.', 'Ostatnia kwadra to dobry moment, by odstawić coś, co ci szkodzi.', 'Przed nowiem regeneracja jest ważniejsza niż wyniki. Śpij dłużej, jeśli możesz.'],
};
