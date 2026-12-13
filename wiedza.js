/* ===== Wróżka: rdzeń obliczeń (astronomia, czas, miejsca) =====
   Wymaga globalnego obiektu Astronomy (astronomy-engine, MIT). */
const D2R=Math.PI/180,R2D=180/Math.PI;
const norm=a=>((a%360)+360)%360;
const sind=a=>Math.sin(a*D2R),cosd=a=>Math.cos(a*D2R),tand=a=>Math.tan(a*D2R);
const atan2d=(y,x)=>Math.atan2(y,x)*R2D,asind=x=>Math.asin(Math.max(-1,Math.min(1,x)))*R2D;
const adiff=(a,b)=>{let d=Math.abs(norm(a)-norm(b));return d>180?360-d:d};

/* --- miejsca: [nazwa, szer., dł., strefa] --- */
const CITIES=`Warszawa|52.23|21.01|Europe/Warsaw
Kraków|50.06|19.94|Europe/Warsaw
Łódź|51.76|19.46|Europe/Warsaw
Wrocław|51.11|17.03|Europe/Warsaw
Poznań|52.41|16.93|Europe/Warsaw
Gdańsk|54.35|18.65|Europe/Warsaw
Szczecin|53.43|14.55|Europe/Warsaw
Bydgoszcz|53.12|18.01|Europe/Warsaw
Lublin|51.25|22.57|Europe/Warsaw
Białystok|53.13|23.16|Europe/Warsaw
Katowice|50.26|19.02|Europe/Warsaw
Gdynia|54.52|18.53|Europe/Warsaw
Częstochowa|50.81|19.12|Europe/Warsaw
Radom|51.40|21.15|Europe/Warsaw
Toruń|53.01|18.60|Europe/Warsaw
Sosnowiec|50.29|19.10|Europe/Warsaw
Rzeszów|50.04|22.00|Europe/Warsaw
Kielce|50.87|20.63|Europe/Warsaw
Gliwice|50.29|18.67|Europe/Warsaw
Olsztyn|53.78|20.48|Europe/Warsaw
Zabrze|50.32|18.79|Europe/Warsaw
Bielsko-Biała|49.82|19.04|Europe/Warsaw
Bytom|50.35|18.92|Europe/Warsaw
Zielona Góra|51.94|15.51|Europe/Warsaw
Rybnik|50.10|18.55|Europe/Warsaw
Ruda Śląska|50.26|18.86|Europe/Warsaw
Opole|50.67|17.93|Europe/Warsaw
Tychy|50.12|18.99|Europe/Warsaw
Gorzów Wielkopolski|52.73|15.24|Europe/Warsaw
Elbląg|54.16|19.40|Europe/Warsaw
Płock|52.55|19.71|Europe/Warsaw
Dąbrowa Górnicza|50.32|19.19|Europe/Warsaw
Wałbrzych|50.77|16.28|Europe/Warsaw
Włocławek|52.65|19.07|Europe/Warsaw
Tarnów|50.01|20.99|Europe/Warsaw
Chorzów|50.30|18.95|Europe/Warsaw
Koszalin|54.19|16.17|Europe/Warsaw
Kalisz|51.76|18.09|Europe/Warsaw
Legnica|51.21|16.16|Europe/Warsaw
Grudziądz|53.48|18.75|Europe/Warsaw
Jaworzno|50.20|19.27|Europe/Warsaw
Słupsk|54.46|17.03|Europe/Warsaw
Jastrzębie-Zdrój|49.96|18.60|Europe/Warsaw
Nowy Sącz|49.62|20.69|Europe/Warsaw
Jelenia Góra|50.90|15.73|Europe/Warsaw
Siedlce|52.17|22.29|Europe/Warsaw
Mysłowice|50.21|19.17|Europe/Warsaw
Konin|52.22|18.25|Europe/Warsaw
Piła|53.15|16.74|Europe/Warsaw
Piotrków Trybunalski|51.41|19.70|Europe/Warsaw
Inowrocław|52.80|18.26|Europe/Warsaw
Lubin|51.40|16.20|Europe/Warsaw
Ostrów Wielkopolski|51.65|17.81|Europe/Warsaw
Suwałki|54.10|22.93|Europe/Warsaw
Stargard|53.34|15.05|Europe/Warsaw
Gniezno|52.53|17.60|Europe/Warsaw
Głogów|51.66|16.08|Europe/Warsaw
Siemianowice Śląskie|50.33|19.03|Europe/Warsaw
Pabianice|51.66|19.35|Europe/Warsaw
Leszno|51.84|16.57|Europe/Warsaw
Zamość|50.72|23.25|Europe/Warsaw
Łomża|53.18|22.06|Europe/Warsaw
Pruszków|52.17|20.81|Europe/Warsaw
Ełk|53.83|22.36|Europe/Warsaw
Tomaszów Mazowiecki|51.53|20.01|Europe/Warsaw
Chełm|51.14|23.47|Europe/Warsaw
Mielec|50.29|21.42|Europe/Warsaw
Kędzierzyn-Koźle|50.35|18.21|Europe/Warsaw
Przemyśl|49.78|22.77|Europe/Warsaw
Stalowa Wola|50.58|22.05|Europe/Warsaw
Tczew|54.09|18.78|Europe/Warsaw
Biała Podlaska|52.03|23.13|Europe/Warsaw
Bełchatów|51.37|19.36|Europe/Warsaw
Świdnica|50.84|16.49|Europe/Warsaw
Będzin|50.33|19.13|Europe/Warsaw
Zgierz|51.86|19.41|Europe/Warsaw
Piekary Śląskie|50.38|18.94|Europe/Warsaw
Racibórz|50.09|18.22|Europe/Warsaw
Legionowo|52.40|20.93|Europe/Warsaw
Ostrowiec Świętokrzyski|50.93|21.39|Europe/Warsaw
Świętochłowice|50.29|18.92|Europe/Warsaw
Zawiercie|50.49|19.42|Europe/Warsaw
Starachowice|51.05|21.07|Europe/Warsaw
Wejherowo|54.61|18.24|Europe/Warsaw
Puławy|51.42|21.97|Europe/Warsaw
Krosno|49.69|21.77|Europe/Warsaw
Skierniewice|51.95|20.16|Europe/Warsaw
Ostrołęka|53.09|21.58|Europe/Warsaw
Sopot|54.44|18.56|Europe/Warsaw
Zakopane|49.30|19.95|Europe/Warsaw
Nowy Targ|49.48|20.03|Europe/Warsaw
Sanok|49.56|22.21|Europe/Warsaw
Kołobrzeg|54.18|15.58|Europe/Warsaw
Świnoujście|53.91|14.25|Europe/Warsaw
Malbork|54.04|19.03|Europe/Warsaw
Ciechanów|52.88|20.62|Europe/Warsaw
Sieradz|51.60|18.73|Europe/Warsaw
Sandomierz|50.68|21.75|Europe/Warsaw
Augustów|53.84|22.98|Europe/Warsaw
Wilno (Litwa)|54.69|25.28|Europe/Vilnius
Lwów (Ukraina)|49.84|24.03|Europe/Kyiv
Kijów (Ukraina)|50.45|30.52|Europe/Kyiv
Mińsk (Białoruś)|53.90|27.56|Europe/Minsk
Berlin (Niemcy)|52.52|13.40|Europe/Berlin
Hamburg (Niemcy)|53.55|9.99|Europe/Berlin
Monachium (Niemcy)|48.14|11.58|Europe/Berlin
Kolonia (Niemcy)|50.94|6.96|Europe/Berlin
Frankfurt nad Menem (Niemcy)|50.11|8.68|Europe/Berlin
Praga (Czechy)|50.08|14.44|Europe/Prague
Bratysława (Słowacja)|48.15|17.11|Europe/Bratislava
Wiedeń (Austria)|48.21|16.37|Europe/Vienna
Budapeszt (Węgry)|47.50|19.04|Europe/Budapest
Londyn (Wielka Brytania)|51.51|-0.13|Europe/London
Manchester (Wielka Brytania)|53.48|-2.24|Europe/London
Dublin (Irlandia)|53.35|-6.26|Europe/Dublin
Paryż (Francja)|48.86|2.35|Europe/Paris
Bruksela (Belgia)|50.85|4.35|Europe/Brussels
Amsterdam (Holandia)|52.37|4.90|Europe/Amsterdam
Kopenhaga (Dania)|55.68|12.57|Europe/Copenhagen
Sztokholm (Szwecja)|59.33|18.07|Europe/Stockholm
Oslo (Norwegia)|59.91|10.75|Europe/Oslo
Helsinki (Finlandia)|60.17|24.94|Europe/Helsinki
Ryga (Łotwa)|56.95|24.11|Europe/Riga
Tallin (Estonia)|59.44|24.75|Europe/Tallinn
Rzym (Włochy)|41.90|12.50|Europe/Rome
Mediolan (Włochy)|45.46|9.19|Europe/Rome
Madryt (Hiszpania)|40.42|-3.70|Europe/Madrid
Barcelona (Hiszpania)|41.39|2.17|Europe/Madrid
Lizbona (Portugalia)|38.72|-9.14|Europe/Lisbon
Ateny (Grecja)|37.98|23.73|Europe/Athens
Zurych (Szwajcaria)|47.37|8.54|Europe/Zurich
Bukareszt (Rumunia)|44.43|26.10|Europe/Bucharest
Sofia (Bułgaria)|42.70|23.32|Europe/Sofia
Belgrad (Serbia)|44.79|20.45|Europe/Belgrade
Zagrzeb (Chorwacja)|45.81|15.98|Europe/Zagreb
Stambuł (Turcja)|41.01|28.98|Europe/Istanbul
Moskwa (Rosja)|55.76|37.62|Europe/Moscow
Tel Awiw (Izrael)|32.09|34.78|Asia/Jerusalem
Kair (Egipt)|30.04|31.24|Africa/Cairo
Dubaj (ZEA)|25.20|55.27|Asia/Dubai
Delhi (Indie)|28.61|77.21|Asia/Kolkata
Pekin (Chiny)|39.90|116.41|Asia/Shanghai
Szanghaj (Chiny)|31.23|121.47|Asia/Shanghai
Hongkong|22.32|114.17|Asia/Hong_Kong
Tokio (Japonia)|35.68|139.69|Asia/Tokyo
Seul (Korea Płd.)|37.57|126.98|Asia/Seoul
Bangkok (Tajlandia)|13.76|100.50|Asia/Bangkok
Singapur|1.35|103.82|Asia/Singapore
Sydney (Australia)|-33.87|151.21|Australia/Sydney
Nowy Jork (USA)|40.71|-74.01|America/New_York
Chicago (USA)|41.88|-87.63|America/Chicago
Los Angeles (USA)|34.05|-118.24|America/Los_Angeles
Toronto (Kanada)|43.65|-79.38|America/Toronto
Meksyk (Meksyk)|19.43|-99.13|America/Mexico_City
São Paulo (Brazylia)|-23.55|-46.63|America/Sao_Paulo
Buenos Aires (Argentyna)|-34.60|-58.38|America/Argentina/Buenos_Aires`.split('\n').map(l=>{const [n,a,b,z]=l.split('|');return {n,lat:+a,lon:+b,tz:z}});

