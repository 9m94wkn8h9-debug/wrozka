// Teksty stałe stron tematycznych (autorskie).
export const TEMATY = {
  wlosy: {
    plik: 'strzyzenie-wlosow.html',
    tytul: 'Kalendarz strzyżenia włosów: kiedy ściąć włosy według Księżyca',
    h1: 'Kiedy ściąć włosy?',
    opis: 'Kalendarz księżycowy strzyżenia włosów: czy dziś to dobry dzień na fryzjera, najlepsze dni w najbliższych tygodniach i zasady, które za tym stoją. Liczone na bieżąco dla Polski.',
    lead: 'Od razu widzisz, czy dziś warto iść do fryzjera, i które dni w najbliższych tygodniach są najlepsze. Wszystko liczone z prawdziwego położenia Księżyca, w czasie polskim.',
    zasady: `<h2>Jak to działa</h2>
<p>Tradycja strzyżenia według Księżyca opiera się na dwóch rzeczach: czy Księżyc <b>przybywa czy ubywa</b> oraz w jakim <b>znaku zodiaku</b> akurat jest. Księżyc zmienia znak co dwa, trzy dni, dlatego dobre dni wypadają kilka razy w miesiącu.</p>
<div class="cards">
<div class="card"><h3>Księżyc przybywa</h3><p>Od nowiu do pełni. Włosy po strzyżeniu mają szybciej odrastać i gęstnieć. Wybierz ten czas, gdy zapuszczasz włosy, ścinasz tylko końcówki albo chcesz zagęścić cienkie włosy.</p></div>
<div class="card"><h3>Księżyc ubywa</h3><p>Od pełni do nowiu. Fryzura dłużej trzyma kształt, a włosy wolniej odrastają i są mocniejsze. Dobry czas na krótkie cięcie, które ma przetrwać długo, i na wzmacnianie włosów.</p></div>
<div class="card"><h3>Nów i pełnia</h3><p>W dzień nowiu tradycja odradza strzyżenie. Pełnia nie przeszkadza w cięciu, za to świetnie nadaje się na maski, olejowanie i zabiegi odżywcze.</p></div>
</div>
<h2>Znaki zodiaku a strzyżenie</h2>
<div class="tw"><table class="tab"><thead><tr><th>Księżyc w znaku</th><th>Ocena</th><th>Co daje według tradycji</th></tr></thead><tbody>
<tr><td>Lew</td><td><i class="oc o2">★</i> najlepszy</td><td>Gęste, mocne i błyszczące włosy. Najlepszy znak na każde strzyżenie.</td></tr>
<tr><td>Panna</td><td><i class="oc o2">★</i> najlepszy</td><td>Fryzura dobrze się układa i długo trzyma formę. Idealny na nowe cięcie i podcinanie końcówek.</td></tr>
<tr><td>Baran, Strzelec</td><td><i class="oc o1">✓</i> dobry</td><td>Znaki ognia: sprężystość, objętość i szybki wzrost.</td></tr>
<tr><td>Byk, Koziorożec</td><td><i class="oc o1">✓</i> dobry</td><td>Znaki ziemi: włosy mocne, zdrowe i odporne.</td></tr>
<tr><td>Waga</td><td><i class="oc o1">✓</i> dobry</td><td>Znak Wenus: dobry na fryzurę na ważne wyjście i zabiegi upiększające.</td></tr>
<tr><td>Bliźnięta, Wodnik</td><td><i class="oc o0">·</i> obojętny</td><td>Znaki powietrza: fryzura lekka, ale włosy mogą się puszyć i elektryzować.</td></tr>
<tr><td>Rak, Skorpion, Ryby</td><td><i class="oc ox">✕</i> unikaj</td><td>Znaki wody: według tradycji włosy szybko oklapną i mogą się przetłuszczać, skóra głowy bywa wrażliwa.</td></tr>
</tbody></table></div>
<h2>Farbowanie, trwała, zabiegi</h2>
<p><b>Farbowanie:</b> tradycja wskazuje ubywający Księżyc, bo kolor ma się wtedy dłużej trzymać, i dni Byka, Lwa lub Wagi. <b>Trwała i prostowanie:</b> najlepiej przy Księżycu w Pannie lub Lwie, nigdy w znakach wody. <b>Maski i olejowanie:</b> przy przybywającym Księżycu i w pełnię, kiedy włosy mają najlepiej przyjmować składniki odżywcze.</p>`,
    faq: [
      ['Kiedy ściąć włosy, żeby szybciej rosły?', 'Przy przybywającym Księżycu (od nowiu do pełni), najlepiej gdy jest w Lwie lub Pannie. Na tej stronie te dni są oznaczone gwiazdką.'],
      ['Kiedy ściąć włosy, żeby fryzura dłużej się trzymała?', 'Przy ubywającym Księżycu, czyli od pełni do nowiu. Najlepsze są wtedy dni Lwa, Panny, Byka i Koziorożca.'],
      ['Czy można ścinać włosy w pełnię?', 'Tak, pełnia nie jest złym dniem na strzyżenie. Unikać należy dnia nowiu i dni, gdy Księżyc jest w Raku, Skorpionie lub Rybach.'],
      ['Czy to działa naprawdę?', 'Kalendarz pokazuje tradycję ludową, nie wynik badań naukowych. Daty i położenie Księżyca są natomiast policzone dokładnie, więc wiesz, kiedy wypada dzień zalecany przez tradycję.']
    ]
  },
  ogrod: {
    plik: 'ogrod.html',
    tytul: 'Kalendarz księżycowy ogrodnika: kiedy siać i sadzić',
    h1: 'Kalendarz ogrodnika',
    opis: 'Księżycowy kalendarz siewu i sadzenia: dzisiejszy typ dnia (owocu, korzenia, kwiatu, liścia), najlepsze dni na siew w najbliższych tygodniach i prace w ogrodzie miesiąc po miesiącu.',
    lead: 'Na górze widzisz, co dziś najlepiej siać, sadzić i robić w ogrodzie, a niżej najlepsze dni dla warzyw owocowych, korzeniowych, kwiatów i liściowych. Liczone na bieżąco dla Polski.',
    zasady: `<h2>Jak to działa</h2>
<p>Kalendarz ogrodnika łączy trzy rytmy Księżyca. Każdy dzień ma swój <b>typ</b> zależny od znaku, w którym jest Księżyc, a <b>faza</b> i <b>kierunek</b> mówią, czy lepiej siać, czy sadzić i przycinać.</p>
<div class="tw"><table class="tab"><thead><tr><th>Typ dnia</th><th>Księżyc w znakach</th><th>Co siać i sadzić</th></tr></thead><tbody>
<tr><td>🍅 Dzień owocu</td><td>Baran, Lew, Strzelec</td><td>Pomidory, ogórki, papryka, cukinia, dynia, fasola, groch, kukurydza, truskawki, drzewa i krzewy owocowe.</td></tr>
<tr><td>🥕 Dzień korzenia</td><td>Byk, Panna, Koziorożec</td><td>Marchew, buraki, pietruszka, seler, rzodkiewka, cebula, czosnek, ziemniaki.</td></tr>
<tr><td>🌸 Dzień kwiatu</td><td>Bliźnięta, Waga, Wodnik</td><td>Kwiaty jednoroczne i byliny, cebulki kwiatowe, róże, brokuł, kalafior.</td></tr>
<tr><td>🥬 Dzień liścia</td><td>Rak, Skorpion, Ryby</td><td>Sałata, szpinak, kapusta, jarmuż, por, szczypiorek, natka, bazylia, trawnik.</td></tr>
</tbody></table></div>
<div class="cards" style="margin-top:14px">
<div class="card"><h3>Przybywający Księżyc</h3><p>Soki roślin płyną w górę. Siej i sadź rośliny plonujące nad ziemią, szczep, zbieraj owoce do zjedzenia od razu.</p></div>
<div class="card"><h3>Ubywający Księżyc</h3><p>Siła idzie w korzenie. Siej i sadź warzywa korzeniowe, przycinaj drzewa i krzewy, piel, nawoź, zbieraj plony do przechowania.</p></div>
<div class="card"><h3>Wznoszący i opadający</h3><p>Co około dwa tygodnie Księżyc wznosi się wyżej nad horyzont, potem opada. Wznoszący sprzyja siewowi i zbiorom owoców, opadający sadzeniu, przesadzaniu, ukorzenianiu i cięciu.</p></div>
<div class="card"><h3>Dni przerwy</h3><p>Nów, pełnia, zaćmienia i dzień, gdy Księżyc jest najbliżej Ziemi (perygeum). Tradycja odradza wtedy siew; to dobre dni na pielenie, podlewanie i planowanie.</p></div>
</div>
<h2>Co robić w ogrodzie w kolejnych miesiącach</h2>
<div class="tw"><table class="tab"><thead><tr><th>Miesiąc</th><th>Najważniejsze prace</th></tr></thead><tbody>
<tr><td>Styczeń</td><td>Planowanie grządek i zakup nasion, cięcie zimowe drzew owocowych w dni bez mrozu (przy ubywającym Księżycu), kiełki i zioła na parapecie.</td></tr>
<tr><td>Luty</td><td>Siew na rozsadę papryki (dzień owocu), selera (dzień korzenia) i pora (dzień liścia), pierwsze siewy pomidorów pod koniec miesiąca, cięcie jabłoni i grusz.</td></tr>
<tr><td>Marzec</td><td>Rozsada pomidorów, kapusty i kwiatów jednorocznych, pod koniec miesiąca pierwszy siew rzodkiewki i szpinaku pod osłoną, porządki na rabatach.</td></tr>
<tr><td>Kwiecień</td><td>Siew marchwi, pietruszki, buraków, grochu i sałaty do gruntu, sadzenie cebuli i ziemniaków, nawożenie trawnika.</td></tr>
<tr><td>Maj</td><td>Po zimnych ogrodnikach (połowa maja) sadzenie pomidorów, ogórków, cukinii i fasoli, siew ziół, pierwsze koszenie.</td></tr>
<tr><td>Czerwiec</td><td>Kolejne siewy sałaty i rzodkiewki, ściółkowanie, przycinanie żywopłotów, zbiór truskawek i ziół na suszenie w dni kwiatu i liścia.</td></tr>
<tr><td>Lipiec</td><td>Zbiór czosnku i wczesnych warzyw, siew poplonów, cięcie wiśni i czereśni po zbiorach, podlewanie wieczorem.</td></tr>
<tr><td>Sierpień</td><td>Sadzenie truskawek, siew szpinaku i rzodkiewki na jesień, zbiór warzyw do przetworów, przycinanie lawendy.</td></tr>
<tr><td>Wrzesień</td><td>Sadzenie cebulek kwiatowych i czosnku ozimego, zbiór warzyw korzeniowych do przechowania (przy ubywającym Księżycu), zakładanie trawnika.</td></tr>
<tr><td>Październik</td><td>Sadzenie drzew i krzewów, zbiór ostatnich plonów, kompostowanie, okrywanie wrażliwych roślin.</td></tr>
<tr><td>Listopad</td><td>Ostatnie sadzenia drzew przed mrozem, porządki, czyszczenie narzędzi, zioła i kiełki na parapecie.</td></tr>
<tr><td>Grudzień</td><td>Odpoczynek ogrodu: plan na przyszły rok, rośliny doniczkowe (podlewanie w dni liścia), kiełki i szczypiorek na parapecie.</td></tr>
</tbody></table></div>`,
    faq: [
      ['Kiedy siać według kalendarza księżycowego?', 'Rośliny nadziemne siej przy przybywającym Księżycu, warzywa korzeniowe przy ubywającym. Najlepiej w dniu pasującego typu: pomidory w dniu owocu, marchew w dniu korzenia, sałatę w dniu liścia, kwiaty w dniu kwiatu.'],
      ['Kiedy przycinać drzewa i krzewy?', 'Przy ubywającym Księżycu, najlepiej gdy jest opadający. Rośliny mniej wtedy „krwawią” sokiem i szybciej się goją.'],
      ['Czym jest Księżyc wznoszący i opadający?', 'To co innego niż faza. Przez około dwa tygodnie Księżyc z dnia na dzień wznosi się wyżej nad horyzont, przez kolejne dwa opada. Wznoszący sprzyja siewowi, opadający sadzeniu i przesadzaniu.'],
      ['Czy ten kalendarz używa znaków zodiaku czy gwiazdozbiorów?', 'Znaków zodiaku, tak jak większość polskich kalendarzy księżycowych. Niektóre systemy, np. biodynamiczne, liczą według gwiazdozbiorów, dlatego daty mogą się tam różnić o dzień lub dwa.']
    ]
  },
  sprawy: {
    plik: 'wazne-sprawy.html',
    tytul: 'Dobre dni na ważne decyzje i nowe początki według Księżyca',
    h1: 'Dobre dni na ważne sprawy',
    opis: 'Kiedy zacząć nową pracę, podpisać umowę, poprosić o podwyżkę albo zakończyć sprawę? Księżycowy kalendarz ważnych decyzji: dziś, najlepsze dni w najbliższych tygodniach i znaczenie faz.',
    lead: 'Na górze widzisz, czy dziś to dobry dzień na start nowej sprawy, a niżej najlepsze dni na umowy, rozmowy i nowe początki w najbliższych tygodniach.',
    zasady: `<h2>Cykl Księżyca w praktyce</h2>
<div class="tw"><table class="tab"><thead><tr><th>Faza</th><th>Na co jest dobra</th><th>Czego unikać</th></tr></thead><tbody>
<tr><td>Nów</td><td>Wyznaczenie celu, zapisanie planu, intencje, odpoczynek</td><td>Ogłaszania i podpisywania</td></tr>
<tr><td>Przybywający sierp</td><td>Start: nowa praca, kurs, wysłanie CV, pierwsza rozmowa, otwarcie działalności</td><td>Rezygnowania przy pierwszej trudności</td></tr>
<tr><td>I kwadra</td><td>Decyzje, które dojrzewały od nowiu; usuwanie przeszkód</td><td>Odkładania na później</td></tr>
<tr><td>Przybywający garb</td><td>Umowy, negocjacje, prośba o podwyżkę, dopracowanie szczegółów</td><td>Zaczynania od zera</td></tr>
<tr><td>Pełnia</td><td>Podsumowanie, świętowanie, rozmowa o uczuciach</td><td>Kłótni, decyzji w emocjach, podpisów pod presją</td></tr>
<tr><td>Ubywający garb</td><td>Kończenie projektów, oddawanie długów, dzielenie się wiedzą</td><td>Wielkich nowych zobowiązań</td></tr>
<tr><td>III kwadra</td><td>Rezygnacje, wypowiedzenia, trudne rozmowy kończące</td><td>Kupowania na impuls</td></tr>
<tr><td>Ubywający sierp</td><td>Odpoczynek, porządki, zamykanie spraw</td><td>Startu czegokolwiek nowego</td></tr>
</tbody></table></div>
<h2>Do czego sprzyja Księżyc w znakach</h2>
<div class="tw"><table class="tab"><tbody>
<tr><td>Baran</td><td>Odważny pierwszy krok, sport, sprawy pilne</td></tr>
<tr><td>Byk</td><td>Pieniądze, zakupy na lata, umowy finansowe</td></tr>
<tr><td>Bliźnięta</td><td>Rozmowy, telefony, wysyłanie wiadomości, krótkie wyjazdy</td></tr>
<tr><td>Rak</td><td>Dom, rodzina, przeprowadzka, rozmowy z bliskimi</td></tr>
<tr><td>Lew</td><td>Wystąpienia, rozmowa o awansie, randka, twórczość</td></tr>
<tr><td>Panna</td><td>Dokumenty, urzędy, plany, zdrowe nawyki</td></tr>
<tr><td>Waga</td><td>Negocjacje, umowy, zaręczyny, spotkania we dwoje</td></tr>
<tr><td>Skorpion</td><td>Szczere rozmowy, inwestycje, sprawy wspólnych pieniędzy</td></tr>
<tr><td>Strzelec</td><td>Podróże, nauka, sprawy urzędowe i prawne</td></tr>
<tr><td>Koziorożec</td><td>Kariera, ważne podpisy, plany długoterminowe</td></tr>
<tr><td>Wodnik</td><td>Nowe pomysły, technologia, praca w grupie</td></tr>
<tr><td>Ryby</td><td>Intuicja, pomoc innym, sztuka; gorzej umowy i liczby</td></tr>
</tbody></table></div>`,
    faq: [
      ['Kiedy najlepiej zacząć coś nowego?', 'W ciągu kilku dni po nowiu, przy przybywającym Księżycu. Najmocniejsze są dni, gdy Księżyc jest wtedy w Baranie, Byku, Lwie, Wadze, Strzelcu lub Koziorożcu.'],
      ['Kiedy podpisać umowę?', 'Przy przybywającym Księżycu, najlepiej w znaku Byka, Wagi lub Koziorożca. Unikaj dnia pełni i dni zaćmień.'],
      ['Kiedy coś zakończyć lub zrezygnować?', 'Przy ubywającym Księżycu, najlepiej około III kwadry. To dobry czas na wypowiedzenie, rozstanie z projektem albo spłatę długu.']
    ]
  },
  cialo: {
    plik: 'uroda-i-dom.html',
    tytul: 'Księżycowy kalendarz urody i porządków: depilacja, detoks, sprzątanie',
    h1: 'Uroda, zdrowie i porządki',
    opis: 'Kiedy zrobić depilację, detoks, maseczkę albo wielkie sprzątanie według Księżyca. Dziś, najlepsze dni w najbliższych tygodniach i zasady dla faz Księżyca.',
    lead: 'Na górze widzisz, czy dziś to dobry dzień na depilację, detoks i porządki, a niżej najlepsze dni w najbliższych tygodniach.',
    zasady: `<h2>Zasady według faz</h2>
<div class="tw"><table class="tab"><thead><tr><th>Co</th><th>Najlepiej</th><th>Dlaczego (według tradycji)</th></tr></thead><tbody>
<tr><td>Depilacja</td><td>Ubywający Księżyc, najlepiej w Koziorożcu, Pannie lub Byku</td><td>Włosy odrastają wolniej i są słabsze.</td></tr>
<tr><td>Detoks, post, rzucanie nałogów</td><td>Nów i ubywający Księżyc</td><td>Organizm łatwiej się oczyszcza i pozbywa nadmiaru.</td></tr>
<tr><td>Maseczki, nawilżanie, odżywianie</td><td>Przybywający Księżyc i pełnia</td><td>Skóra najlepiej przyjmuje składniki odżywcze.</td></tr>
<tr><td>Peeling, usuwanie zrogowaceń</td><td>Ubywający Księżyc</td><td>Czas usuwania tego, co zbędne.</td></tr>
<tr><td>Wielkie sprzątanie, wyrzucanie rzeczy</td><td>Ubywający Księżyc</td><td>Brud ma schodzić łatwiej, a łatwiej też rozstać się z rzeczami.</td></tr>
<tr><td>Pranie, mycie okien</td><td>Ubywający Księżyc, dni powietrza (Bliźnięta, Waga, Wodnik)</td><td>Okna mają być czyste bez smug.</td></tr>
<tr><td>Wietrzenie pościeli, przetwory</td><td>Przybywający Księżyc</td><td>Czas gromadzenia i odnawiania.</td></tr>
</tbody></table></div>`,
    faq: [
      ['Kiedy robić depilację według Księżyca?', 'Przy ubywającym Księżycu, czyli od pełni do nowiu. Według tradycji włosy odrastają wtedy wolniej. Najlepsze są dni, gdy Księżyc jest w znakach ziemi: Byku, Pannie, Koziorożcu.'],
      ['Kiedy zacząć dietę lub detoks?', 'W dniu nowiu albo zaraz po pełni. Ubywający Księżyc tradycyjnie sprzyja oczyszczaniu i pozbywaniu się nadmiaru.'],
      ['Czy w pełnię gorzej się śpi?', 'Wiele osób tak twierdzi i część badań snu też to sugeruje. Na wszelki wypadek przed pełnią warto położyć się wcześniej i zaciemnić sypialnię.']
    ]
  }
};
