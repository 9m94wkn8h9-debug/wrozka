/* ===== Chiny: Cztery Filary Przeznaczenia (Ba Zi) i I Ching ===== */
const STEMS=['Jia','Yi','Bing','Ding','Wu','Ji','Geng','Xin','Ren','Gui'],STEMC='甲乙丙丁戊己庚辛壬癸';
const BR=['Zi','Chou','Yin','Mao','Chen','Si','Wu','Wei','Shen','You','Xu','Hai'],BRC='子丑寅卯辰巳午未申酉戌亥';
const EL=['Drewno','Ogień','Ziemia','Metal','Woda'],ELG=['Drewna','Ognia','Ziemi','Metalu','Wody'];
const ELC=['#7fd6a0','#ff7a5c','#d9b45f','#e9e6ea','#7fb4ff'];
const stemEl=s=>Math.floor(s/2),brEl=[4,2,0,0,2,1,1,2,3,3,2,4];
const ANIM=[['Szczur','bystry, zaradny, towarzyski i oszczędny; wyczuwa okazje, zanim inni je zobaczą'],['Bawół','cierpliwy, pracowity i niezawodny; idzie powoli, ale zawsze dochodzi do celu'],['Tygrys','odważny, charyzmatyczny i niezależny; lubi ryzyko i nie znosi niesprawiedliwości'],['Królik','łagodny, dyplomatyczny i wyczulony na piękno; szuka spokoju i harmonii'],['Smok','energiczny, ambitny i pełen wiary w siebie; urodzony przywódca z rozmachem'],['Wąż','mądry, intuicyjny i tajemniczy; myśli głęboko i działa w odpowiedniej chwili'],['Koń','wolny duch, żywiołowy i szczery; potrzebuje ruchu, przestrzeni i ludzi'],['Koza','wrażliwa, artystyczna i opiekuńcza; dobrze czuje się w spokojnym, pięknym otoczeniu'],['Małpa','pomysłowa, dowcipna i wszechstronna; rozwiązuje problemy, na których inni się zatrzymują'],['Kogut','szczery, pracowity i dbały o szczegół; lubi porządek i bywa bezpośredni do bólu'],['Pies','lojalny, uczciwy i opiekuńczy; staje w obronie bliskich i słabszych'],['Świnia','hojna, życzliwa i ufna; ceni przyjemności życia i dobrych ludzi wokół']];
const DM=[
 ['Wielkie drzewo','Rośniesz prosto ku górze: jesteś prostolinijny, zasadniczy i opiekuńczy wobec innych, którzy chronią się w twoim cieniu. Trudno cię zgiąć; łatwiej złamać, więc ucz się elastyczności.'],
 ['Kwiat i pnącze','Jesteś giętki jak pnącze, które oplecie każdą przeszkodę. Dyplomacja, wdzięk i zdolność przetrwania to twoje siły; potrzebujesz oparcia, ale zawsze znajdziesz drogę do światła.'],
 ['Słońce','Świecisz dla wszystkich: jesteś hojny, otwarty, entuzjastyczny i widoczny z daleka. Nie umiesz długo ukrywać uczuć; twoje ciepło przyciąga ludzi.'],
 ['Płomień świecy','Twoje światło jest bliskie i skupione: dajesz ciepło tym, którzy są obok, i oświetlasz drogę w ciemności. Intuicja i delikatność to twoje dary, ale płomień łatwo zachwiać.'],
 ['Góra','Jesteś stały, spokojny i godny zaufania jak góra. Ludzie opierają się na tobie; ty sam potrzebujesz czasu, by coś zmienić, i nie lubisz pośpiechu.'],
 ['Żyzna ziemia','Jesteś jak ogród: karmisz, pielęgnujesz i pozwalasz innym rosnąć. Praktyczny, troskliwy i pomocny; pamiętaj, by zostawić coś z siebie dla siebie.'],
 ['Miecz i ruda','Jesteś zdecydowany, sprawiedliwy i lojalny. Mówisz wprost, działasz szybko i nie boisz się konfrontacji; w ogniu prób hartujesz się jak stal.'],
 ['Klejnot','Jesteś wyrafinowany, precyzyjny i wrażliwy na piękno. Chcesz błyszczeć i być docenionym; krytyka rani cię bardziej, niż pokazujesz.'],
 ['Ocean i rzeka','Jesteś bystry, swobodny i niepowstrzymany jak wielka woda. Masz szerokie horyzonty i dużo energii; potrzebujesz brzegów, by nie rozlać się na wszystko.'],
 ['Deszcz i rosa','Działasz subtelnie i cicho przenikasz wszędzie jak deszcz. Intuicja, mądrość i wyobraźnia to twoje siły; zmieniasz świat delikatnie, ale skutecznie.']
];
const ELD=['wzrost, planowanie, życzliwość','pasja, widoczność, radość','stabilność, zaufanie, troska','dyscyplina, decyzja, sprawiedliwość','mądrość, elastyczność, intuicja'];
const gen=e=>(e+1)%5,ctrl=e=>(e+2)%5;
function rel(dm,e){if(e===dm)return 'same';if(gen(e)===dm)return 'res';if(gen(dm)===e)return 'out';if(ctrl(dm)===e)return 'wealth';return 'off'}
const RELT={same:['Rok towarzysza','sprzyja współpracy, przyjaźniom i rywalizacji; łatwiej o sojuszników, ale i o konkurencję'],res:['Rok wsparcia','sprzyja nauce, odpoczynkowi i pomocy od innych; dobry czas na rozwój i zdobycie kwalifikacji'],out:['Rok ekspresji','sprzyja twórczości, wystąpieniom i nowym pomysłom; uważaj, by nie wydać zbyt wiele energii'],wealth:['Rok bogactwa','przynosi okazje finansowe i działanie; pieniądze przychodzą przez wysiłek i odwagę'],off:['Rok władzy i presji','przynosi odpowiedzialność, wymagania i szansę na awans; dyscyplina zostanie nagrodzona']};
function jdn(y,m,d){const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045}
function baziCalc(p,solar){
 const {utc}=localToUtc(p.y,p.m,p.d,p.noTime?12:p.h,p.noTime?0:p.mi,p.tz);
 let lt;
 if(solar){lt=new Date(utc.getTime()+(p.lon*4+eqTime(utc))*60000)}else{const off=localToUtc(p.y,p.m,p.d,12,0,p.tz).off;lt=new Date(utc.getTime()+off*60000)}
 const Y=lt.getUTCFullYear(),M=lt.getUTCMonth()+1,Dd=lt.getUTCDate(),H=lt.getUTCHours(),Mi=lt.getUTCMinutes();
 const sl=norm(Astronomy.SunPosition(Astronomy.MakeTime(utc)).elon);
 let yy=Y;if(M<=2&&sl>=270&&sl<315)yy=Y-1; // przed Li Chun (Słońce 315°)
 const yi=((yy-4)%60+60)%60,ys=yi%10,yb=yi%12;
 const mIdx=Math.floor(norm(sl-315)/30),mb=(2+mIdx)%12,ms=(((ys%5)*2+2)+mIdx)%10;
 const di=(jdn(Y,M,Dd)+49)%60,ds=di%10,db=di%12;
 let pil=[[ys,yb],[ms,mb],[ds,db]];
 if(!p.noTime){const hb=Math.floor(((H*60+Mi+60)%1440)/120),hs=((ds%5)*2+hb)%10;pil.push([hs,hb])}
 return {pil,lt,solar,yy};
}
function baziHTML(p,full){
 const b=baziCalc(p,true),dm=b.pil[2][0],dme=stemEl(dm);
 const names=['Rok','Miesiąc','Dzień','Godzina'],mean=['przodkowie, dzieciństwo i świat zewnętrzny','rodzice, kariera i młodość','ty sam i twój partner','dzieci, marzenia i późne lata'];
 let h=`<div class="pillars">${b.pil.map(([s,br],i)=>`<div class="pil${i==2?' dm':''}"><div class="small mut">${names[i]}</div><div class="ch" style="color:${ELC[stemEl(s)]}">${STEMC[s]}</div><div class="small">${STEMS[s]} · ${s%2?'yin':'yang'} ${ELG[stemEl(s)].toLowerCase()}</div><div class="ch" style="color:${ELC[brEl[br]]}">${BRC[br]}</div><div class="small">${BR[br]} · ${ANIM[br][0]}</div><div class="small mut" style="margin-top:6px">${mean[i]}</div></div>`).join('')}</div>`;
 h+=`<div class="big3" style="margin-top:18px"><div class="b3"><h3>Pan Dnia: ${DM[dm][0]}</h3><div class="small mut">${STEMS[dm]} ${STEMC[dm]} · ${dm%2?'yin':'yang'} ${ELG[dme].toLowerCase()}</div><p>${DM[dm][1]}</p></div><div class="b3"><h3>Znak roku: ${ANIM[b.pil[0][1]][0]}</h3><div class="small mut">${ELG[stemEl(b.pil[0][0])]} · rok liczony od Li Chun</div><p>${ANIM[b.pil[0][1]][0]}: ${ANIM[b.pil[0][1]][1]}.</p></div></div>`;
 if(p.noTime)h+=`<p class="small mut">Bez godziny urodzenia liczę trzy filary (rok, miesiąc, dzień). Filar godziny wymaga godziny narodzin.</p>`;
 if(!full)return h;
 const cnt=[0,0,0,0,0];b.pil.forEach(([s,br],i)=>{cnt[stemEl(s)]+=1;cnt[brEl[br]]+=i==1?2:1});
 const tot=cnt.reduce((a,c)=>a+c,0),sup=cnt[dme]+cnt[(dme+4)%5],strong=sup/tot>=0.5;
 const fav=strong?[gen(dme),ctrl(dme),(dme+3)%5]:[(dme+4)%5,dme];
 const mx=Math.max(...cnt);
 h+=`<div class="twocol" style="margin-top:22px"><div><h3>Równowaga pięciu przemian</h3><div class="bars">${cnt.map((v,i)=>`<div class="bar"><span>${EL[i]}</span><i style="width:${(v/mx*100).toFixed(0)}%;background:${ELC[i]}"></i><span>${v}</span></div>`).join('')}</div><p class="small mut">Liczę pnie i gałęzie, a gałąź miesiąca podwójnie, bo pora roku najmocniej wzmacnia lub osłabia żywioły.${cnt.some(v=>v==0)?' Brakuje żywiołu: '+cnt.map((v,i)=>v?null:EL[i]).filter(Boolean).join(', ')+'; jego cechy warto świadomie rozwijać.':''}</p></div>
 <div><h3>Siła Pana Dnia</h3><p>${strong?`Twój Pan Dnia jest <b>silny</b> (${Math.round(sup/tot*100)}% wsparcia). Masz dużo własnej energii; służy ci to, co ją ukierunkowuje i wykorzystuje.`:`Twój Pan Dnia jest <b>słaby</b> (${Math.round(sup/tot*100)}% wsparcia). Najlepiej rozwijasz się, gdy masz oparcie, naukę i sojuszników.`}</p><p><b>Sprzyjające żywioły:</b> ${fav.map(e=>EL[e]+' ('+ELD[e]+')').join('; ')}.</p><p class="small mut">W praktyce: kolory, kierunki, zawody i pory roku związane z tymi żywiołami są dla ciebie korzystne.</p></div></div>`;
 const now=new Date(),cy=baziCalc({y:now.getFullYear(),m:now.getMonth()+1,d:now.getDate(),h:12,mi:0,tz:p.tz,lat:p.lat,lon:p.lon},false);
 const [cs,cb]=cy.pil[0],r1=rel(dme,stemEl(cs)),r2=rel(dme,brEl[cb]);
 h+=`<div class="synth" style="margin-top:20px"><h3>Twój rok ${cy.yy}: ${STEMC[cs]}${BRC[cb]} ${STEMS[cs]} ${BR[cb]}, rok ${ELG[stemEl(cs)].toLowerCase()} i ${ANIM[cb][0].toLowerCase()==='koń'?'Konia':ANIM[cb][0]}</h3><p><b>${RELT[r1][0]}.</b> Niebiański pień roku ${RELT[r1][1]}.</p>${r2!==r1?`<p>Ziemska gałąź roku dodaje do tego: ${RELT[r2][1]}.</p>`:''}<p>${fav.includes(stemEl(cs))?'Żywioł roku jest dla ciebie sprzyjający: to dobry czas, by działać śmiało.':'Żywioł roku nie należy do twoich sprzyjających: działaj rozważnie i dbaj o równowagę.'}</p>${[b.pil[0][1],b.pil[2][1]].includes((cb+6)%12)?`<p>Gałąź roku stoi w opozycji (zderzeniu) do ${b.pil[2][1]==(cb+6)%12?'gałęzi twojego dnia':'gałęzi twojego roku'}: tradycja zapowiada zmiany, przeprowadzki lub napięcia; lepiej je zaplanować niż dać się zaskoczyć.</p>`:''}</div>`;
 h+=`<p class="small mut" style="margin-top:12px">Obliczenia: granica roku w Li Chun (Słońce na 315°), miesiące według 12 węzłów słonecznych, dzień z cyklu 60 dni, godzina według prawdziwego czasu słonecznego miejsca urodzenia (${b.lt.getUTCHours()}:${String(b.lt.getUTCMinutes()).padStart(2,'0')}). Analiza uproszczona: bez ukrytych pni i cykli szczęścia.</p>`;
 return h;
}