/* --- czas lokalny w strefie -> UTC (z historią czasu letniego z bazy przeglądarki) --- */
function tzOffsetMin(tz,utcMs){
 const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const p=Object.fromEntries(f.formatToParts(new Date(utcMs)).map(x=>[x.type,x.value]));
 const asUtc=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute,+p.second);
 return Math.round((asUtc-utcMs)/60000);
}
function localToUtc(y,m,d,h,mi,tz){
 const guess=Date.UTC(y,m-1,d,h,mi);
 let off=tzOffsetMin(tz,guess);
 let t=guess-off*60000;
 const off2=tzOffsetMin(tz,t);
 if(off2!==off)t=guess-off2*60000;
 return {utc:new Date(t),off:tzOffsetMin(tz,t)};
}

/* --- obiekty --- */
const PL=[
 {k:'sun',n:'Słońce',g:'☉',b:'Sun'},{k:'moon',n:'Księżyc',g:'☽',b:'Moon'},{k:'mercury',n:'Merkury',g:'☿',b:'Mercury'},
 {k:'venus',n:'Wenus',g:'♀',b:'Venus'},{k:'mars',n:'Mars',g:'♂',b:'Mars'},{k:'jupiter',n:'Jowisz',g:'♃',b:'Jupiter'},
 {k:'saturn',n:'Saturn',g:'♄',b:'Saturn'},{k:'uranus',n:'Uran',g:'♅',b:'Uranus'},{k:'neptune',n:'Neptun',g:'♆',b:'Neptune'},
 {k:'pluto',n:'Pluton',g:'♇',b:'Pluto'},{k:'node',n:'Węzeł Północny',g:'☊',b:null}
];
function obliq(jdTT){const T=(jdTT-2451545)/36525;return 23.43929111-(46.815*T+0.00059*T*T-0.001813*T*T*T)/3600}
function lonOf(b,time){
 if(b==='Sun')return Astronomy.SunPosition(time).elon;
 if(b==='Moon')return Astronomy.EclipticGeoMoon(time).lon;
 return Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body[b],time,true)).elon;
}
function meanNode(jdTT){const T=(jdTT-2451545)/36525;return norm(125.0445479-1934.1362891*T+0.0020754*T*T+T*T*T/467441)}
/* pozycje wszystkich obiektów + prędkość (retrogradacja) */
function positions(date){
 const t=Astronomy.MakeTime(date),t1=Astronomy.MakeTime(new Date(date.getTime()+864e5)),t0=Astronomy.MakeTime(new Date(date.getTime()-864e5));
 const jdTT=t.tt+2451545;
 return PL.map(p=>{
  let lon,sp;
  if(p.b){lon=norm(lonOf(p.b,t));let a=norm(lonOf(p.b,t1)),c=norm(lonOf(p.b,t0));let d=a-c;if(d>180)d-=360;if(d<-180)d+=360;sp=d/2}
  else{lon=meanNode(jdTT);sp=-0.053}
  return {...p,lon,sp,rx:sp<0&&p.k!=='node'};
 });
}
/* --- osie i domy (Placidus, a gdzie nie działa: Porphyry) --- */
function houses(date,lat,lon){
 const t=Astronomy.MakeTime(date),eps=obliq(t.tt+2451545);
 const ramc=norm(Astronomy.SiderealTime(t)*15+lon);
 const mc=norm(atan2d(sind(ramc),cosd(ramc)*cosd(eps)));
 const asc=norm(atan2d(cosd(ramc),-(sind(ramc)*cosd(eps)+tand(lat)*sind(eps))));
 const lonFromRA=ra=>norm(atan2d(sind(ra),cosd(ra)*cosd(eps)));
 const plac=(f,upper)=>{
  let ra=upper?ramc+f*90:ramc+180-f*90,l=lonFromRA(ra);
  for(let i=0;i<60;i++){
   const dec=asind(sind(eps)*sind(l)),x=tand(lat)*tand(dec);
   if(Math.abs(x)>=1)return null;
   const ad=asind(x);
   ra=upper?ramc+f*(90+ad):ramc+180-f*(90-ad);
   const nl=lonFromRA(ra);if(adiff(nl,l)<1e-7){l=nl;break}l=nl;
  }
  return l;
 };
 let c=[asc,null,null,norm(mc+180),null,null,norm(asc+180),null,null,mc,null,null];
 const c11=plac(1/3,true),c12=plac(2/3,true),c2=plac(2/3,false),c3=plac(1/3,false);
 let sys='Placidus';
 if([c11,c12,c2,c3].some(v=>v===null)||Math.abs(lat)>66){
  sys='Porphyry';const q=norm(asc-mc),q2=180-q;
  c[10]=norm(mc+q/3);c[11]=norm(mc+2*q/3);c[1]=norm(asc+q2/3);c[2]=norm(asc+2*q2/3);
 }else{c[10]=c11;c[11]=c12;c[1]=c2;c[2]=c3}
 c[4]=norm(c[10]+180);c[5]=norm(c[11]+180);c[7]=norm(c[1]+180);c[8]=norm(c[2]+180);
 return {asc,mc,cusps:c,sys,ramc,eps};
}
function houseOf(l,cusps){for(let i=0;i<12;i++){const a=cusps[i],b=cusps[(i+1)%12],w=norm(b-a);if(norm(l-a)<w)return i+1}return 1}
/* --- aspekty --- */
const ASP=[{k:'con',n:'koniunkcja',a:0,o:8,g:'☌'},{k:'sex',n:'sekstyl',a:60,o:4,g:'⚹'},{k:'squ',n:'kwadratura',a:90,o:7,g:'□'},{k:'tri',n:'trygon',a:120,o:7,g:'△'},{k:'opp',n:'opozycja',a:180,o:8,g:'☍'}];
function aspectsBetween(A,B,same,orbMul=1){
 const out=[];
 A.forEach((p,i)=>B.forEach((q,j)=>{
  if(same&&j<=i)return;if(p.k===q.k&&same)return;
  if((p.k==='node'||q.k==='node')&&false)return;
  const d=adiff(p.lon,q.lon);
  for(const a of ASP){let orb=a.o*orbMul;if(p.k==='sun'||p.k==='moon'||q.k==='sun'||q.k==='moon')orb+=1;if(['node','asc','mc'].includes(p.k)||['node','asc','mc'].includes(q.k))orb=Math.min(orb,4*orbMul);
   const e=Math.abs(d-a.a);if(e<=orb){out.push({p,q,a,orb:e});break}}
 }));
 return out.sort((x,y)=>x.orb-y.orb);
}
const SIGNS=['Baran','Byk','Bliźnięta','Rak','Lew','Panna','Waga','Skorpion','Strzelec','Koziorożec','Wodnik','Ryby'];
const SIGNG=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const signOf=l=>Math.floor(norm(l)/30);
const fmtDeg=l=>{const s=norm(l)%30,d=Math.floor(s),m=Math.floor((s-d)*60);return d+'°'+String(m).padStart(2,'0')+'′'};

