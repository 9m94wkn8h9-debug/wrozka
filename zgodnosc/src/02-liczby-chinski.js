// Numerologia (liczba drogi życia z daty urodzenia, liczba imienia) i zodiak chiński.
Z.DROGA = {
  1: ['Przywódca', 'W miłości: samodzielność i zdecydowanie. Potrzeba osoby, która szanuje niezależność i nie walczy o stery.'],
  2: ['Dyplomata', 'W miłości: czułość i oddanie. Potrzeba bliskości, spokoju i kogoś, kto słucha.'],
  3: ['Twórca', 'W miłości: radość i ekspresja. Potrzeba śmiechu, komplementów i towarzystwa.'],
  4: ['Budowniczy', 'W miłości: wierność i konsekwencja. Potrzeba stabilności i jasnych zasad.'],
  5: ['Odkrywca', 'W miłości: spontaniczność i ciekawość. Potrzeba swobody i nowych przeżyć we dwoje.'],
  6: ['Opiekun', 'W miłości: troska i rodzinność. Potrzeba domu, odpowiedzialności i wzajemności.'],
  7: ['Mędrzec', 'W miłości: głębia i powściągliwość. Potrzeba zaufania, ciszy i rozmów o sensie.'],
  8: ['Strateg', 'W miłości: siła i opiekuńczość w praktyce. Potrzeba szacunku i wspólnych ambitnych celów.'],
  9: ['Humanista', 'W miłości: wyrozumiałość i romantyzm. Potrzeba idealizmu i kogoś o dobrym sercu.'],
  11: ['Wizjoner', 'W miłości: wrażliwość i natchnienie. Potrzeba duchowej więzi i kogoś, kto łagodzi napięcia.'],
  22: ['Mistrz budowniczy', 'W miłości: lojalność i odpowiedzialność. Potrzeba kogoś, kto wspiera wielkie plany.'],
  33: ['Mistrz nauczyciel', 'W miłości: wielka opiekuńczość. Potrzeba wdzięczności i tego, by ktoś zadbał też o opiekuna.']
};
// Grupy numerologiczne: 1-5-7 (umysł, niezależność), 2-4-8 (materia, porządek), 3-6-9 (serce, twórczość)
Z.NGRUPA = { 1: 'a', 5: 'a', 7: 'a', 2: 'b', 4: 'b', 8: 'b', 3: 'c', 6: 'c', 9: 'c' };
Z.NREL = {
  ta: [86, 'Ta sama liczba: rozumiecie swoje motywacje bez tłumaczenia. Uważajcie tylko, żeby nie wzmacniać nawzajem tych samych słabości.'],
  gr: [92, 'Liczby z tej samej rodziny: macie podobny rytm życia i podobne wartości, więc łatwo iść razem w jednym kierunku.'],
  uz: [72, 'Liczby, które się uzupełniają: każde z was wnosi coś, czego drugiemu brakuje. Warto to doceniać zamiast zmieniać drugą osobę.'],
  tr: [55, 'Liczby o innych rytmach: jedno chce czego innego niż drugie w podobnych sytuacjach. Pomaga jasny podział ról i dużo rozmowy.']
};
// pary uzupełniające się (z różnych grup), pozostałe różne grupy = trudniejsze
Z.NUZ = ['1-2', '1-3', '1-8', '2-6', '2-9', '3-5', '4-6', '4-7', '5-9', '6-8', '7-9', '3-4'];

Z.CH = [
  ['Szczur', 'szczur', 'Szczura'], ['Bawół', 'bawol', 'Bawołu'], ['Tygrys', 'tygrys', 'Tygrysa'], ['Królik', 'krolik', 'Królika'],
  ['Smok', 'smok', 'Smoka'], ['Wąż', 'waz', 'Węża'], ['Koń', 'kon', 'Konia'], ['Koza', 'koza', 'Kozy'],
  ['Małpa', 'malpa', 'Małpy'], ['Kogut', 'kogut', 'Koguta'], ['Pies', 'pies', 'Psa'], ['Świnia', 'swinia', 'Świni']
];
// liuhe: tajemni przyjaciele (suma indeksów 1 albo 13), chong: przeciwieństwa (różnica 6), hai: szkoda
Z.CHREL = {
  san: [93, 'trójkąt harmonii', 'Należycie do tego samego trójkąta harmonii w zodiaku chińskim. To jedno z najlepszych połączeń: podobne cele, wzajemne wsparcie i łatwość współpracy.'],
  liu: [90, 'tajemni przyjaciele', 'Wasze zwierzęta to para „tajemnych przyjaciół”. Ta więź działa po cichu: ufacie sobie i bronicie się nawzajem.'],
  ten: [74, 'to samo zwierzę', 'Macie to samo zwierzę. Świetnie się rozumiecie, choć czasem przeszkadza wam w drugiej osobie to, czego nie lubicie w sobie.'],
  chong: [42, 'przeciwieństwa', 'Wasze zwierzęta stoją naprzeciw siebie w kole. Chińska tradycja widzi tu zderzenie charakterów, które wymaga dużej cierpliwości, ale też uczy najwięcej.'],
  hai: [52, 'drobne zgrzyty', 'Między waszymi zwierzętami tradycja widzi „szkodę”: drobne nieporozumienia, które łatwo urastają. Lekarstwem jest mówienie o sprawach od razu.'],
  neu: [68, 'neutralne', 'Wasze zwierzęta są wobec siebie neutralne. Nie ma tu ani wielkiej harmonii, ani konfliktu: wszystko zależy od was.']
};
Z.HAI = ['0-7', '1-6', '2-5', '3-4', '8-11', '9-10'];