/* ----- I Ching ----- */
const TRI=[['Niebo','☰','siła, twórczość'],['Jezioro','☱','radość, otwartość'],['Ogień','☲','jasność, przylgnięcie'],['Grom','☳','poruszenie, początek'],['Wiatr','☴','łagodne przenikanie'],['Woda','☵','otchłań, niebezpieczeństwo'],['Góra','☶','bezruch, granica'],['Ziemia','☷','przyjmowanie, oddanie']];
// trygram z linii (dół->góra, 1=yang): klucz binarny
const TRIK={'111':0,'110':1,'101':2,'100':3,'011':4,'010':5,'001':6,'000':7};
// tablica King Wen [górny][dolny] w kolejności Niebo, Grom, Woda, Góra, Ziemia, Wiatr, Ogień, Jezioro
const KWO=[0,3,5,6,7,4,2,1];
const KW=[[1,25,6,33,12,44,13,10],[34,51,40,62,16,32,55,54],[5,3,29,39,8,48,63,60],[26,27,4,52,23,18,22,41],[11,24,7,15,2,46,36,19],[9,42,59,53,20,57,37,61],[14,21,64,56,35,50,30,38],[43,17,47,31,45,28,49,58]];
function hexNum(lines){const lo=TRIK[lines.slice(0,3).join('')],up=TRIK[lines.slice(3).join('')];return KW[KWO.indexOf(up)][KWO.indexOf(lo)]}
const HX=[null,
['Twórczość','Czysta siła nieba. Wielki sukces dzięki wytrwałości; działaj, ale z umiarem i w zgodzie z porządkiem rzeczy.'],
['Przyjmowanie','Ziemia, która przyjmuje i karmi. Sukces przez oddanie i cierpliwość: nie prowadź, podążaj, a znajdziesz drogę.'],
['Początkowe trudności','Chaos narodzin, jak kiełek przebijający ziemię. Nie forsuj, szukaj pomocników i porządkuj sprawy krok po kroku.'],
['Młodzieńcza niewiedza','Brak doświadczenia, który trzeba przemienić w naukę. Pytaj szczerze raz, słuchaj nauczyciela i nie powtarzaj pytania w kółko.'],
['Czekanie','Deszcz nadejdzie, ale jeszcze nie teraz. Czekaj spokojnie i z ufnością, posil się i przygotuj; pośpiech by zaszkodził.'],
['Spór','Konflikt racji. Nie doprowadzaj sporu do końca za wszelką cenę; szukaj mediatora i nie zaczynaj wielkich przedsięwzięć.'],
['Wojsko','Siła, która wymaga dyscypliny i dobrego dowódcy. Działaj zorganizowanie, w słusznej sprawie, z poparciem ludzi.'],
['Jedność','Trzymanie się razem. Czas, by dołączyć do wspólnoty lub ją stworzyć; nie zwlekaj, bo spóźnieni zostają z boku.'],
['Mała siła oswajająca','Chmury gęstnieją, ale deszczu jeszcze nie ma. Drobne ograniczenia; osiągniesz cel łagodnością i cierpliwością, nie siłą.'],
['Stąpanie','Idziesz po ogonie tygrysa, a on nie gryzie. Sukces dzięki dobrym manierom, ostrożności i znajomości swojego miejsca.'],
['Pokój','Niebo i ziemia się spotykają: harmonia, rozkwit, dobre czasy. Wykorzystaj je mądrze, bo każdy pokój trzeba pielęgnować.'],
['Zastój','Niebo i ziemia się rozchodzą; brak porozumienia. Wycofaj się, zachowaj wartości i przeczekaj zły czas.'],
['Wspólnota z ludźmi','Ludzie łączą się w otwartej przestrzeni. Sukces przez współpracę opartą na wspólnym celu, a nie na klikach.'],
['Wielkie posiadanie','Słońce wysoko na niebie: obfitość i powodzenie. Zachowaj skromność i hojność, a dobrobyt będzie trwały.'],
['Skromność','Góra ukryta pod ziemią. Skromność prowadzi do sukcesu; wyrównuj, oddawaj nadmiar, nie wywyższaj się.'],
['Entuzjazm','Grom wychodzi z ziemi: zapał, który porywa innych. Dobry czas, by zgromadzić ludzi i ruszyć do działania.'],
['Podążanie','Podążaj za tym, co słuszne, i dostosuj się do czasu. Kto umie służyć, ten zdobywa zwolenników.'],
['Naprawa zepsutego','Coś zepsuło się przez zaniedbanie. Teraz czas naprawy: przemyśl przyczyny, działaj zdecydowanie i pilnuj skutków.'],
['Zbliżanie się','Nadchodzi dobry czas, wiosna rośnie. Wykorzystaj go, pamiętając, że każdy wzrost kiedyś się kończy.'],
['Kontemplacja','Spójrz z wysokiej wieży. Obserwuj, zrozum, daj przykład swoim zachowaniem, zanim zaczniesz działać.'],
['Przegryzanie','Przeszkoda między szczękami, którą trzeba przegryźć. Jasna decyzja i sprawiedliwe działanie usuną problem.'],
['Wdzięk','Piękno i forma zdobią treść. Dobre w małych sprawach; w wielkich liczy się to, co pod powierzchnią.'],
['Rozpad','Rozkład od podstaw. Nie działaj teraz; czekaj, chroń to, co istotne, i pozwól odpaść temu, co zbutwiałe.'],
['Powrót','Punkt zwrotny: światło wraca po najdłuższej nocy. Nowy cykl zaczyna się sam; nie przyspieszaj go.'],
['Niewinność','Działaj szczerze i spontanicznie, bez ukrytych zamiarów. Wtedy niebo ci sprzyja; kombinowanie przyniesie pech.'],
['Wielka siła oswajająca','Wielka energia zgromadzona i ujarzmiona. Dobry czas na wielkie przedsięwzięcia, naukę i odwagę.'],
['Żywienie','Zobacz, czym karmisz siebie i innych: słowa, jedzenie, myśli. Dbaj o właściwy pokarm ciała i ducha.'],
['Przewaga wielkiego','Belka ugina się pod ciężarem. Wyjątkowa sytuacja wymaga wyjątkowego działania; działaj szybko, ale rozważnie.'],
['Otchłań','Woda za wodą, niebezpieczeństwo powtarza się. Zachowaj szczerość i wewnętrzną pewność, płyń jak woda, nie trać kierunku.'],
['Przylgnięcie','Ogień przylega do tego, co płonie. Jasność, zrozumienie i oparcie się o to, co słuszne, przyniosą sukces.'],
['Wpływ','Wzajemne przyciąganie, zaloty, poruszenie serca. Otwartość i szczerość przynoszą sukces w miłości i relacjach.'],
['Trwałość','Grom i wiatr: to, co trwa. Wytrwałość w dobrym kierunku, stałość w związkach i zasadach przynosi powodzenie.'],
['Wycofanie','Siła ciemności rośnie. Wycofaj się w porę i z godnością; to nie ucieczka, tylko mądrość, która zachowuje siły.'],
['Wielka moc','Wielka siła w ruchu. Używaj jej sprawiedliwie; prawdziwa moc nie potrzebuje przemocy.'],
['Postęp','Słońce wschodzi nad ziemią. Szybki rozwój, uznanie i awans; świeć jasno, a zostaniesz zauważony.'],
['Zaćmienie światła','Światło schowane pod ziemią. W trudnych czasach ukryj blask, zachowaj wewnętrzną jasność i przetrwaj.'],
['Rodzina','Porządek domu, w którym każdy zna swoje miejsce. Sukces przez troskę o bliskich i szczerość słów.'],
['Przeciwieństwo','Ogień idzie w górę, jezioro w dół. Różnice zdań; w małych sprawach powodzenie, w wielkich szukaj wspólnego mianownika.'],
['Przeszkoda','Góra przed tobą, woda za tobą. Zatrzymaj się, spójrz w siebie i szukaj pomocy; obejście bywa lepsze niż szturm.'],
['Wyzwolenie','Burza oczyszcza powietrze. Napięcie mija; wybacz, uporządkuj sprawy i wróć do normalności bez zwłoki.'],
['Ubytek','Coś trzeba oddać, ograniczyć lub zmniejszyć. Szczere uszczuplenie teraz przyniesie później korzyść.'],
['Przyrost','Czas wzrostu i pomocy z góry. Działaj, przedsiębierz wielkie rzeczy, pomagaj innym, a wszystko się pomnoży.'],
['Przełom','Woda wznosi się ku niebu: moment rozstrzygnięcia. Ogłoś prawdę otwarcie, ale bez przemocy i z czujnością.'],
['Spotkanie','Nieoczekiwane spotkanie z silną siłą. Uważaj na pokusę i wpływy, które z pozoru są słabe; zachowaj czujność.'],
['Gromadzenie się','Ludzie zbierają się wokół wspólnego celu. Dobry czas na zjazdy, wspólnoty i wielkie przedsięwzięcia z przewodnikiem.'],
['Wznoszenie się','Drzewo rośnie z ziemi ku górze. Wytrwały wysiłek prowadzi do awansu; szukaj wpływowych ludzi i idź naprzód.'],
['Wyczerpanie','Jezioro bez wody, ucisk. Mów mało, działaj wytrwale; w trudnościach hartuje się charakter i przychodzi sukces.'],
['Studnia','Studnia jest niezmienna, choć miasta się zmieniają. Sięgnij do źródła; dbaj, by lina nie pękła i dzban się nie rozbił.'],
['Przewrót','Zmiana jak linienie zwierzęcia. Przewrót powiedzie się, jeśli przyjdzie w odpowiednim czasie i będzie słuszny.'],
['Kocioł','Kocioł ofiarny: przemiana, która żywi i uświęca. Wielkie powodzenie przez kulturę, mądrość i właściwy porządek.'],
['Wstrząs','Grom za gromem: przestrach, po którym przychodzi śmiech. Wstrząs uczy czujności; ten, kto zachowa spokój, nic nie traci.'],
['Bezruch','Góra na górze. Uspokój myśli i ciało, zatrzymaj się we właściwym momencie. Spokój przynosi jasność.'],
['Stopniowy rozwój','Drzewo na górze rośnie powoli. Wszystko w swoim czasie; jak zaręczyny i ślub, które wymagają właściwej kolejności.'],
['Wydawana za mąż dziewczyna','Relacja, w której nie decydujesz. Uważaj na pochopne kroki; poznaj swoje miejsce i działaj ostrożnie.'],
['Obfitość','Szczyt pełni, jak słońce w południe. Ciesz się nią bez smutku, wiedząc, że po południu przychodzi wieczór.'],
['Wędrowiec','Ogień na górze: podróżny w obcym kraju. Bądź skromny, ostrożny i uprzejmy; małe sprawy się powiodą.'],
['Łagodność','Wiatr przenika wszędzie. Wpływaj łagodnie i wytrwale, jasno określ cel i działaj małymi krokami.'],
['Radość','Jezioro na jeziorze. Szczera radość i wymiana z innymi; nauka i rozmowy z przyjaciółmi przynoszą powodzenie.'],
['Rozproszenie','Wiatr nad wodą rozprasza lody. Rozpuść egoizm i podziały; wspólny cel lub wartości łączą rozproszonych.'],
['Ograniczenie','Jezioro ma brzegi. Rozsądne granice przynoszą sukces; zbyt surowe ograniczenia nie wytrwają długo.'],
['Wewnętrzna prawda','Szczerość tak silna, że porusza nawet ryby i świnie. Zrozum drugą stronę od środka; prawda przekona innych.'],
['Przewaga małego','Ptak nie powinien lecieć wysoko. Czas na małe sprawy, skromność i ostrożność, nie na wielkie czyny.'],
['Po spełnieniu','Wszystko na swoim miejscu. Na początku powodzenie, potem może przyjść chaos; czuwaj nad tym, co osiągnięte.'],
['Przed spełnieniem','Lis prawie przeszedł rzekę i zmoczył ogon. Przejście z chaosu do porządku jeszcze trwa; ostrożnie, z namysłem.']
];
const LINEPOS=['Pierwsza linia (początek sprawy): coś dopiero się zaczyna, działaj ostrożnie i nie wychylaj się.','Druga linia (twoje wnętrze i bliskie otoczenie): liczy się postawa i szczerość wobec bliskich.','Trzecia linia (przejście, niepewność): punkt przełomu, w którym łatwo o pochopny krok.','Czwarta linia (blisko władzy): twoje relacje z kimś silniejszym lub z instytucjami są ważne.','Piąta linia (miejsce władcy): szczyt możliwości i odpowiedzialności, najkorzystniejsza pozycja.','Szósta linia (koniec, przesada): sprawa dobiega końca albo idzie za daleko; czas odpuścić.'];
function hexSVG(lines,moving){return `<svg viewBox="0 0 120 130" class="hex" role="img" aria-label="Heksagram">${lines.map((l,i)=>{const y=112-i*20,c=moving&&moving[i]?'#ff7a5c':'#e2bf6e';return l?`<rect x="10" y="${y}" width="100" height="11" rx="2" fill="${c}"/>`:`<rect x="10" y="${y}" width="44" height="11" rx="2" fill="${c}"/><rect x="66" y="${y}" width="44" height="11" rx="2" fill="${c}"/>`}).join('')}</svg>`}
function ichingHTML(vals,q){
 const lines=vals.map(v=>v%2),mov=vals.map(v=>v==6||v==9),n1=hexNum(lines);
 const l2=lines.map((l,i)=>mov[i]?1-l:l),n2=hexNum(l2),hasMov=mov.some(Boolean);
 const tri=ls=>TRI[TRIK[ls.join('')]];const lo=tri(lines.slice(0,3)),up=tri(lines.slice(3));
 let h=`<div class="ichead"><div>${hexSVG(lines,mov)}<div class="small mut" style="text-align:center">${n1}. ${HX[n1][0]}</div></div>${hasMov?`<div class="arrow">→</div><div>${hexSVG(l2)}<div class="small mut" style="text-align:center">${n2}. ${HX[n2][0]}</div></div>`:''}</div>`;
 h+=`<div class="synth">${q?`<p class="q">„${esc2(q)}”</p>`:''}<h3>${n1}. ${HX[n1][0]}</h3><p class="small">Górny trygram: ${up[0]} ${up[1]}${VS} (${up[2]}) · dolny: ${lo[0]} ${lo[1]}${VS} (${lo[2]})</p><p>${HX[n1][1]}</p>`;
 if(hasMov){h+=`<p><b>Linie zmienne:</b></p>${mov.map((m,i)=>m?`<p>${LINEPOS[i]} ${vals[i]==9?'Silna linia yang przechodzi w yin: nadmiar siły musi się wycofać.':'Słaba linia yin przechodzi w yang: z bierności rodzi się działanie.'}</p>`:'').join('')}<p><b>Dokąd prowadzi zmiana: ${n2}. ${HX[n2][0]}.</b> ${HX[n2][1]}</p>`}
 else h+=`<p>Brak linii zmiennych: sytuacja jest stabilna i odpowiedź dotyczy jej obecnego stanu.</p>`;
 return h+`</div>`;
}