/* --- pełny horoskop --- */
function chart(p){ // p: {y,m,d,h,mi,lat,lon,tz,noTime}
 const {utc,off}=localToUtc(p.y,p.m,p.d,p.noTime?12:p.h,p.noTime?0:p.mi,p.tz);
 const pos=positions(utc);
 let hs=null;
 if(!p.noTime){hs=houses(utc,p.lat,p.lon);pos.forEach(x=>x.house=houseOf(x.lon,hs.cusps))}
 const pts=hs?[...pos,{k:'asc',n:'Ascendent',g:'AC',lon:hs.asc},{k:'mc',n:'Medium Coeli',g:'MC',lon:hs.mc}]:pos;
 const asp=aspectsBetween(pts,pts,true);
 return {p,utc,off,pos,hs,asp};
}
/* --- faza Księżyca --- */
function moonPhase(date){const a=Astronomy.MoonPhase(date);return a}
/* --- równanie czasu (min), do czasu słonecznego prawdziwego --- */
function eqTime(date){const t=Astronomy.MakeTime(date);const T=t.tt/36525;const L0=norm(280.46646+36000.76983*T);const ra=(()=>{const s=Astronomy.SunPosition(t);const e=obliq(t.tt+2451545);return norm(atan2d(cosd(e)*sind(s.elon),cosd(s.elon)))})();let E=L0-0.0057183-ra;if(E>180)E-=360;if(E<-180)E+=360;return E*4}

/* ===== Astrologia: teksty, koło horoskopu, horoskop urodzeniowy, dzienny, zgodność ===== */
const SG=[
 {el:'ogień',mo:'kardynalny',rul:'mars',st:'odważnie, szybko i bezpośrednio',
  sun:'Masz w sobie ducha pioniera: działasz, zanim inni skończą się zastanawiać. Potrzebujesz wyzwań, samodzielności i poczucia, że coś zaczynasz. Uważaj na niecierpliwość i wybuchy, które szybko gasną.',
  moon:'Emocje wybuchają szybko i równie szybko mijają. Czujesz się bezpiecznie, gdy możesz działać i decydować sam. Złość jest dla ciebie sygnałem, że coś trzeba zmienić od razu.',
  asc:'Świat widzi w tobie energiczną, bezpośrednią osobę, która wchodzi do pokoju jak pierwsza na linii startu. Robisz mocne pierwsze wrażenie.'},
 {el:'ziemia',mo:'stały',rul:'venus',st:'spokojnie, zmysłowo i wytrwale',
  sun:'Budujesz powoli, ale trwale. Cenisz bezpieczeństwo, piękne rzeczy, dobre jedzenie i ludzi, na których można polegać. Twoja siła to wytrwałość; słabość to upór, gdy zmiana jest konieczna.',
  moon:'Spokój wewnętrzny daje ci stabilność, ciało i przyjemności zmysłów. Potrzebujesz rutyny, domu i pewności jutra. Gdy ktoś cię zrani, długo pamiętasz.',
  asc:'Sprawiasz wrażenie osoby spokojnej, życzliwej i godnej zaufania. Ludzie czują przy tobie, że nic nie dzieje się w pośpiechu.'},
 {el:'powietrze',mo:'zmienny',rul:'mercury',st:'lekko, ciekawie i wielostronnie',
  sun:'Ciekawość świata to twoje paliwo: rozmowy, książki, ludzie, pomysły. Szybko się uczysz i łatwo łączysz fakty. Uważaj, by nie rozproszyć się na zbyt wiele spraw naraz.',
  moon:'Uczucia musisz nazwać, żeby je zrozumieć. Rozmowa koi cię lepiej niż cisza. Nuda męczy cię bardziej niż kłopoty.',
  asc:'Odbierają cię jako bystrą, rozmowną i młodzieńczą osobę. Łatwo nawiązujesz kontakt i szybko łapiesz klimat rozmowy.'},
 {el:'woda',mo:'kardynalny',rul:'moon',st:'opiekuńczo, czule i z wyczuciem',
  sun:'Dom, rodzina i bliskość są centrum twojego świata. Wyczuwasz nastroje innych, zanim padnie słowo. Pod twardą skorupą kryje się wielka wrażliwość i pamięć serca.',
  moon:'Księżyc jest tu u siebie: uczucia są głębokie, pamięć emocjonalna ogromna. Potrzebujesz bezpiecznego gniazda i ludzi, którymi możesz się opiekować.',
  asc:'Wydajesz się ciepły, łagodny i trochę ostrożny wobec obcych. Najpierw wyczuwasz atmosferę, dopiero potem się otwierasz.'},
 {el:'ogień',mo:'stały',rul:'sun',st:'z rozmachem, hojnie i z sercem na dłoni',
  sun:'Masz naturalną potrzebę tworzenia i bycia zauważonym. Jesteś hojny, lojalny i ciepły jak słońce, ale źle znosisz brak uznania. Twoje zadanie to świecić, nie przyćmiewając innych.',
  moon:'Emocjonalnie potrzebujesz podziwu, ciepła i miejsca na scenie choćby we własnym domu. Kochasz wielkodusznie i dumnie.',
  asc:'Masz w sobie coś królewskiego: postawę, styl, obecność. Ludzie zauważają cię, nawet gdy nic nie mówisz.'},
 {el:'ziemia',mo:'zmienny',rul:'mercury',st:'starannie, praktycznie i z dbałością o szczegół',
  sun:'Lubisz, gdy rzeczy działają jak należy, i potrafisz je naprawić. Analizujesz, porządkujesz, służysz pomocą. Uważaj na perfekcjonizm i krytycyzm wobec siebie.',
  moon:'Spokój daje ci porządek i poczucie, że jesteś przydatny. Zmartwienia przerabiasz przez działanie: listy, sprzątanie, plany.',
  asc:'Odbierają cię jako osobę skromną, rzeczową i schludną. Robisz wrażenie kogoś, kto wie, co robi.'},
 {el:'powietrze',mo:'kardynalny',rul:'venus',st:'z wdziękiem, dyplomatycznie i w parze z kimś',
  sun:'Szukasz równowagi, piękna i harmonii w relacjach. Masz zmysł estetyczny i talent dyplomatyczny. Trudno ci podejmować decyzje, gdy każda opcja ma swoje racje.',
  moon:'Konflikty wytrącają cię z równowagi; potrzebujesz spokoju, piękna i partnera, z którym możesz dzielić codzienność.',
  asc:'Masz urok i takt. Ludzie lubią twoje towarzystwo, bo przy tobie rozmowa płynie gładko.'},
 {el:'woda',mo:'stały',rul:'pluto',st:'intensywnie, głęboko i na całość',
  sun:'Nie uznajesz półśrodków: kochasz, pracujesz i walczysz na całość. Masz przenikliwy umysł i dar przemiany. Zaufanie zdobywa się u ciebie powoli, a traci raz na zawsze.',
  moon:'Uczucia są głębokie jak studnia i mało kto widzi dno. Potrzebujesz lojalności i prawdy; zdrada boli cię latami.',
  asc:'Robisz wrażenie osoby tajemniczej, skupionej i silnej. Twoje spojrzenie bywa intensywniejsze niż słowa.'},
 {el:'ogień',mo:'zmienny',rul:'jupiter',st:'z entuzjazmem, swobodnie i z myślą o sensie',
  sun:'Szukasz sensu, przygody i szerokich horyzontów: podróży, nauki, filozofii. Optymizm i szczerość to twoje dary; brak taktu i nadmiar obietnic to pułapki.',
  moon:'Potrzebujesz wolności i przestrzeni. Ciasnota, rutyna i drobiazgowość cię duszą, a nowa przygoda leczy smutki.',
  asc:'Wydajesz się pogodny, otwarty i gotowy do drogi. Ludzie czują przy tobie, że świat jest większy, niż myśleli.'},
 {el:'ziemia',mo:'kardynalny',rul:'saturn',st:'ambitnie, odpowiedzialnie i na dłuższą metę',
  sun:'Wspinasz się wytrwale na swój szczyt. Masz zmysł strategii, dyscyplinę i poczucie odpowiedzialności. Z wiekiem stajesz się coraz swobodniejszy.',
  moon:'Uczucia trzymasz w ryzach; bezpieczeństwo daje ci kontrola i dobrze wykonana praca. Pozwól sobie czasem na słabość.',
  asc:'Odbierają cię jako osobę poważną, kompetentną i godną zaufania, starszą duchem niż metryką.'},
 {el:'powietrze',mo:'stały',rul:'uranus',st:'oryginalnie, niezależnie i z myślą o innych',
  sun:'Myślisz niezależnie i wyprzedzasz swoje czasy. Ważna jest dla ciebie wolność, przyjaźń i idee, które mogą zmienić świat. Bywa, że łatwiej ci kochać ludzkość niż jednego człowieka.',
  moon:'Potrzebujesz przestrzeni i przyjaźni w uczuciach. Za dużo emocjonalnego nacisku sprawia, że się dystansujesz.',
  asc:'Wydajesz się oryginalny, przyjazny i trochę nieprzewidywalny. Masz własny styl, którego nie da się podrobić.'},
 {el:'woda',mo:'zmienny',rul:'neptune',st:'wrażliwie, intuicyjnie i z wyobraźnią',
  sun:'Masz ogromną wyobraźnię, empatię i intuicję. Czujesz więcej niż inni, co jest darem w sztuce i w pomaganiu, ale wymaga granic. Uważaj na ucieczki od rzeczywistości.',
  moon:'Chłoniesz nastroje otoczenia jak gąbka. Potrzebujesz ciszy, muzyki, wody i czasu tylko dla siebie, by odzyskać siebie.',
  asc:'Odbierają cię jako osobę łagodną, marzycielską i współczującą. Masz w sobie coś ulotnego.'}
];
const PD={sun:'tożsamość, wola i siła życiowa',moon:'emocje, potrzeby i poczucie bezpieczeństwa',mercury:'myślenie, mowa i uczenie się',venus:'miłość, przyjemność, gust i wartości',mars:'energia, pożądanie i sposób walki',jupiter:'szczęście, rozwój, wiara i szczodrość',saturn:'obowiązki, granice, lęki i dojrzałość',uranus:'potrzeba wolności i nagłe zmiany',neptune:'wyobraźnia, duchowość i tęsknota',pluto:'władza, głęboka przemiana i odrodzenie',node:'kierunek rozwoju i życiowa lekcja',asc:'sposób bycia i pierwsze wrażenie',mc:'kariera, cel i publiczny wizerunek'};
const HD=['osobowość, ciało i początek wszystkiego','pieniądze, posiadanie i poczucie własnej wartości','codzienna komunikacja, rodzeństwo, nauka i bliskie podróże','dom, rodzina, korzenie i prywatność','miłość, flirt, twórczość, dzieci i radość życia','praca na co dzień, obowiązki, zdrowie i nawyki','związki, małżeństwo, partnerstwa i otwarci przeciwnicy','wspólne pieniądze, intymność, kryzysy i przemiany','filozofia, dalekie podróże, studia i światopogląd','kariera, pozycja społeczna i cel życiowy','przyjaciele, grupy, marzenia i plany na przyszłość','podświadomość, samotność, duchowość i sprawy ukryte'];
const ASPT={con:'łączy w jedną siłę',sex:'daje okazje i łatwą współpracę między sferami',squ:'tworzy napięcie, które zmusza do działania i rozwoju',tri:'płynie harmonijnie; to naturalny talent',opp:'stawia naprzeciw siebie, ucząc równowagi i kompromisu'};
const OUTER=['uranus','neptune','pluto'];
const ELEM={ogień:'Ogień: entuzjazm, odwaga, działanie',ziemia:'Ziemia: praktyczność, cierpliwość, zmysły',powietrze:'Powietrze: myśl, kontakt, idee',woda:'Woda: uczucia, intuicja, empatia'};
const MOD={kardynalny:'Kardynalny: inicjujesz i zaczynasz',stały:'Stały: wytrwale utrzymujesz i budujesz',zmienny:'Zmienny: dostosowujesz się i łączysz'};
const RULN={mars:'Mars',venus:'Wenus',mercury:'Merkury',moon:'Księżyc',sun:'Słońce',pluto:'Pluton',jupiter:'Jowisz',saturn:'Saturn',uranus:'Uran',neptune:'Neptun'};
const loc=['w 1. domu','w 2. domu','w 3. domu','w 4. domu','w 5. domu','w 6. domu','w 7. domu','w 8. domu','w 9. domu','w 10. domu','w 11. domu','w 12. domu'];
const SIGNLOC=['w Baranie','w Byku','w Bliźniętach','w Raku','w Lwie','w Pannie','w Wadze','w Skorpionie','w Strzelcu','w Koziorożcu','w Wodniku','w Rybach'];
const VS='︎';

