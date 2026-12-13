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

if(typeof module!=='undefined')module.exports={CITIES,localToUtc,positions,houses,houseOf,chart,aspectsBetween,ASP,SIGNS,signOf,fmtDeg,norm,adiff,moonPhase,eqTime,obliq,PL};
