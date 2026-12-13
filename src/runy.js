/* ===== Runy (Starszy Futhark) i numerologia pitagorejska ===== */
// [nazwa, znaczenie dosłowne, znaczenie, odwrócona (merkstave) lub null dla run symetrycznych, ścieżka SVG]
const RUNES=[
['Fehu','bydło, majątek','Bogactwo ruchome: pieniądze, zarobek, owoc pracy. Majątek, który trzeba mądrze obracać i którym warto się dzielić; staroangielski poemat runiczny mówi, że daje radość, gdy jest rozdawany.','Strata, zastój finansowy, chciwość albo zmarnowana okazja.','M12 4V58M12 22L30 8M12 36L30 22'],
['Uruz','tur','Surowa siła i zdrowie jak u dzikiego tura. Wytrwałość, odwaga, energia ciała; czas, by stawić czoła wyzwaniu.','Słabość, choroba ducha, siła użyta przeciw sobie, utracona szansa.','M10 58V6L30 20V58'],
['Thurisaz','olbrzym, cierń','Siła obronna i cierń, który chroni, ale rani. Przeszkoda, przed którą trzeba się zatrzymać i przemyśleć ruch.','Pochopność, złośliwość, kłopoty, które sam na siebie ściągasz.','M12 4V58M12 18L28 31L12 44'],
['Ansuz','bóg, słowo','Słowo, natchnienie i mądrość; rada, wiadomość, rozmowa. Runę poświęconą Odynowi czyta się jako znak, by słuchać i mówić mądrze.','Nieporozumienie, manipulacja słowem, zła rada.','M12 4V58M12 6L28 18M12 22L28 34'],
['Raidho','podróż, jazda','Droga i ruch we właściwym rytmie: podróż, zmiana miejsca, postęp. Także porządek i słuszna decyzja.','Opóźniona podróż, zły kierunek, chaos w planach.','M12 58V4L28 16L12 29L28 58'],
['Kenaz','pochodnia','Światło w ciemności: zrozumienie, twórczość, rzemiosło, ogień pasji. Coś staje się jasne.','Zgaśnięcie zapału, niejasność, koniec etapu.','M28 6L12 31L28 56'],
['Gebo','dar','Dar i wymiana: partnerstwo, hojność, równowaga dawania i brania. Często zapowiada związek lub umowę.',null,'M8 6L32 56M32 6L8 56'],
['Wunjo','radość','Radość, spełnienie, harmonia we wspólnocie. Dobry czas, poczucie, że jest się na swoim miejscu.','Smutek, wyobcowanie, rozczarowanie.','M12 58V4L28 17L12 30'],
['Hagalaz','grad','Grad: nagła, niezależna od ciebie burza, która niszczy, ale i oczyszcza. Zmiana przychodzi z zewnątrz.',null,'M10 4V58M30 4V58M10 22L30 40'],
['Naudiz','potrzeba','Potrzeba i ograniczenie, które uczy. Cierpliwość, opór, ogień rozniecany tarciem; z niedostatku rodzi się siła.',null,'M20 4V58M12 22L28 38'],
['Isa','lód','Lód: zatrzymanie, zamrożenie sprawy, czas czekania i skupienia. Nie rób nic na siłę.',null,'M20 4V58'],
['Jera','rok, żniwa','Żniwa i cykl roku: zbierasz to, co zasiałeś. Nagroda za cierpliwą pracę, która przychodzi w swoim czasie.',null,'M18 10L8 22L18 34M22 28L32 40L22 52'],
['Eihwaz','cis','Cis, drzewo wiecznie zielone, łączące życie i śmierć. Wytrzymałość, ochrona, przejście przez trudny próg.',null,'M20 4V58M20 4L30 14M20 58L10 48'],
['Perthro','kubek do losowania','Tajemnica losu i rzut kośćmi: coś ukrytego, przypadek, intuicja. Nie wszystko da się przewidzieć.','Sekrety wychodzą na jaw, rozczarowanie, zła passa.','M12 4V58M12 6L28 18V24M12 56L28 44V38'],
['Algiz','łoś, ochrona','Ochrona i czujność; tarcza i wyższa opieka. Zaufaj instynktowi, który ostrzega.','Bezbronność, zaniedbanie ostrzeżeń, ryzyko.','M20 58V4M20 22L8 6M20 22L32 6'],
['Sowilo','słońce','Słońce: zwycięstwo, energia, sukces i jasność. Jedna z najszczęśliwszych run.',null,'M26 4L10 22L28 38L12 58'],
['Tiwaz','bóg Tyr','Sprawiedliwość, honor i zwycięstwo w słusznej sprawie; ofiara dla większego dobra.','Niesprawiedliwość, brak motywacji, przegrana walka.','M20 58V4M20 4L8 18M20 4L32 18'],
['Berkano','brzoza','Brzoza: narodziny, rozwój, płodność i troska. Nowy początek, który trzeba pielęgnować.','Problemy rodzinne, zastój w rozwoju, niepokój.','M12 4V58M12 4L28 17L12 30L28 44L12 58'],
['Ehwaz','koń','Koń i jeździec: współpraca, zaufanie, ruch naprzód. Partnerstwo, w którym obie strony się wspierają.','Rozdźwięk, niepokój, utrata zaufania.','M10 58V4L20 18L30 4V58'],
['Mannaz','człowiek','Człowiek i ludzkość: samoświadomość, relacje, wzajemna pomoc. Patrz na siebie i innych uczciwie.','Izolacja, samooszukiwanie, nieżyczliwość.','M10 58V4M30 58V4M10 4L30 26M30 4L10 26'],
['Laguz','woda, jezioro','Woda: intuicja, emocje, przepływ, podświadomość. Płyń z prądem i zaufaj przeczuciom.','Zagubienie w emocjach, złe przeczucia, strach.','M14 58V4L28 18'],
['Ingwaz','bóg Ing','Nasienie i spełnienie: zakończony etap, który daje początek nowemu. Spokój po pracy, płodność.',null,'M20 12L30 31L20 50L10 31Z'],
['Dagaz','dzień','Świt: przełom, przebudzenie, przejście z ciemności do światła. Wielka pozytywna zmiana.',null,'M8 6V56M32 6V56M8 6L32 56M32 6L8 56'],
['Othala','dziedzictwo','Dom rodzinny, ziemia przodków, dziedzictwo i wartości. Bezpieczeństwo i to, co trwałe.','Utrata korzeni, spór o spadek, poczucie wykorzenienia.','M20 4L32 18L20 32L8 18ZM14 26L6 58M26 26L34 58']
];
function runeSVG(i,rev){return `<svg viewBox="0 0 40 62" class="rune${rev?' rv':''}" role="img" aria-label="${RUNES[i][0]}"><path d="${RUNES[i][4]}" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}

/* --- numerologia --- */
const NUM={
1:['Przywódca','Niezależność, inicjatywa, odwaga. Jesteś tu, by zaczynać i prowadzić; uczysz się samodzielności, ale i tego, że nie wszystko trzeba robić samemu.'],
2:['Dyplomata','Wrażliwość, współpraca, intuicja. Twoja siła to łączenie ludzi i wyczucie; uczysz się stawiać granice i wierzyć w siebie.'],
3:['Twórca','Ekspresja, radość, słowo i sztuka. Masz dar inspirowania; uczysz się skupienia i doprowadzania rzeczy do końca.'],
4:['Budowniczy','Porządek, praca, solidność. Budujesz trwałe fundamenty; uczysz się elastyczności, gdy plan musi się zmienić.'],
5:['Odkrywca','Wolność, zmiana, przygoda. Potrzebujesz ruchu i nowych doświadczeń; uczysz się odpowiedzialności za swoją wolność.'],
6:['Opiekun','Miłość, rodzina, odpowiedzialność, piękno. Troszczysz się o innych; uczysz się, że nie musisz ratować wszystkich.'],
7:['Mędrzec','Analiza, duchowość, poszukiwanie prawdy. Potrzebujesz ciszy i głębi; uczysz się ufać ludziom i intuicji.'],
8:['Strateg','Władza, pieniądze, sukces materialny. Masz talent do zarządzania; uczysz się używać siły uczciwie i w równowadze.'],
9:['Humanista','Współczucie, mądrość, zamykanie cykli. Myślisz o świecie szeroko; uczysz się odpuszczać i przebaczać.'],
11:['Mistrzowska 11: Wizjoner','Liczba mistrzowska: silna intuicja, natchnienie i wrażliwość. Możesz inspirować innych, ale napięcie nerwowe wymaga dbania o spokój.'],
22:['Mistrzowska 22: Mistrz budowniczy','Liczba mistrzowska: zdolność przekuwania wielkich wizji w trwałe dzieła. Wielki potencjał i wielka presja.'],
33:['Mistrzowska 33: Mistrz nauczyciel','Liczba mistrzowska: bezwarunkowa troska i nauczanie przez przykład. Rzadka i wymagająca wibracja służby.']
};
const PY={1:'nowy początek: siej, zaczynaj, podejmuj decyzje',2:'cierpliwość i współpraca: rzeczy dojrzewają, liczą się relacje',3:'ekspresja i radość: kontakty, twórczość, widoczność',4:'praca i fundamenty: porządkuj, buduj, dbaj o zdrowie',5:'zmiana i wolność: podróże, nowości, ruch',6:'dom i odpowiedzialność: rodzina, związek, troska',7:'refleksja: nauka, duchowość, czas dla siebie',8:'żniwa i władza: pieniądze, kariera, efekty pracy',9:'zamknięcie cyklu: porządki, odpuszczanie, przygotowanie do nowego'};
const red=(n,keep=true)=>{while(n>9&&!(keep&&(n==11||n==22||n==33)))n=String(n).split('').reduce((a,c)=>a+ +c,0);return n};
const plain=s=>s.toLowerCase().replace(/ą/g,'a').replace(/ć/g,'c').replace(/ę/g,'e').replace(/ł/g,'l').replace(/ń/g,'n').replace(/ó/g,'o').replace(/ś/g,'s').replace(/[źż]/g,'z').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');
const lv=c=>((c.charCodeAt(0)-97)%9)+1;
function numerology(name,y,m,d){
 const lp=red(red(d)+red(m)+red(String(y).split('').reduce((a,c)=>a+ +c,0)));
 const L=plain(name).split(''),V='aeiouy';
 const ex=red(L.reduce((a,c)=>a+lv(c),0)),su=red(L.filter(c=>V.includes(c)).reduce((a,c)=>a+lv(c),0)),pe=red(L.filter(c=>!V.includes(c)).reduce((a,c)=>a+lv(c),0));
 const bd=red(d),ma=red(red(lp,false)+red(ex,false));
 const now=new Date(),py=red(red(d)+red(m)+red(String(now.getFullYear()).split('').reduce((a,c)=>a+ +c,0)),false);
 return {lp,ex,su,pe,bd,ma,py};
}
function numHTML(n,name,full){
 const card=(t,v,sub)=>`<div class="b3"><div class="nb">${v}</div><h3>${t}: ${NUM[v][0]}</h3><div class="small mut">${sub}</div><p>${NUM[v][1]}</p></div>`;
 let h=`<div class="big3">${card('Droga życia',n.lp,'z pełnej daty urodzenia; najważniejsza liczba')}${full?card('Liczba ekspresji',n.ex,'z pełnego imienia i nazwiska: twoje talenty')+card('Pragnienie duszy',n.su,'z samogłosek: czego naprawdę chcesz')+card('Osobowość',n.pe,'ze spółgłosek: jak cię widzą inni')+card('Dzień urodzin',n.bd,'szczególny talent na drogę')+card('Liczba dojrzałości',n.ma,'kim stajesz się po czterdziestce'):''}</div>`;
 if(full)h+=`<div class="synth" style="margin-top:18px"><h3>Twój rok osobisty ${new Date().getFullYear()}: ${n.py}</h3><p>To rok, w którym dominuje ${PY[n.py]}.</p></div>`;
 return h;
}