/* ----- koło horoskopu (SVG) ----- */
function wheelSVG(c,c2){
 const S=520,cx=S/2,cy=S/2,R=250,r1=212,r2=178,r3=c2?118:140;
 const asc=c.hs?c.hs.asc:0;
 const ang=l=>(180+(l-asc))*Math.PI/180;
 const pt=(l,r)=>[cx+r*Math.cos(ang(l)),cy-r*Math.sin(ang(l))];
 let s=`<svg viewBox="0 0 ${S} ${S}" class="wheel" role="img" aria-label="Koło horoskopu"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#2a0b15" stroke="#a8843f"/><circle cx="${cx}" cy="${cy}" r="${r1}" fill="#3a1220" stroke="#a8843f"/><circle cx="${cx}" cy="${cy}" r="${r2}" fill="#2a0b15" stroke="#5c2434"/><circle cx="${cx}" cy="${cy}" r="${r3}" fill="#200810" stroke="#5c2434"/>`;
 const ec={ogień:'#ff8a65',ziemia:'#c9b36b',powietrze:'#9fd3e8',woda:'#8fa8ff'};
 for(let i=0;i<12;i++){const [x1,y1]=pt(i*30,r1),[x2,y2]=pt(i*30,R);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a8843f" stroke-width="1"/>`;const [tx,ty]=pt(i*30+15,(R+r1)/2);s+=`<text x="${tx}" y="${ty+8}" text-anchor="middle" font-size="22" fill="${ec[SG[i].el]}">${SIGNG[i]}${VS}</text>`;
  for(let d=5;d<30;d+=5){const [a,b]=pt(i*30+d,r1),[e,f]=pt(i*30+d,r1-(d%10?4:7));s+=`<line x1="${a}" y1="${b}" x2="${e}" y2="${f}" stroke="#a8843f" stroke-width=".6"/>`}}
 if(c.hs){c.hs.cusps.forEach((cu,i)=>{const ax=i%3==0;const [x1,y1]=pt(cu,r3),[x2,y2]=pt(cu,r1);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ax?'#e2bf6e':'#7a3a4c'}" stroke-width="${ax?2:1}"/>`;const nx=c.hs.cusps[(i+1)%12];const mid=cu+norm(nx-cu)/2;const [tx,ty]=pt(mid,r3+12);s+=`<text x="${tx}" y="${ty+4}" text-anchor="middle" font-size="11" fill="#cdb69a">${i+1}</text>`});
  [['AC',c.hs.asc],['MC',c.hs.mc]].forEach(([t,l])=>{const [x,y]=pt(l,R+0);s+=`<text x="${x}" y="${y}" dy="${t=='MC'?-6:4}" dx="${t=='AC'?-14:0}" text-anchor="middle" font-size="13" font-weight="700" fill="#ff7a5c">${t}</text>`})}
 const place=(pos,rIn,col)=>{const ps=pos.filter(p=>p.k!=='node'||true).map(p=>({...p})).sort((a,b)=>a.lon-b.lon);const sp=[];ps.forEach(p=>{let l=p.lon;sp.forEach(q=>{if(adiff(q.dl,l)<7)l=q.dl+7});p.dl=l;sp.push(p)});
  ps.forEach(p=>{const [x,y]=pt(p.dl,rIn),[ax,ay]=pt(p.lon,r2),[bx,by]=pt(p.lon,r2+6);s+=`<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="1.5"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" fill="${col}">${p.g}${VS}</text>${p.rx?`<text x="${x+11}" y="${y+12}" font-size="9" fill="${col}">R</text>`:''}`})};
 if(!c2){const asp=c.asp.filter(a=>a.a.k!=='con'&&!['asc','mc'].includes(a.p.k)&&!['asc','mc'].includes(a.q.k));asp.forEach(a=>{const [x1,y1]=pt(a.p.lon,r3),[x2,y2]=pt(a.q.lon,r3);const col={tri:'#7fb4ff',sex:'#7fd6c0',squ:'#ff7a5c',opp:'#ff7a5c'}[a.a.k];s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1" opacity=".75"/>`})}
 place(c.pos,(r1+r2)/2,'#f2e4c4');
 if(c2){place(c2.pos,(r2+r3)/2,'#ff9d85')}
 return s+'</svg>';
}

/* ----- interpretacja horoskopu ----- */
const plName=k=>(PL.find(x=>x.k===k)||{n:k=='asc'?'Ascendent':'Medium Coeli'}).n;
function balance(c){
 const e={ogień:0,ziemia:0,powietrze:0,woda:0},m={kardynalny:0,stały:0,zmienny:0};
 c.pos.forEach(p=>{if(p.k=='node')return;const w=['sun','moon'].includes(p.k)?2:OUTER.includes(p.k)?.5:1;const g=SG[signOf(p.lon)];e[g.el]+=w;m[g.mo]+=w});
 if(c.hs){const g=SG[signOf(c.hs.asc)];e[g.el]+=2;m[g.mo]+=2}
 return {e,m};
}
function bars(obj,labels){const mx=Math.max(...Object.values(obj));return `<div class="bars">${Object.entries(obj).map(([k,v])=>`<div class="bar"><span>${k[0].toUpperCase()+k.slice(1)}</span><i style="width:${(v/mx*100).toFixed(0)}%"></i><span>${v%1?v.toFixed(1):v}</span></div>`).join('')}</div><p class="small mut">${Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0,1).map(([k])=>labels[k]).join('')}.</p>`}
function natalHTML(c,full){
 const P=k=>c.pos.find(p=>p.k===k);
 const sun=P('sun'),moon=P('moon'),ss=signOf(sun.lon),ms=signOf(moon.lon);
 let h=`<div class="big3">`+[[`Słońce ${SIGNLOC[ss]}`,SG[ss].sun,sun],[`Księżyc ${SIGNLOC[ms]}`,SG[ms].moon,moon]].concat(c.hs?[[`Ascendent ${SIGNLOC[signOf(c.hs.asc)]}`,SG[signOf(c.hs.asc)].asc,null]]:[]).map(([t,x,p])=>`<div class="b3"><h3>${t}</h3>${p?`<div class="small mut">${fmtDeg(p.lon)}${p.house?' · '+loc[p.house-1]:''}</div>`:`<div class="small mut">${fmtDeg(c.hs.asc)}</div>`}<p>${x}</p></div>`).join('')+`</div>`;
 if(c.p.noTime)h+=`<p class="small mut">Bez godziny urodzenia nie da się wyznaczyć Ascendentu ani domów, a Księżyc może przesunąć się nawet o 6° (zdarza się, że do sąsiedniego znaku). Pozycje liczone są dla południa.</p>`;
 if(!full)return h;
 const {e,m}=balance(c);
 h+=`<div class="twocol" style="margin-top:22px"><div><h3>Żywioły</h3>${bars(e,ELEM)}</div><div><h3>Jakości</h3>${bars(m,MOD)}</div></div>`;
 const notes=[];
 if(c.hs){const rs=signOf(c.hs.asc),ru=SG[rs].rul,rp=P(ru);notes.push(`<b>Władca horoskopu:</b> ${RULN[ru]} (władca znaku Ascendentu) stoi ${SIGNLOC[signOf(rp.lon)]}${rp.house?' '+loc[rp.house-1]:''}. To planeta, która „prowadzi” cały horoskop: ${PD[ru]}${rp.house?' działa najmocniej w sferze: '+HD[rp.house-1]:''}.`);
  const mcS=signOf(c.hs.mc);notes.push(`<b>Medium Coeli ${SIGNLOC[mcS]}:</b> w karierze i drodze życiowej działasz ${SG[mcS].st}.`)}
 const bySign={};c.pos.filter(p=>!['node'].includes(p.k)).forEach(p=>{const s=signOf(p.lon);(bySign[s]=bySign[s]||[]).push(p.n)});
 Object.entries(bySign).forEach(([s,a])=>{if(a.length>=3)notes.push(`<b>Stellium ${SIGNLOC[s]}</b> (${a.join(', ')}): skupienie energii, które sprawia, że cechy tego znaku są w tobie wyjątkowo silne.`)});
 if(c.hs){const byH={};c.pos.filter(p=>p.k!=='node').forEach(p=>{(byH[p.house]=byH[p.house]||[]).push(p.n)});Object.entries(byH).forEach(([hh,a])=>{if(a.length>=3)notes.push(`<b>Stellium ${loc[hh-1]}</b> (${a.join(', ')}): wiele sił życiowych skupia się w sferze: ${HD[hh-1]}.`)})}
 const rx=c.pos.filter(p=>p.rx&&!['sun','moon'].includes(p.k));if(rx.length)notes.push(`<b>Planety retrogradacyjne:</b> ${rx.map(p=>p.n).join(', ')}. Ich energia działa bardziej do wewnątrz: dojrzewa przez refleksję i powroty do spraw.`);
 const node=P('node');notes.push(`<b>Węzeł Północny ${SIGNLOC[signOf(node.lon)]}${node.house?' '+loc[node.house-1]:''}:</b> twoja życiowa lekcja to uczyć się działać ${SG[signOf(node.lon)].st}${node.house?', zwłaszcza w sferze: '+HD[node.house-1]:''}.`);
 h+=`<div class="synth" style="margin-top:20px"><h3>Najważniejsze cechy horoskopu</h3>${notes.map(n=>`<p>${n}</p>`).join('')}</div>`;
 h+=`<h3 style="margin-top:24px">Planety</h3>`+c.pos.filter(p=>!['sun','moon','node'].includes(p.k)).map(p=>{const s=signOf(p.lon);const gen=OUTER.includes(p.k);return `<article class="pi"><div class="pg">${p.g}${VS}</div><div><h4>${p.n} ${SIGNLOC[s]}${p.rx?' <span class="rvtag">retrogradacyjny</span>':''}</h4><div class="small mut">${fmtDeg(p.lon)}${p.house?' · '+loc[p.house-1]:''}</div><p>${p.n} to ${PD[p.k]}. ${gen?`To planeta pokoleniowa: ${SIGNLOC[s]} stoi u wszystkich urodzonych w tych latach, więc osobiście liczy się przede wszystkim dom, w którym się znajduje.`:`U ciebie wyraża się ${SG[s].st}.`}${p.house?` Najmocniej działa w sferze: ${HD[p.house-1]}.`:''}</p></div></article>`}).join('');
 if(c.hs){h+=`<h3 style="margin-top:24px">Domy</h3><div class="hgrid">${c.hs.cusps.map((cu,i)=>{const inH=c.pos.filter(p=>p.house===i+1&&p.k!=='node').map(p=>p.n);return `<div class="hc2"><b>${i+1}. ${SIGNG[signOf(cu)]}${VS} ${SIGNS[signOf(cu)]} ${fmtDeg(cu)}</b><span class="small mut">${HD[i]}</span><span class="small">${inH.length?'Planety: '+inH.join(', '):'Brak planet: o tej sferze mówi władca znaku na wierzchołku ('+RULN[SG[signOf(cu)].rul]+').'}</span></div>`}).join('')}</div><p class="small mut">System domów: ${c.hs.sys}.</p>`}
 const imp=c.asp.filter(a=>!(OUTER.includes(a.p.k)&&OUTER.includes(a.q.k))&&a.p.k!=='node'&&a.q.k!=='node').slice(0,14);
 h+=`<h3 style="margin-top:24px">Najsilniejsze aspekty</h3>`+imp.map(a=>`<article class="pi"><div class="pg">${a.a.g}${VS}</div><div><h4>${plName(a.p.k)} ${a.a.n} ${plName(a.q.k)}</h4><div class="small mut">orb ${a.orb.toFixed(1)}°</div><p>Aspekt ${ASPT[a.a.k]}: ${PD[a.p.k]} oraz ${PD[a.q.k]}.</p></div></article>`).join('');
 return h;
}

/* ----- horoskop na dziś (tranzyty) ----- */
const TR={sun:'uwaga i siła życiowa skierowane są na',moon:'nastrój dnia porusza',mercury:'rozmowy, myśli i decyzje dotyczą',venus:'przyjemność, czułość i pieniądze dotykają',mars:'energia, pośpiech i ambicja uderzają w',jupiter:'szczęście i nowe możliwości otwierają',saturn:'próba, obowiązek i konieczność dojrzałości sprawdzają',uranus:'nagła zmiana i potrzeba wolności budzą',neptune:'inspiracja, ale i mgła spowijają',pluto:'głęboka przemiana dotyka'};
const TQ={con:'mocno',sex:'pomyślnie',tri:'harmonijnie',squ:'z napięciem',opp:'w kontrze'};
const TORB={moon:3,sun:2,mercury:2,venus:2,mars:2,jupiter:2,saturn:2,uranus:1.5,neptune:1.5,pluto:1.5};
const TW={moon:1,sun:2,mercury:2,venus:2,mars:3,jupiter:4,saturn:5,uranus:5,neptune:5,pluto:5};
function transits(c,date){
 const now=positions(date);
 const targets=c.pos.filter(p=>['sun','moon','mercury','venus','mars','jupiter','saturn'].includes(p.k)).concat(c.hs?[{k:'asc',n:'Ascendent',lon:c.hs.asc},{k:'mc',n:'Medium Coeli',lon:c.hs.mc}]:[]);
 const out=[];
 now.forEach(t=>{if(t.k=='node')return;targets.forEach(n=>{const d=adiff(t.lon,n.lon);ASP.forEach(a=>{const e=Math.abs(d-a.a);if(e<=TORB[t.k])out.push({t,n,a,e,w:TW[t.k]*(1+(TORB[t.k]-e)/TORB[t.k])+(['sun','moon','asc'].includes(n.k)?1:0)})})})});
 return {now,list:out.sort((x,y)=>y.w-x.w)};
}
function dailyHTML(c,date){
 const {now,list}=transits(c,date);
 const ph=Astronomy.MoonPhase(date),mo=now.find(p=>p.k=='moon');
 const phase=ph<22.5?'nów':ph<67.5?'przybywający sierp':ph<112.5?'pierwsza kwadra':ph<157.5?'przybywający garb':ph<202.5?'pełnia':ph<247.5?'ubywający garb':ph<292.5?'ostatnia kwadra':ph<337.5?'ubywający sierp':'nów';
 const ms=signOf(mo.lon);
 let h=`<div class="synth"><h3>Niebo dziś</h3><p>Księżyc jest ${SIGNLOC[ms]} (${phase}). Dzień sprzyja działaniu ${SG[ms].st}.${c.hs?` Księżyc przechodzi przez twój ${houseOf(mo.lon,c.hs.cusps)}. dom: w centrum uwagi są ${HD[houseOf(mo.lon,c.hs.cusps)-1]}.`:''}</p>`;
 const good=list.filter(x=>['sex','tri'].includes(x.a.k)||(x.a.k=='con'&&['jupiter','venus','sun'].includes(x.t.k))).length,bad=list.filter(x=>['squ','opp'].includes(x.a.k)||(x.a.k=='con'&&['saturn','mars','pluto'].includes(x.t.k))).length;
 h+=`<p>${list.length?good>bad?'Przeważają wpływy sprzyjające: dobry dzień, by działać i prosić o to, czego chcesz.':bad>good?'Przeważają wpływy napięte: rób swoje spokojnie, nie podejmuj decyzji w emocjach.':'Wpływy są zrównoważone: dzień jest taki, jakim go zrobisz.':'Dziś planety nie tworzą ścisłych aspektów do twojego horoskopu: spokojny dzień bez wielkich zwrotów.'}</p></div>`;
 h+=list.slice(0,6).map(x=>`<article class="pi"><div class="pg">${x.t.g}${VS}</div><div><h4>${x.t.n} ${x.a.n} z twoim ${x.n.k=='asc'?'Ascendentem':x.n.k=='mc'?'Medium Coeli':x.n.n=='Księżyc'?'Księżycem':x.n.n=='Słońce'?'Słońcem':x.n.n=='Merkury'?'Merkurym':x.n.n=='Wenus'?'Wenus':x.n.n=='Mars'?'Marsem':x.n.n=='Jowisz'?'Jowiszem':'Saturnem'}</h4><div class="small mut">orb ${x.e.toFixed(1)}°${['uranus','neptune','pluto','saturn','jupiter'].includes(x.t.k)?' · wpływ długotrwały (tygodnie)':x.t.k=='moon'?' · wpływ na kilka godzin':''}</div><p>${TR[x.t.k][0].toUpperCase()+TR[x.t.k].slice(1)} ${TQ[x.a.k]} twoją sferę: ${PD[x.n.k]}.</p></div></article>`).join('');
 return h;
}

/* ----- zgodność (synastria) ----- */
const PERS=['sun','moon','mercury','venus','mars'];
function synHTML(a,b,na,nb){
 const A=a.pos.filter(p=>PERS.includes(p.k)).concat(a.hs?[{k:'asc',n:'Ascendent',g:'AC',lon:a.hs.asc}]:[]);
 const B=b.pos.filter(p=>PERS.concat(['jupiter','saturn']).includes(p.k)).concat(b.hs?[{k:'asc',n:'Ascendent',g:'AC',lon:b.hs.asc}]:[]);
 const A2=a.pos.filter(p=>['jupiter','saturn'].includes(p.k));
 const B2=b.pos.filter(p=>PERS.includes(p.k));
 const asp=aspectsBetween(A,B,false,.75).concat(aspectsBetween(A2,B2,false,.75));
 let harm=0,chem=0,ten=0;
 const pair=(x,y,k)=>(x.k==k[0]&&y.k==k[1])||(x.k==k[1]&&y.k==k[0]);
 asp.forEach(x=>{const w=1-x.orb/8;
  if(pair(x.p,x.q,['venus','mars'])||pair(x.p,x.q,['mars','mars'])||(pair(x.p,x.q,['sun','venus'])&&x.a.k=='con'))chem+=2*w;
  if(['tri','sex'].includes(x.a.k))harm+=w*(pair(x.p,x.q,['sun','moon'])||pair(x.p,x.q,['moon','moon'])?2:1);
  else if(x.a.k=='con'){if([x.p.k,x.q.k].includes('saturn'))ten+=w;else harm+=w*(pair(x.p,x.q,['sun','moon'])?2:1)}
  else{ten+=w*([x.p.k,x.q.k].includes('saturn')?1.5:1);if(pair(x.p,x.q,['venus','mars']))chem+=w}
 });
 const sc=v=>Math.max(5,Math.min(98,Math.round(35+v*9)));
 const H=sc(harm),C=sc(chem),T=sc(ten);
 const el=(x)=>SG[signOf(x)].el,sa=el(a.pos[0].lon),sb=el(b.pos[0].lon),ma=el(a.pos[1].lon),mb=el(b.pos[1].lon);
 const comp=(x,y)=>x==y?'ten sam żywioł: rozumiecie się bez słów':((x=='ogień'&&y=='powietrze')||(y=='ogień'&&x=='powietrze')||(x=='ziemia'&&y=='woda')||(y=='ziemia'&&x=='woda'))?'żywioły, które się wspierają':'żywioły, które się różnią, więc musicie się uczyć siebie nawzajem';
 let h=`<div class="synth"><h3>${esc2(na)} i ${esc2(nb)}</h3><div class="bars">${[['Harmonia',H],['Przyciąganie',C],['Wyzwania',T]].map(([k,v])=>`<div class="bar"><span>${k}</span><i style="width:${v}%"></i><span>${v}%</span></div>`).join('')}</div>
 <p style="margin-top:12px">Słońca: ${comp(sa,sb)}. Księżyce: ${comp(ma,mb)}.</p><p>${H>=C&&H>=T?'Najmocniejsza jest tu harmonia: to relacja, w której łatwo się dogadać i odpocząć.':C>=T?'Najmocniejsze jest przyciąganie: dużo chemii i namiętności, która potrzebuje też wspólnego fundamentu.':'Najmocniejsze są wyzwania: to relacja, która dużo uczy, ale wymaga pracy i cierpliwości.'}</p></div>`;
 h+=asp.slice(0,12).map(x=>`<article class="pi"><div class="pg">${x.a.g}${VS}</div><div><h4>${plName(x.p.k)} (${esc2(na)}) ${x.a.n} ${plName(x.q.k)} (${esc2(nb)})</h4><div class="small mut">orb ${x.orb.toFixed(1)}°</div><p>Aspekt ${ASPT[x.a.k]}: ${PD[x.p.k]} jednej osoby oraz ${PD[x.q.k]} drugiej.</p></div></article>`).join('');
 return h;
}
const esc2=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* horoskop dzienny dla znaku Słońca (bez danych urodzenia): Księżyc w domach słonecznych */
function signDaily(si,date){
 const now=positions(date),mo=now.find(p=>p.k=='moon');const hs=(signOf(mo.lon)-si+12)%12;
 const tr=now.filter(p=>['venus','mars','mercury','jupiter','saturn'].includes(p.k)).map(p=>({p,a:ASP.find(a=>Math.abs(adiff(p.lon,si*30+15)-a.a)<=9)})).filter(x=>x.a&&x.a.k!=='con');
 return `<p><b>${SIGNS[si]}:</b> Księżyc przechodzi przez twój ${hs+1}. dom słoneczny, więc dziś w centrum są ${HD[hs]}. ${tr.length?tr.slice(0,2).map(x=>`${x.p.n} ${['tri','sex'].includes(x.a.k)?'wspiera twój znak':'drażni twój znak'}: ${PD[x.p.k]}.`).join(' '):''}</p>`;
}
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
/* ===== Ekrany nowych metod ===== */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const W=window.W,S=W.S;S.prof=S.prof||{};S.unl=S.unl||{};
const e=W.esc;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- formularz danych urodzenia ---- */
function profForm(id,key,title,withName){
 const p=S.prof[key]||{};
 const opts=CITIES.map(c=>`<option value="${e(c.n)}">`).join('');
 return `<form class="setup pf" id="${id}" data-key="${key}"><div><h3>${title}</h3>
 ${withName?`<label class="l" for="${id}-n">Imię i nazwisko${withName=='req'?'':' (opcjonalnie)'}</label><input id="${id}-n" class="inp" value="${e(p.name||'')}" autocomplete="name" ${withName=='req'?'required':''}>`:''}
 <div class="row" style="margin-top:10px"><div><label class="l" for="${id}-d">Data urodzenia</label><input id="${id}-d" class="inp" type="date" required value="${e(p.date||'')}" min="1900-01-01" max="2099-12-31"></div>
 <div><label class="l" for="${id}-t">Godzina</label><input id="${id}-t" class="inp" type="time" value="${e(p.time||'')}"></div></div>
 <label class="tog"><input type="checkbox" id="${id}-nt" ${p.noTime?'checked':''}> <span>Nie znam godziny urodzenia</span></label></div>
 <div><label class="l" for="${id}-c">Miejsce urodzenia</label><input id="${id}-c" class="inp" list="${id}-cl" value="${e(p.place||'')}" placeholder="Zacznij pisać, np. Kraków" autocomplete="off"><datalist id="${id}-cl">${opts}</datalist>
 <details style="margin-top:8px"${p.manual?' open':''}><summary class="small mut">Miejsca nie ma na liście? Podaj współrzędne</summary><div class="row" style="margin-top:8px"><input id="${id}-la" class="inp sm" placeholder="Szer. np. 50.06" inputmode="decimal" value="${p.manual?p.lat:''}"><input id="${id}-lo" class="inp sm" placeholder="Dł. np. 19.94" inputmode="decimal" value="${p.manual?p.lon:''}"><select id="${id}-tz" class="inp sm">${[...new Set(CITIES.map(c=>c.tz))].map(z=>`<option${p.tz==z?' selected':''}>${z}</option>`).join('')}</select></div><p class="small mut">Szerokość północna i długość wschodnia dodatnie. Strefa czasowa uwzględnia historyczny czas letni.</p></details>
 <div class="go" style="margin-top:12px"><button class="btn" type="submit">Oblicz</button></div></div></form>`;
}
function readForm(f){
 const id=f.id,v=s=>($('#'+id+'-'+s)||{}).value||'';
 const date=v('d');if(!date){W.toast('Podaj datę urodzenia');return null}
 const [y,m,d]=date.split('-').map(Number);
 const noTime=$('#'+id+'-nt').checked||!v('t');
 const [h,mi]=(v('t')||'12:00').split(':').map(Number);
 let lat,lon,tz,place=v('c').trim(),manual=false;
 const la=parseFloat(v('la').replace(',','.')),lo=parseFloat(v('lo').replace(',','.'));
 if(!isNaN(la)&&!isNaN(lo)){lat=la;lon=lo;tz=v('tz');manual=true}
 else{const c=CITIES.find(c=>c.n.toLowerCase()==place.toLowerCase())||CITIES.find(c=>c.n.toLowerCase().startsWith(place.toLowerCase())&&place.length>=3);
  if(!c){W.toast('Wybierz miejsce z listy albo podaj współrzędne');return null}lat=c.lat;lon=c.lon;tz=c.tz;place=c.n}
 const p={name:v('n').trim(),date,time:noTime?'':v('t'),noTime,place,lat,lon,tz,manual,y,m,d,h,mi};
 S.prof[f.dataset.key]=p;W.save();return p;
}
const pkey=p=>[p.date,p.time,p.lat,p.lon,p.name||''].join('|');
function unlock(key,cost,label,fn){
 if(S.sub||S.unl[key]||cost==0){fn();return}
 W.modal(`<h3 id="mdt">${label}</h3><p class="mut">Pełna analiza kosztuje ${cost} ${W.plural(cost,'gwiazdkę','gwiazdki','gwiazdek')}. Odblokowujesz ją raz dla tych danych i możesz wracać do niej bez dodatkowych opłat.</p><div class="go"><button class="btn" id="unl-go" type="button">Odblokuj za ${cost} ★</button><span class="small mut">Masz ${S.credits} ★</span></div>`);
 const here=location.hash;$('#unl-go').onclick=()=>{if(location.hash!=here){W.closeModal();return}if(S.credits<cost){W.closeModal();W.openPay(cost);return}S.credits-=cost;S.unl[key]=1;W.save();W.updWallet();W.closeModal();fn()};
}
const lockBox=(txt,cost,id)=>`<div class="lock"><p>${txt}</p><button class="btn" type="button" id="${id}">Pokaż pełną analizę · ${S.sub?'w abonamencie':cost+' ★'}</button></div>`;
const ageOk=p=>{const d=new Date(p.y,p.m-1,p.d);return d<new Date()};

/* ---- HOROSKOP ---- */
let htab='natal';
function renderHoro(){
 const v=$('#v-horoskop');
 v.innerHTML=`<div class="wrap"><h2>Horoskop</h2><p class="mut" style="max-width:52em">Prawdziwe położenia planet w chwili twoich narodzin, liczone tymi samymi metodami astronomicznymi co w obserwatoriach, a nie ogólnik dla całego znaku. Domy w systemie Placidusa, czas letni i strefy czasowe z bazy historycznej.</p>
 <div class="row tabs" role="tablist">${[['natal','Horoskop urodzeniowy'],['daily','Mój dzień'],['syn','Zgodność w parze'],['sign','Dzień dla znaku']].map(([k,t])=>`<button class="chip" role="tab" data-ht="${k}" aria-pressed="${htab==k}">${t}</button>`).join('')}</div><div id="hbody"></div></div>`;
 const b=$('#hbody');
 if(htab=='sign'){const now=new Date();b.innerHTML=`<div class="synth" style="margin-top:16px"><h3>Dziś, ${now.toLocaleDateString('pl-PL',{day:'numeric',month:'long'})}</h3><p class="small">Bez danych urodzenia: Księżyc i planety względem znaku Słońca (metoda domów słonecznych).</p>${SIGNS.map((s,i)=>signDaily(i,now)).join('')}</div><p class="small mut">Dokładniejszy jest „Mój dzień”, liczony do twojego własnego horoskopu.</p>`;return}
 if(htab=='syn'){b.innerHTML=`<div class="twocol" style="margin-top:16px">${profForm('pf1','me','Ty','opt')}${profForm('pf2','p2','Druga osoba','opt')}</div><div class="acts"><button class="btn" id="syn-go" type="button">Sprawdź zgodność</button></div><div id="hres"></div>`;return}
 b.innerHTML=profForm('pf1','me','Twoje dane urodzenia','opt')+`<div id="hres"></div>`;
 if(S.prof.me)showHoro();
}
function showHoro(){
 const p=S.prof.me,r=$('#hres');if(!p||!r)return;
 const c=chart(p);
 if(htab=='natal'){
  const key='natal|'+pkey(p),full=S.sub||S.unl[key];
  r.innerHTML=`<div class="chartwrap"><div>${wheelSVG(c)}</div><div>${c.pos.map(x=>`<div class="prow"><span class="pg2">${x.g}${VS}</span><span>${x.n}</span><span>${SIGNG[signOf(x.lon)]}${VS} ${fmtDeg(x.lon)}${x.rx?' R':''}</span><span class="mut">${x.house?x.house+'. dom':''}</span></div>`).join('')}${c.hs?`<div class="prow"><span class="pg2">AC</span><span>Ascendent</span><span>${SIGNG[signOf(c.hs.asc)]}${VS} ${fmtDeg(c.hs.asc)}</span><span></span></div><div class="prow"><span class="pg2">MC</span><span>Medium Coeli</span><span>${SIGNG[signOf(c.hs.mc)]}${VS} ${fmtDeg(c.hs.mc)}</span><span></span></div>`:''}<p class="small mut">${e(p.place)}, ${p.date}${p.noTime?'':' '+p.time} (UTC${c.off>=0?'+':''}${c.off/60})</p></div></div>`+natalHTML(c,full)+(full?'':lockBox('Pełna analiza: żywioły i jakości, władca horoskopu, stellia, wszystkie planety w znakach i domach, 12 domów, najsilniejsze aspekty i Węzeł Księżycowy.',3,'nat-unl'));
  const u=$('#nat-unl');if(u)u.onclick=()=>unlock(key,3,'Pełny horoskop urodzeniowy',showHoro);
 }else{
  const now=new Date();
  r.innerHTML=`<h3 style="margin-top:20px">${now.toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})}</h3>`+dailyHTML(c,now)+`<p class="small mut">Horoskop dnia liczony z rzeczywistych tranzytów planet do twojego horoskopu urodzeniowego. Codziennie za darmo.</p>`;
 }
}
function showSyn(){
 const a=readForm($('#pf1')),b=readForm($('#pf2'));if(!a||!b)return;
 const key='syn|'+pkey(a)+'|'+pkey(b);
 unlock(key,3,'Zgodność w parze',()=>{const ca=chart(a),cb=chart(b);$('#hres').innerHTML=`<div class="chartwrap"><div>${wheelSVG(ca,cb)}<p class="small mut" style="text-align:center">Wewnątrz: planety drugiej osoby (kolor koralowy)</p></div><div>${synHTML(ca,cb,a.name||'Ty',b.name||'Druga osoba')}</div></div>`;});
}

/* ---- NUMEROLOGIA ---- */
function renderNum(){
 const v=$('#v-numerologia');
 v.innerHTML=`<div class="wrap"><h2>Numerologia</h2><p class="mut" style="max-width:52em">Metoda pitagorejska: liczby z daty urodzenia i z imienia (polskie litery liczone jak łacińskie, Y jako samogłoska), z zachowaniem liczb mistrzowskich 11, 22 i 33.</p>${profForm('pfn','me','Twoje dane','req')}<div id="nres"></div></div>`;
 if(S.prof.me&&S.prof.me.name)showNum();
}
function showNum(){
 const p=S.prof.me;if(!p)return;const n=numerology(p.name||'',p.y,p.m,p.d);const key='num|'+pkey(p),full=S.sub||S.unl[key];
 $('#nres').innerHTML=numHTML(n,p.name,full)+(full?'':lockBox('Pełny portret liczbowy: ekspresja, pragnienie duszy, osobowość, dzień urodzin, dojrzałość i twój rok osobisty.',2,'num-unl'));
 const u=$('#num-unl');if(u)u.onclick=()=>unlock(key,2,'Pełna numerologia',showNum);
}

/* ---- BA ZI ---- */
function renderBazi(){
 const v=$('#v-chinski');
 v.innerHTML=`<div class="wrap"><h2>Cztery Filary Przeznaczenia</h2><p class="mut" style="max-width:52em">Ba Zi, chińska sztuka czytania losu z daty i godziny narodzin. Cztery filary to pary znaków (niebiański pień i ziemska gałąź) dla roku, miesiąca, dnia i godziny. Liczone według kalendarza słonecznego, nie według zwykłego znaku zodiaku.</p>${profForm('pfb','me','Twoje dane urodzenia','opt')}<div id="bres"></div></div>`;
 if(S.prof.me)showBazi();
}
function showBazi(){
 const p=S.prof.me;if(!p)return;const key='bazi|'+pkey(p),full=S.sub||S.unl[key];
 $('#bres').innerHTML=baziHTML(p,full)+(full?'':lockBox('Pełna analiza: równowaga pięciu przemian, siła Pana Dnia, sprzyjające żywioły i to, co przyniesie ci bieżący rok.',3,'bz-unl'));
 const u=$('#bz-unl');if(u)u.onclick=()=>unlock(key,3,'Pełne Cztery Filary',showBazi);
}

/* ---- I CHING ---- */
let IC=null;
function renderIching(){
 const v=$('#v-iching');
 v.innerHTML=`<div class="wrap"><h2>I Ching, Księga Przemian</h2><p class="mut" style="max-width:52em">Najstarsza chińska wyrocznia. Zadaj pytanie i sześć razy rzuć trzema monetami: każdy rzut tworzy jedną linię heksagramu, od dołu do góry. Linie zmienne pokazują, dokąd sprawa zmierza.</p>
 <form class="setup" id="icf"><div><label class="l" for="icq">Twoje pytanie</label><textarea id="icq" maxlength="300" placeholder="Np. Jak powinienem podejść do rozmowy z szefem?"></textarea></div><div class="opts"><p class="small mut" style="margin:0">Ustaw pytanie otwarte („jak”, „co”), nie „tak czy nie”.</p><div class="go"><button class="btn" type="submit">Zacznij rzucać</button><span class="cost">${S.sub?'w abonamencie':'1 ★'}</span></div></div></form>
 <div class="stage" id="icstage"><p class="hint" id="ichint">Skup się na pytaniu.</p><div id="icarea"></div></div><div class="reading" id="icres"></div></div>`;
}
function icStart(){
 if(!S.sub){if(S.credits<1){W.openPay(1);return}S.credits-=1;W.save();W.updWallet()}
 IC={q:$('#icq').value.trim(),vals:[]};$('#icres').innerHTML='';
 $('#icarea').innerHTML=`<div class="coins" id="coins">${[0,1,2].map(()=>`<div class="coin"><span>陽</span></div>`).join('')}</div><div class="hexbuild" id="hexb"></div><div class="acts"><button class="btn" id="ic-throw" type="button">Rzuć monetami (1 z 6)</button></div>`;
 $('#ichint').textContent='Rzucaj monetami. Każdy rzut to jedna linia, budowana od dołu.';
}
function icThrow(){
 if(!IC||IC.vals.length>=6)return;
 const a=new Uint32Array(3);crypto.getRandomValues(a);const c=[...a].map(x=>x%2?3:2),v=c.reduce((s,x)=>s+x,0);
 $$('#coins .coin').forEach((el,i)=>{el.classList.remove('spin');void el.offsetWidth;el.classList.add('spin');el.innerHTML=`<span>${c[i]==3?'陽':'陰'}</span>`;el.title=c[i]==3?'orzeł (3)':'reszka (2)'});
 IC.vals.push(v);
 const l=IC.vals.map(x=>x%2),m=IC.vals.map(x=>x==6||x==9);
 setTimeout(()=>{$('#hexb').innerHTML=`<div class="hb">${hexSVG(l.concat(Array(6-l.length).fill(null)).map(x=>x===null?0:x),m).replace(/<rect[^>]*y="(\d+)"[^>]*>/g,(t,y)=>((112-+y)/20>=l.length)?t.replace('fill="','opacity=".12" fill="'):t)}</div><p class="small mut" style="text-align:center">Linia ${IC.vals.length}: ${{6:'stary yin (zmienna)',7:'młody yang',8:'młody yin',9:'stary yang (zmienna)'}[v]}</p>`;
  const b=$('#ic-throw');
  if(IC.vals.length<6)b.textContent=`Rzuć monetami (${IC.vals.length+1} z 6)`;
  else{b.remove();$('#ichint').textContent='Heksagram gotowy.';$('#icres').innerHTML=ichingHTML(IC.vals,IC.q)+'<p class="disc">Wróżby mają charakter rozrywkowy i refleksyjny.</p>';
   W.journalAdd({kind:'iching',title:'I Ching: '+hexNum(l)+'. '+HX[hexNum(l)][0],q:IC.q,data:IC.vals});
   setTimeout(()=>$('#icres').scrollIntoView({behavior:reduce?'auto':'smooth'}),150)}
 },reduce?0:650);
}

/* ---- RUNY ---- */
const RSP=[{id:'r1',n:'Runa dnia',k:1,cost:0,daily:true,pos:['Runa dnia']},{id:'r3',n:'Trzy Norny',k:3,cost:1,pos:['Urd: co było','Verdandi: co się staje','Skuld: co ma nadejść']},{id:'r5',n:'Krzyż run',k:5,cost:2,pos:['Sytuacja','Przeszkoda','Co pomoże','Podłoże sprawy','Wynik']}];
let RS=RSP[1],RR=null;
function renderRuny(){
 const v=$('#v-runy');
 v.innerHTML=`<div class="wrap"><h2>Runy</h2><p class="mut" style="max-width:52em">Starszy Futhark: 24 runy Germanów i wikingów. Znaczenia opierają się na staroangielskim, staronorweskim i staroislandzkim poemacie runicznym oraz na współczesnej praktyce. Runy odwrócone (merkstave) czyta się jako zablokowaną energię; dziewięć run symetrycznych nie ma odwrócenia.</p>
 <div class="row tabs">${RSP.map(s=>`<button class="chip" data-rs="${s.id}" aria-pressed="${s===RS}">${s.n} · ${costR(s)}</button>`).join('')}</div>
 <form class="setup" id="rnf"><div><label class="l" for="rnq">Twoje pytanie (opcjonalnie)</label><textarea id="rnq" maxlength="300" placeholder="O co pytasz runy?"></textarea></div><div class="opts"><div class="go"><button class="btn" type="submit">Potrząśnij woreczkiem</button></div></div></form>
 <div class="stage" id="rnstage"><p class="hint" id="rnhint">Pomyśl o swojej sprawie.</p><div id="rnarea"></div></div><div class="reading" id="rnres"></div></div>`;
}
function costR(s){if(S.sub)return 'w abonamencie';if(s.daily&&!S.free['runa:'+W.today()])return 'dziś za darmo';return (s.daily?1:s.cost)+' ★'}
function rnStart(){
 let cost=S.sub?0:(RS.daily&&!S.free['runa:'+W.today()])?0:(RS.daily?1:RS.cost);
 if(cost>S.credits){W.openPay(cost);return}
 S.credits-=cost;if(RS.daily)S.free['runa:'+W.today()]=1;W.save();W.updWallet();
 const idx=[...Array(24).keys()];for(let i=23;i>0;i--){const a=new Uint32Array(1);crypto.getRandomValues(a);const j=a[0]%(i+1);[idx[i],idx[j]]=[idx[j],idx[i]]}
 RR={q:$('#rnq').value.trim(),order:idx.map(i=>({i,rev:RUNES[i][3]!==null&&(crypto.getRandomValues(new Uint8Array(1))[0]%2==1)})),picks:[]};
 $('#rnres').innerHTML='';
 $('#rnarea').innerHTML=`<div class="stones">${RR.order.map((_,k)=>`<button class="stone" data-st="${k}" aria-label="Kamień ${k+1}"></button>`).join('')}</div>`;
 $('#rnhint').innerHTML=`Wybierz <b>${RS.k}</b> ${W.plural(RS.k,'kamień','kamienie','kamieni')}.`;
}
function rnPick(k){
 if(!RR||RR.picks.includes(k)||RR.picks.length>=RS.k)return;RR.picks.push(k);
 const el=$(`.stone[data-st="${k}"]`);const r=RR.order[k];el.classList.add('on');el.innerHTML=runeSVG(r.i,r.rev);
 const left=RS.k-RR.picks.length;
 if(left){$('#rnhint').innerHTML=`Jeszcze <b>${left}</b>.`;return}
 $('#rnhint').textContent='Oto twoje runy.';
 setTimeout(()=>{const rs=RR.picks.map(k=>RR.order[k]);
  $('#rnres').innerHTML=`<div class="synth">${RR.q?`<p class="q">„${e(RR.q)}”</p>`:''}<h3>${RS.n}</h3><p>${(()=>{const pos=['Fehu','Uruz','Ansuz','Raidho','Kenaz','Gebo','Wunjo','Jera','Eihwaz','Algiz','Sowilo','Tiwaz','Berkano','Ehwaz','Mannaz','Laguz','Ingwaz','Dagaz','Othala'];let g=0,bd=0;rs.forEach(r=>{const n=RUNES[r.i][0];if(['Hagalaz','Naudiz','Isa','Thurisaz'].includes(n)||r.rev)bd++;else if(pos.includes(n))g++});return g>bd?'Runy są przychylne: energia płynie w dobrą stronę.':bd>g?'Runy mówią o oporze i próbie: to czas cierpliwości i ostrożności.':'Runy są zrównoważone: wynik zależy od twoich kroków.'})()}</p></div>`+
   rs.map((r,j)=>`<article class="pi"><div class="pg rn">${runeSVG(r.i,r.rev)}</div><div><div class="pos">${RS.pos[j]}</div><h4>${RUNES[r.i][0]}${r.rev?' <span class="rvtag">odwrócona</span>':''}</h4><div class="small mut">${RUNES[r.i][1]}</div><p>${r.rev?RUNES[r.i][3]:RUNES[r.i][2]}</p></div></article>`).join('')+'<p class="disc">Wróżby mają charakter rozrywkowy i refleksyjny.</p>';
  W.journalAdd({kind:'runy',title:'Runy: '+RS.n,q:RR.q,data:rs.map(r=>RUNES[r.i][0]+(r.rev?' (odwr.)':'')).join(', ')});
  $('#rnres').scrollIntoView({behavior:reduce?'auto':'smooth'});
 },400);
}

/* ---- zdarzenia ---- */
document.addEventListener('submit',ev=>{
 const f=ev.target;
 if(f.id=='icf'){ev.preventDefault();icStart();return}
 if(f.id=='rnf'){ev.preventDefault();rnStart();return}
 if(!f.classList.contains('pf'))return;ev.preventDefault();
 if(htab=='syn'&&$('#v-horoskop').contains(f)){showSyn();return}
 const p=readForm(f);if(!p)return;
 if($('#v-horoskop').contains(f))showHoro();else if($('#v-numerologia').contains(f)){if(!p.name){W.toast('Podaj imię i nazwisko');return}showNum()}else if($('#v-chinski').contains(f))showBazi();
});
document.addEventListener('click',ev=>{
 const t=ev.target.closest('button');if(!t)return;
 if(t.dataset.ht){htab=t.dataset.ht;renderHoro();return}
 if(t.id=='syn-go'){showSyn();return}
 if(t.id=='ic-throw'){icThrow();return}
 if(t.dataset.rs){RS=RSP.find(s=>s.id==t.dataset.rs);renderRuny();return}
 if(t.dataset.st!==undefined){rnPick(+t.dataset.st);return}
});
W.views={horoskop:renderHoro,numerologia:renderNum,chinski:renderBazi,iching:renderIching,runy:renderRuny};
})();

if(['horoskop','chinski','numerologia','runy','iching'].includes(location.hash.slice(1)))W.route();
