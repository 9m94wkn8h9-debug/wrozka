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

/* Miejscowości: Polska z GeoNames (CC BY 4.0, przez pakiet cities.json), świat z pakietu city-timezones (MIT). */
(function(){const WOJ={"72": "dolnośląskie", "73": "kujawsko-pomorskie", "74": "łódzkie", "75": "lubelskie", "76": "lubuskie", "77": "małopolskie", "78": "mazowieckie", "79": "opolskie", "80": "podkarpackie", "81": "podlaskie", "82": "pomorskie", "83": "śląskie", "84": "świętokrzyskie", "85": "warmińsko-mazurskie", "86": "wielkopolskie", "87": "zachodniopomorskie"},TZ=["Asia/Kolkata", "Asia/Karachi", "Asia/Dhaka", "Asia/Jakarta", "Asia/Tehran", "America/Lima", "Asia/Manila", "America/Bogota", "Asia/Tokyo", "America/Sao_Paulo", "Africa/Kinshasa", "Asia/Shanghai", "Asia/Chongqing", "Asia/Baghdad", "Australia/Melbourne", "Asia/Taipei", "Africa/Lagos", "Asia/Ho_Chi_Minh", "Asia/Riyadh", "America/Chicago", "Europe/Moscow", "Africa/Cairo", "Asia/Rangoon", "Africa/Luanda", "Europe/Istanbul", "America/New_York", "Africa/Abidjan", "Asia/Seoul", "Asia/Harbin", "Africa/Khartoum", "Africa/Casablanca", "Asia/Kabul", "America/Bahia", "America/Montreal", "America/Fortaleza", "Africa/Addis_Ababa", "America/Mexico_City", "Asia/Pyongyang", "America/Santiago", "Africa/Nairobi", "Africa/Johannesburg", "Africa/Dar_es_Salaam", "Africa/Algiers", "America/Recife", "Africa/Dakar", "America/Detroit", "Asia/Damascus", "America/Phoenix", "America/Monterrey", "America/Caracas", "America/Guayaquil", "America/Los_Angeles", "America/Havana", "Asia/Tashkent", "Africa/Accra", "Asia/Baku", "America/Denver", "Asia/Aden", "America/La_Paz", "Asia/Urumqi", "America/Belem", "Asia/Beirut", "Europe/Berlin", "America/Manaus", "Europe/London", "Africa/Douala", "Europe/Rome", "America/Port-au-Prince", "Asia/Kuala_Lumpur", "Africa/Tunis", "Africa/Harare", "Indian/Antananarivo", "Africa/Conakry", "America/Santo_Domingo", "Asia/Phnom_Penh", "America/Tijuana", "America/Vancouver", "America/Puerto_Rico", "Africa/Bamako", "Australia/Brisbane", "Africa/Kampala", "America/Argentina/Cordoba", "America/Ojinaga", "Europe/Kyiv", "Africa/Maputo", "Africa/Lusaka", "Asia/Yekaterinburg", "Asia/Makassar", "Africa/Brazzaville", "Asia/Novosibirsk", "Africa/Tripoli", "Australia/Perth", "Africa/Lubumbashi", "America/Indiana/Indianapolis", "Africa/Lome", "Asia/Yerevan", "Europe/Paris", "Asia/Almaty", "Asia/Qatar", "Asia/Omsk", "Asia/Kuwait", "Asia/Amman", "Asia/Tbilisi", "America/Edmonton", "America/Guatemala", "America/Maceio", "Europe/Samara", "Africa/Ouagadougou", "Australia/Adelaide", "Africa/Mogadishu", "America/Toronto", "Europe/Madrid", "Europe/Amsterdam", "America/Asuncion", "America/Managua", "Asia/Jerusalem", "Africa/Monrovia", "America/Tegucigalpa", "Asia/Kathmandu", "Asia/Dushanbe", "America/Panama", "America/Merida", "Africa/Ndjamena", "Africa/Niamey", "America/Argentina/Mendoza", "Asia/Ulaanbaatar", "Asia/Bishkek", "Australia/Sydney", "Europe/Saratov", "Africa/Kigali", "Europe/Volgograd", "America/Jamaica", "Europe/Lisbon", "Africa/Djibouti", "Pacific/Auckland", "America/Montevideo", "America/Chihuahua", "Africa/Bangui", "Africa/Porto-Novo", "America/El_Salvador", "Europe/Zurich", "Africa/Nouakchott", "America/Mazatlan", "Europe/Brussels", "America/Campo_Grande", "America/Argentina/Tucuman", "Europe/Sarajevo", "Asia/Vientiane", "Europe/Chisinau", "Asia/Muscat", "Europe/Tirane", "Asia/Ashgabat", "Asia/Samarkand", "Africa/Blantyre", "America/Costa_Rica", "Asia/Krasnoyarsk", "America/Winnipeg", "America/Cuiaba", "Europe/Zaporozhye", "America/Kentucky/Louisville", "Africa/Asmara", "Europe/Athens", "Asia/Vladivostok", "Asia/Dubai", "Pacific/Honolulu", "Asia/Pontianak", "Asia/Irkutsk", "Europe/Ulyanovsk", "Asia/Barnaul", "Asia/Macau", "America/Argentina/Buenos_Aires", "America/Hermosillo", "Asia/Kuching", "Africa/Libreville", "Asia/Novokuznetsk", "Europe/Stockholm", "Europe/Astrakhan", "America/Cancun", "America/Argentina/Salta", "Europe/Skopje", "Asia/Gaza", "Europe/Minsk", "Asia/Kashgar", "Asia/Tomsk", "America/Matamoros", "Europe/Kirov", "America/Argentina/San_Juan", "Africa/Freetown", "Europe/Kaliningrad", "Europe/Prague", "Africa/Bissau", "Indian/Mauritius", "Atlantic/Canary", "Europe/Vilnius", "Asia/Bahrain", "Europe/Simferopol", "Africa/Bujumbura", "Europe/Belgrade", "Europe/Bucharest", "Europe/Sofia", "America/Argentina/San_Luis", "Asia/Bangkok", "Asia/Chita", "America/Halifax", "America/Porto_Velho", "Europe/Ljubljana", "Pacific/Port_Moresby", "Africa/Windhoek", "Europe/Vienna", "Asia/Aqtobe", "America/Argentina/Jujuy", "America/Rio_Branco", "America/Anchorage", "America/Guyana", "America/Boise", "Africa/Maseru", "America/Paramaribo", "Europe/Copenhagen", "Europe/Helsinki", "Asia/Jayapura", "Asia/Qyzylorda", "Asia/Yakutsk", "Asia/Hebron", "Asia/Brunei", "Europe/Budapest", "Asia/Colombo", "America/Araguaina", "Asia/Dili", "Asia/Nicosia", "Europe/Bratislava", "America/Santarem", "Asia/Oral", "America/Boa_Vista", "Europe/Oslo", "Europe/Zagreb", "America/Nassau", "America/Regina", "Europe/Malta", "Africa/Gaborone", "Asia/Kamchatka", "Africa/El_Aaiun", "Asia/Sakhalin", "America/Martinique", "America/Port_of_Spain", "Asia/Atyrau", "Indian/Reunion", "Europe/Dublin", "America/Argentina/Catamarca", "Africa/Juba", "Africa/Malabo", "Atlantic/Madeira"];
const okTz=z=>{try{new Intl.DateTimeFormat('en-US',{timeZone:z});return true}catch(e){return false}};
let DN=null;try{DN=new Intl.DisplayNames(['pl'],{type:'region'})}catch(e){}
const have=new Set(CITIES.map(c=>c.n));
`Abramów|51.456|22.315|75
Adamów|51.743|22.264|75
Adamowizna|52.076|20.623|78
Adamówka|50.259|22.696|80
Albigowa|50.014|22.224|80
Aleksandrów (lubelskie)|50.466|22.892|75
Aleksandrów (łódzkie)|51.271|19.99|74
Aleksandrów Kujawski|52.877|18.693|73
Aleksandrów Łódzki|51.82|19.304|74
Aleksandrowice|49.811|19.013|83
Alwernia|50.061|19.54|77
Andrespol|51.728|19.642|74
Andrychów|49.855|19.338|77
Aniołki|54.359|18.633|82
Annopol|50.886|21.857|75
Augustówka|51.986|21.496|78
Babiak|52.345|18.667|86
Babica|49.935|21.87|80
Babice (małopolskie)|50.069|19.449|77
Babimost|52.165|15.828|76
Baborów|50.158|17.985|79
Baboszewo|52.681|20.255|78
Bachowice|49.958|19.494|77
Baćkowice|50.792|21.232|84
Bąków|49.893|18.715|83
Balice|50.088|19.795|77
Baligród|49.331|22.286|80
Balin|50.168|19.383|77
Bałtów|51.018|21.544|84
Banie|53.1|14.662|87
Banie Mazurskie|54.247|22.036|85
Banino|54.392|18.406|82
Baniocha|52.017|21.14|78
Baranów (lubelskie)|51.558|22.136|75
Baranów (wielkopolskie)|51.263|18.005|86
Baranów Sandomierski|50.499|21.542|80
Baranowo (mazowieckie)|53.176|21.298|78
Baranowo (wielkopolskie)|52.435|16.786|86
Barciany|54.22|21.353|85
Barcin|52.866|17.946|73
Barczewo|53.831|20.691|85
Bardo|50.506|16.74|72
Barlinek|52.995|15.219|87
Bartniczka|53.248|19.604|73
Bartoszyce|54.254|20.808|85
Baruchowo|52.494|19.265|73
Barwałd Górny|49.862|19.617|77
Barwałd Średni|49.866|19.594|77
Barwice|53.745|16.355|87
Batorz|50.85|22.493|75
Bażanowice|49.738|18.703|83
Bębło|50.181|19.787|77
Bęczarka|49.878|19.867|77
Będków|51.588|19.75|74
Bedlno|52.208|19.576|74
Bejsce|50.239|20.598|84
Bełk|50.13|18.717|83
Belsk Duży|51.826|20.808|78
Bełsznica|49.978|18.363|83
Bełżec|50.385|23.438|75
Bełżyce|51.174|22.28|75
Bemowo|52.255|20.908|78
Beskidzkie|49.808|19.023|83
Besko|49.588|21.953|80
Bestwina|49.897|19.058|83
Bestwinka|49.933|19.067|83
Biała (opolskie)|50.386|17.66|79
Biała (mazowieckie)|52.605|19.65|78
Biała Krakowska|49.824|19.051|83
Biała Piska|53.612|22.063|85
Biała Północ|49.841|19.057|83
Biała Rawska|51.808|20.473|74
Biała Róża|51.262|19.546|74
Biała Śródmieście|49.822|19.053|83
Biała Wschód|49.834|19.057|83
Białaczów|51.298|20.297|74
Białe Błota|53.095|17.916|73
Białka|49.693|19.67|77
Białka Tatrzańska|49.39|20.105|77
Białobrzegi (mazowieckie)|52.442|21.053|78
Białobrzegi (podkarpackie)|50.103|22.319|80
Białogard|54.007|15.988|87
Białołeka|52.321|20.972|78
Białośliwie|53.105|17.125|86
Białowieża|52.7|23.867|81
Biały Bór|53.897|16.835|87
Biały Dunajec|49.374|20.009|77
Biecz|49.736|21.263|77
Bielany (mazowieckie)|52.342|22.249|78
Bielany Wrocławskie|51.036|16.968|72
Bielawa|50.691|16.623|72
Bielawy|52.075|19.656|74
Bielice|53.2|14.728|87
Bieliny (świętokrzyskie)|50.849|20.941|84
Bieliny (podkarpackie)|50.442|22.305|80
Bielsk|52.672|19.805|78
Bielsk Podlaski|52.765|23.186|81
Bielsko Południe|49.806|19.035|83
Bieńczyce|50.088|20.028|77
Bieniewice|52.183|20.563|78
Bieńkówka|49.776|19.772|77
Bierawa|50.281|18.242|79
Bierdzany|50.819|18.158|79
Bieruń|50.09|19.093|83
Bieruń Nowy|50.073|19.182|83
Bierutów|51.124|17.546|72
Bierzwnik|53.036|15.665|87
Bieżuń|52.961|19.89|78
Biłgoraj|50.541|22.722|75
Binarowa|49.756|21.228|77
Bircza|49.692|22.479|80
Biskupice Radłowskie|50.121|20.859|77
Biskupiec (warmińsko-mazurskie)|53.865|20.957|85
Biskupin|51.101|17.104|72
Biskupin-Sępolno-Dąbie-Bartoszowice|51.108|17.091|72
Biszcza|50.401|22.651|75
Bisztynek|54.086|20.902|85
Blachownia|50.78|18.964|83
Błaszki|51.652|18.435|74
Błażowa|49.885|22.1|80
Błędów|51.778|20.698|78
Bledzew|52.517|15.414|76
Blizanów|51.904|18.01|86
Blizne|49.753|21.974|80
Bliżyn|51.108|20.759|84
Błonie|52.198|20.617|78
Bobolice|53.955|16.589|87
Bobowa|49.709|20.948|77
Bobowo|53.884|18.557|82
Bobrowice|51.949|15.091|76
Bobrowniki (łódzkie)|52.064|20.019|74
Bobrowniki (kujawsko-pomorskie)|52.781|18.96|73
Bobrowniki (śląskie)|50.38|18.987|83
Bobrowo|53.285|19.271|73
Bochnia|49.969|20.43|77
Boćki|52.652|23.045|81
Bodzanów|52.5|20.029|78
Bodzechów|50.907|21.437|84
Bodzentyn|50.941|20.957|84
Bogatynia|50.907|14.956|72
Bogdaniec|52.689|15.071|76
Bogoria|50.652|21.26|84
Boguchwała|49.985|21.945|80
Boguszów-Gorce|50.755|16.205|72
Boguty-Pianki|52.717|22.415|78
Bojadła|51.953|15.81|76
Bojano|54.471|18.384|82
Bojanów|50.425|21.951|80
Bojanowo|51.707|16.748|86
Bojanowo Stare|51.993|16.584|86
Bojszowy|50.058|19.101|83
Bojszowy Nowe|50.053|19.05|83
Bolechowice|50.148|19.793|77
Bolęcin|50.117|19.481|77
Bolesław|50.297|19.481|77
Bolesławiec (dolnośląskie)|51.264|15.57|72
Bolesławiec (łódzkie)|51.199|18.191|74
Boleszkowice|52.725|14.569|87
Bolimów|52.077|20.164|74
Bolków|50.922|16.101|72
Bolszewo|54.618|18.176|82
Boniewo|52.465|18.891|73
Borek (małopolskie)|50.018|20.531|77
Borek (dolnośląskie)|51.084|17.009|72
Borek Wielkopolski|51.917|17.241|86
Borki|51.722|22.521|75
Borkowice|51.32|20.683|78
Borne Sulinowo|53.577|16.534|87
Boronów|50.675|18.907|83
Borowa|50.385|21.352|80
Borowie|51.949|21.766|78
Borowno|50.932|19.274|83
Borucin|50.008|18.157|83
Borzechów|51.093|22.284|75
Borzęcin|50.065|20.711|77
Borzęta|49.862|19.979|77
Borzytuchom|54.2|17.368|82
Bozkow|50.513|16.575|72
Bralin|51.286|17.903|86
Branice|50.051|17.794|79
Braniewo|54.38|19.82|85
Brańsk|52.744|22.838|81
Brańszczyk|52.629|21.587|78
Brąszewice|51.499|18.45|74
Brdów|52.354|18.73|86
Brenna|49.726|18.902|83
Brenno|51.923|16.215|86
Brętowo|54.37|18.571|82
Brochów|52.319|20.263|78
Brodła|50.043|19.589|77
Brodnica (kujawsko-pomorskie)|53.26|19.397|73
Brodnica (wielkopolskie)|52.141|16.891|86
Brody (świętokrzyskie)|51.025|21.221|84
Brody (lubuskie)|51.79|14.773|76
Brody (małopolskie)|49.867|19.697|77
Brody-Parcele|52.478|20.75|78
Brojce (zachodniopomorskie)|53.957|15.36|87
Brójce (lubuskie)|52.317|15.674|76
Brójce (łódzkie)|51.664|19.648|74
Brok|52.699|21.857|78
Broniszewice|51.967|17.816|86
Bronów|49.878|18.921|83
Brudzeń Duży|52.669|19.504|78
Brudzew|52.099|18.604|86
Brusy|53.884|17.718|82
Brwinów|52.143|20.717|78
Brzączowice|49.875|20.037|77
Brzeg|50.861|17.467|79
Brzeg Dolny|51.273|16.708|72
Brześć Kujawski|52.605|18.902|73
Brzesko|49.969|20.606|77
Brzeszcze|49.982|19.152|77
Brzezinka|50.042|19.19|77
Brzeziny (świętokrzyskie)|50.773|20.573|84
Brzeziny (łódzkie)|51.8|19.751|74
Brzeziny Śląskie|50.354|18.981|83
Brzeźnica (podkarpackie)|50.101|21.48|80
Brzeźnica (małopolskie)|49.958|20.491|77
Brzeźnio|51.494|18.622|74
Brzeźno Gdańskie|54.404|18.631|82
Brzostek|49.88|21.411|80
Brzóza Królewska|50.239|22.326|80
Brzóza Stadnicka|50.2|22.282|80
Brzozie|53.326|19.605|73
Brzozów|49.695|22.019|80
Brzuze|53.055|19.262|73
Brzyska|49.822|21.39|80
Buczek|51.502|19.164|74
Buczkowice|49.729|19.069|83
Budziszewice|51.667|19.936|74
Budzów (dolnośląskie)|50.593|16.71|72
Budzów (małopolskie)|49.776|19.673|77
Budzyń|52.89|16.988|86
Bujaków|49.852|19.194|83
Buk|52.355|16.52|86
Bukowiec|53.434|18.24|73
Bukowina Tatrzańska|49.343|20.108|77
Bukowno|50.265|19.46|77
Bukowsko|49.48|22.063|80
Bulkowo|52.541|20.119|78
Bulowice|49.877|19.289|77
Burzenin|51.461|18.832|74
Busko-Zdrój|50.471|20.719|84
Bychawa|51.016|22.533|75
Byczyna|51.114|18.214|79
Bystra (małopolskie)|49.662|21.086|77
Bystra (śląskie)|49.76|19.06|83
Bystrzyca|50.96|17.397|72
Bystrzyca Kłodzka|50.302|16.642|72
Bytnica|52.151|15.169|76
Bytom Odrzański|51.731|15.824|76
Bytoń|52.558|18.595|73
Bytów|54.171|17.492|82
Cedry Wielkie|54.247|18.846|82
Cedynia|52.879|14.202|87
Cegłów|52.148|21.737|78
Cekcyn|53.573|18.011|73
Celestynów|52.061|21.391|78
Ceranów|52.631|22.228|78
Cerkwica|54.008|15.109|87
Cewice|54.436|17.735|82
Chałupki|49.926|18.317|83
Chąśno|52.195|19.943|74
Chęciny|50.8|20.462|84
Chełm (pomorskie)|54.34|18.619|82
Chełm Śląski|50.108|19.196|83
Chełmek|50.102|19.248|77
Chełmiec|49.631|20.664|77
Chełmno|53.349|18.425|73
Chełmża|53.185|18.605|73
Chłapowo|54.804|18.374|82
Chlewiska|51.244|20.769|78
Chmielnik (świętokrzyskie)|50.614|20.752|84
Chmielnik (podkarpackie)|49.974|22.145|80
Chmielno|54.325|18.099|82
Chmielowice|50.65|17.867|79
Choceń|52.486|19.013|73
Chocianów|51.419|15.902|72
Chociwel|53.467|15.333|87
Chocz|51.976|17.87|86
Choczewo|54.74|17.892|82
Chocznia|49.874|19.454|77
Chodecz|52.405|19.028|73
Chodel|51.112|22.133|75
Chodów|52.25|19.012|86
Chodzież|52.995|16.92|86
Chojna|52.964|14.428|87
Chojnice|53.696|17.557|82
Chojnów|51.274|15.937|72
Chorkówka|49.647|21.672|80
Choroń|50.682|19.261|83
Choroszcz|53.143|22.989|81
Chorzele|53.261|20.897|78
Choszczno|53.169|15.421|87
Chotcza|51.24|21.777|78
Chróścice|50.781|17.812|79
Chrościna (opolskie)|50.666|17.818|79
Chrostkowo|52.944|19.253|73
Chruszczobród|50.415|19.327|83
Chrzanów (lubelskie)|50.773|22.604|75
Chrzanów (małopolskie)|50.135|19.402|77
Chrząstowice|50.666|18.073|79
Chrzypsko Wielkie|52.628|16.229|86
Chwałowice|50.767|21.887|80
Chwaszczyno|54.444|18.419|82
Chybie|49.902|18.828|83
Chynów|51.904|21.082|78
Chyżne|49.427|19.67|77
Ciasna|50.754|18.608|83
Ciechanowiec|52.678|22.498|81
Ciechocin|53.056|18.926|73
Ciechocinek|52.879|18.795|73
Ciechów|51.132|16.568|72
Ciecierzyn|51.32|22.607|75
Cięcina|49.602|19.141|83
Cielądz|51.716|20.344|74
Cielmice|50.088|19.019|83
Ciepielów|51.248|21.575|78
Cieplice Śląskie Zdrój|50.865|15.684|72
Ciepłowody|50.675|16.909|72
Cieszanów|50.246|23.132|80
Cieszków|51.631|17.357|72
Cieszyn|49.751|18.632|83
Ciężkowice|49.786|20.973|77
Cisek|50.282|18.2|79
Cisiec|49.592|19.105|83
Cisna|49.213|22.328|80
Cisownica|49.723|18.762|83
Ćmielów|50.89|21.514|84
Cmolas|50.295|21.744|80
Cybinka|52.194|14.796|76
Cyców|51.299|23.141|75
Cynków|50.562|19.12|83
Czajków|51.492|18.327|86
Czaniec|49.851|19.254|83
Czaplinek|53.558|16.233|87
Czapury|52.317|16.913|86
Czarków|50.018|18.907|83
Czarna (podkarpackie)|50.11|22.182|80
Czarna Białostocka|53.305|23.281|81
Czarna Dąbrówka|54.356|17.565|82
Czarna Góra|49.377|20.13|77
Czarna Woda|53.845|18.1|82
Czarne|53.684|16.938|82
Czarnia|53.356|21.195|78
Czarnków|52.902|16.564|86
Czarnochowice|50.005|20.068|77
Czarnocin (świętokrzyskie)|50.341|20.516|84
Czarnocin (łódzkie)|51.591|19.682|74
Czarnowąsy|50.729|17.898|79
Czarnożyły|51.285|18.561|74
Czarny Bór|50.771|16.131|72
Czarny Dunajec|49.437|19.852|77
Czastary|51.259|18.32|74
Czaszyn|49.449|22.216|80
Czchów|49.837|20.681|77
Czechowice-Dziedzice|49.913|19.005|83
Czeladź|50.315|19.078|83
Czemierniki|51.673|22.639|75
Czempiń|52.144|16.764|86
Czeremcha|52.517|23.35|81
Czermin (podkarpackie)|50.339|21.334|80
Czermin (wielkopolskie)|51.95|17.75|86
Czernica (dolnośląskie)|51.046|17.245|72
Czernica (śląskie)|50.084|18.401|83
Czernice Borowe|53.032|20.719|78
Czernichów (małopolskie)|49.989|19.681|77
Czernichów (śląskie)|49.754|19.209|83
Czerniejewo|52.426|17.489|86
Czerniewice (łódzkie)|51.654|20.156|74
Czerniewice (kujawsko-pomorskie)|52.512|19.087|73
Czernikowo|52.947|18.938|73
Czersk|53.796|17.976|82
Czerwieńsk|52.013|15.423|76
Czerwin|52.949|21.758|78
Czerwińsk Nad Wisłą|52.398|20.31|78
Czerwionka-Leszczyny|50.15|18.678|83
Czerwonak|52.465|16.982|86
Czerwonka (warmińsko-mazurskie)|53.916|20.897|85
Czerwonka (mazowieckie)|52.893|21.215|78
Człopa|53.089|16.121|87
Człuchów|53.667|17.359|82
Czudec|49.945|21.841|80
Czułów|50.06|19.701|77
Czyżew|52.798|22.312|81
Czyżowice|49.985|18.404|83
Dąbie (zachodniopomorskie)|53.4|14.676|87
Dąbie (wielkopolskie)|52.087|18.823|86
Dąbie (lubuskie)|52.011|15.152|76
Dąbie (dolnośląskie)|51.106|17.081|72
Dąbrowa (kujawsko-pomorskie)|52.747|17.943|73
Dąbrowa (opolskie)|50.684|17.75|79
Dąbrowa Białostocka|53.654|23.348|81
Dąbrowa Chełmińska|53.175|18.305|73
Dąbrowa Tarnowska|50.175|20.986|77
Dąbrowa Zielona|50.844|19.557|83
Dąbrowice|52.311|19.084|74
Dąbrówka|52.484|21.298|78
Dąbrówno|53.434|20.035|85
Dalachów|51.077|18.578|79
Daleszyce|50.802|20.808|84
Dalików|51.885|19.119|74
Damasławek|52.84|17.501|86
Damnica|54.5|17.272|82
Darłówko|54.435|16.377|87
Darłowo|54.421|16.411|87
Daszewice|52.3|16.957|86
Daszyna|52.155|19.182|74
Dębe Wielkie|52.2|21.443|78
Dębica|50.051|21.411|80
Dęblin|51.559|21.848|75
Dębnica Kaszubska|54.378|17.161|82
Dębno (podkarpackie)|50.198|22.518|80
Dębno (małopolskie)|49.967|20.72|77
Dębno (zachodniopomorskie)|52.739|14.698|87
Dębów|50.045|22.436|80
Dębowa Kłoda|51.594|23.006|75
Dębowa Łąka|53.255|19.096|73
Dębowiec (podkarpackie)|49.684|21.461|80
Dębowiec (śląskie)|49.814|18.721|83
Debrzno|53.538|17.236|82
Deszczno|52.67|15.32|76
Długie|49.579|22.043|80
Długołęka|51.179|17.191|72
Długomiłowice|50.283|18.149|79
Długosiodło|52.76|21.592|78
Dłutów|51.559|19.392|74
Dmosin|51.924|19.759|74
Dobczyce|49.881|20.089|77
Dobiegniew|52.969|15.754|76
Dobieszowice|50.397|19.013|83
Dobra (małopolskie)|49.718|20.253|77
Dobra (zachodniopomorskie)|53.586|15.31|87
Dobra (wielkopolskie)|51.917|18.616|86
Dobre (mazowieckie)|52.321|21.679|78
Dobre (kujawsko-pomorskie)|52.684|18.578|73
Dobre Miasto|53.987|20.397|85
Dobrodzień|50.729|18.445|79
Dobroń|51.639|19.245|74
Dobroszyce|51.268|17.342|72
Dobrzany|53.359|15.429|87
Dobrzeń Wielki|50.768|17.847|79
Dobrzyca|51.867|17.603|86
Dobrzyń nad Wisłą|52.638|19.319|73
Dobrzyniewo Duże|53.2|23.011|81
Dołhobyczów|50.586|24.036|75
Dolice|53.191|15.203|87
Dolne Przedmieście|49.833|19.041|83
Dolsk|51.982|17.063|86
Domanice|52.037|22.176|78
Domaniewice|52.006|19.803|74
Domaradz|49.787|21.946|80
Domaszowice (świętokrzyskie)|50.875|20.683|84
Domaszowice (opolskie)|51.043|17.889|79
Domecko|50.617|17.862|79
Dominowo|52.292|17.358|86
Dopiewo|52.357|16.676|86
Dorohusk|51.155|23.803|75
Doruchów|51.417|18.077|86
Drawno|53.22|15.759|87
Drawsko|52.854|16.031|86
Drawsko Pomorskie|53.531|15.81|87
Drelów|51.912|22.872|75
Drezdenko|52.838|15.831|76
Drobin|52.738|19.989|78
Drogomyśl|49.87|18.757|83
Drohiczyn|52.4|22.659|81
Drużbice|51.464|19.394|74
Drzetowo-Grabowo|53.449|14.579|87
Drzewica|51.451|20.477|74
Drzycim|53.505|18.309|73
Dubiecko|49.826|22.391|80
Dubienka|51.049|23.893|75
Duczki|52.363|21.29|78
Dukla|49.556|21.683|80
Duszniki|52.447|16.406|86
Duszniki-Zdrój|50.403|16.391|72
Dwikozy|50.736|21.789|84
Dydnia|49.686|22.172|80
Dygowo|54.13|15.72|87
Dynów|49.815|22.234|80
Dys|51.316|22.585|75
Dywity|53.838|20.478|85
Dziadkowice|52.564|22.917|81
Dziadowa Kłoda|51.235|17.709|72
Działdowo|53.24|20.17|85
Działoszyce|50.365|20.352|84
Działoszyn|51.117|18.865|74
Dziećmorowice|50.769|16.352|72
Dzięgielów|49.723|18.705|83
Dziekanów Leśny|52.352|20.851|78
Dziemiany|54.006|17.768|82
Dziergowice|50.242|18.286|79
Dzierzążnia|52.628|20.234|78
Dzierzgoń|53.922|19.347|82
Dzierzgowo|53.153|20.663|78
Dzierzkowice|50.96|22.066|75
Dzierżoniów|50.728|16.651|72
Dziewin|50.076|20.455|77
Dzików Stary|50.247|22.93|80
Dzikowiec|50.273|21.844|80
Dziwnów|54.028|14.767|87
Dźwierzuty|53.705|20.96|85
Dzwola|50.697|22.567|75
Elizówka|51.295|22.58|75
Fabianki|52.719|19.109|73
Fajsławice|51.096|22.963|75
Fałków|51.136|20.106|84
Filipów|54.18|22.621|81
Filipowice|50.156|19.566|77
Firlej|51.559|22.508|75
Fordon|53.148|18.17|73
Frampol|50.672|22.671|75
Fredropol|49.696|22.746|80
Frombork|54.358|19.68|85
Frydek|49.996|19.073|83
Frydman|49.449|20.23|77
Frydrychowice|49.905|19.419|77
Frysztak|49.842|21.609|80
Gąbin|52.398|19.735|78
Gać|50.027|22.359|80
Gądów Mały|51.119|16.986|72
Gądów-Popowice Południowe|51.127|16.97|72
Gaj|51.08|17.04|72
Gajowice|51.096|17.002|72
Galewice|51.345|18.258|74
Gałków Mały|51.726|19.714|74
Garbatka-Letnisko|51.483|21.611|78
Garbów|51.355|22.329|75
Garcz|54.348|18.102|82
Gardawice|50.117|18.8|83
Gardeja|53.611|18.947|82
Garwolin|51.897|21.615|78
Gąsawa|52.768|17.756|73
Gąsocin|52.738|20.712|78
Gaszowice|50.109|18.43|83
Gaworzyce|51.628|15.882|72
Gdów|49.908|20.199|77
Gidle|50.962|19.472|74
Giebułtów|50.146|19.879|77
Giedlarowa|50.227|22.406|80
Gielniów|51.401|20.481|78
Gierałtowice (śląskie)|50.225|18.734|83
Gierałtowice (małopolskie)|49.944|19.391|77
Gierłoż|54.081|21.496|85
Gierzwałd|53.541|20.089|85
Gietrzwałd|53.746|20.237|85
Gilowice (śląskie)|49.995|19.096|83
Gizałki|52.043|17.769|86
Giżycko|54.038|21.764|85
Glinojeck|52.82|20.292|78
Głogoczów|49.895|19.874|77
Głogów Małopolski|50.151|21.963|80
Głogówek|50.354|17.864|79
Główczyce|54.619|17.372|82
Głowno|51.965|19.716|74
Głubczyce|50.201|17.829|79
Głuchołazy|50.315|17.384|79
Głuchów (łódzkie)|51.779|20.077|74
Głuchów (podkarpackie)|50.082|22.271|80
Głuszyca|50.687|16.372|72
Głuszyca Górna|50.666|16.376|72
Gniazdów|50.596|19.111|83
Gniechowice|50.988|16.834|72
Gniew|53.836|18.823|82
Gniewino|54.717|18.017|82
Gniewkowo|52.895|18.408|73
Gnieżdżewo|54.747|18.379|82
Gnojnik|49.894|20.609|77
Gnojno|50.603|20.849|84
Goczałkowice Zdrój|49.945|18.969|83
Godów|49.925|18.478|83
Godzianów|51.897|20.036|74
Godziszka|49.713|19.076|83
Godziszów|50.749|22.498|75
Godziszów Pierwszy|50.758|22.484|75
Gogolin|50.492|18.02|79
Gołańcz|52.943|17.3|86
Golcowa|49.772|22.025|80
Golczewo|53.824|14.978|87
Gołdap|54.306|22.304|85
Goleniów|53.564|14.829|87
Goleszów|49.736|18.737|83
Golina (wielkopolskie)|52.243|18.093|86
Gołkowice|49.914|18.514|83
Golub-Dobrzyń|53.111|19.054|73
Gołuchów|51.85|17.931|86
Gołymin-Ośrodek|52.808|20.873|78
Gomunice|51.169|19.493|74
Goniądz|53.49|22.736|81
Góra (dolnośląskie)|51.666|16.535|72
Góra (śląskie)|49.98|19.105|83
Góra Kalwaria|51.977|21.215|78
Góra Świętej Małgorzaty|52.057|19.32|74
Goraj|50.722|22.667|75
Górażdże|50.529|18.01|79
Gorenice|50.208|19.62|77
Górki|49.644|22.043|80
Górki Wielkie|49.78|18.831|83
Gorlice|49.656|21.16|77
Gorliczyna|50.092|22.488|80
Górne Przedmieście|49.82|19.03|83
Górno (świętokrzyskie)|50.848|20.825|84
Górno (podkarpackie)|50.282|22.145|80
Górowo Iławeckie|54.286|20.489|85
Gorzków|50.948|23.013|75
Gorzkowice|51.215|19.596|74
Górzno (mazowieckie)|51.847|21.709|78
Górzno (kujawsko-pomorskie)|53.198|19.643|73
Gorzów Śląski|51.029|18.423|79
Górzyca|52.494|14.655|76
Gorzyce (podkarpackie)|50.667|21.84|80
Gorzyce (śląskie)|49.959|18.399|83
Gorzyce Wielkie|51.637|17.73|86
Gorzyczki|49.949|18.403|83
Gościcino|54.605|18.155|82
Gościeradów|50.869|22.005|75
Gościno|54.051|15.653|87
Gostycyn|53.49|17.81|73
Gostyń (wielkopolskie)|51.882|17.012|86
Gostyń (śląskie)|50.105|18.882|83
Gostynin|52.429|19.462|78
Goszczanów|51.792|18.506|74
Goszczyn|51.732|20.852|78
Gowarczów|51.278|20.438|84
Goworowo|52.901|21.556|78
Gózd|51.378|21.379|78
Gozdnica|51.436|15.099|76
Gozdowo|52.725|19.685|78
Grabica|51.48|19.531|74
Grabiszyn|51.094|16.978|72
Grabiszyn-Grabiszynek|51.094|16.982|72
Grabiszynek|51.087|16.986|72
Grabów|52.127|19.003|74
Grabów nad Prosną|51.506|18.119|86
Grabowiec|50.821|23.551|75
Grabownica Starzeńska|49.659|22.078|80
Grabowo Kościerskie|54.168|18.147|82
Grajewo|53.647|22.455|81
Granica|52.134|20.803|78
Granowo|52.222|16.529|86
Grębków|52.269|21.91|78
Grębocice|51.599|16.167|72
Gręboszów|50.245|20.777|77
Grębów|50.565|21.874|80
Gródek|53.503|18.356|73
Grodków|50.698|17.384|79
Grodziec (wielkopolskie)|52.039|18.06|86
Grodziec (śląskie)|49.803|18.869|83
Grodzisk Mazowiecki|52.104|20.634|78
Grodzisk Wielkopolski|52.228|16.365|86
Grodzisko Dolne|50.162|22.463|80
Grodzisko Górne|50.187|22.438|80
Grójec (mazowieckie)|51.863|20.868|78
Grojec (małopolskie)|50.09|19.557|77
Gromadka|51.361|15.765|72
Gromnik|49.838|20.961|77
Gronowo Elbląskie|54.086|19.306|85
Gronowo Górne|54.139|19.46|85
Grudki|53.095|23.668|81
Grudusk|53.058|20.625|78
Grunwaldzkie|49.816|19.056|83
Gruszów Wielki|50.192|21.031|77
Gruta|53.453|18.957|73
Grybów|49.624|20.948|77
Gryfice|53.916|15.2|87
Gryfino|53.252|14.488|87
Gryfów Śląski|51.031|15.42|72
Grzechynia|49.714|19.646|77
Grzegorzew|52.202|18.734|86
Grzegórzki|50.064|19.968|77
Grzęska|50.083|22.454|80
Grzmiąca|53.837|16.435|87
Grzybowa Góra|51.133|20.962|84
Grzybowo|54.159|15.486|87
Gubin|51.95|14.728|76
Guzów|52.116|20.337|78
Gwoźnica Górna|49.828|21.998|80
Gzy|52.74|20.944|78
Haczów|49.662|21.898|80
Hajnówka|52.743|23.581|81
Hałcnów|49.85|19.1|83
Halinów|52.229|21.355|78
Handzlówka|49.995|22.223|80
Hańsk|51.413|23.399|75
Harasiuki|50.475|22.473|80
Harbutowice|49.812|19.78|77
Hażlach|49.807|18.652|83
Hel|54.604|18.804|82
Henryków|50.653|17.01|72
Herby|50.753|18.888|83
Hornówek|52.286|20.808|78
Horodło|50.895|24.037|75
Horyniec-Zdrój|50.192|23.363|80
Hrubieszów|50.805|23.893|75
Huby|51.089|17.041|72
Humniska|49.675|22.054|80
Husów|49.98|22.286|80
Huta Stara B|50.738|19.133|83
Hyżne|49.918|22.181|80
Iława|53.596|19.568|85
Iłów|52.34|20.027|78
Iłowa|51.501|15.2|76
Iłowo -Osada|53.168|20.293|85
Iłża|51.163|21.24|78
Imielin|50.145|19.186|83
Imielno|50.586|20.448|84
Inowłódz|51.527|20.223|74
Ińsko|53.436|15.55|87
Inwałd|49.864|19.393|77
Istebna|49.563|18.906|83
Iwaniska|50.731|21.281|84
Iwierzyce|50.03|21.754|80
Iwkowa|49.817|20.59|77
Iwonicz-Zdrój|49.563|21.79|80
Izabelin|52.3|20.817|78
Izabelin C|52.299|20.804|78
Izbica|50.887|23.152|75
Izbica Kujawska|52.421|18.763|73
Izbicko|50.572|18.156|79
Izdebnik|49.872|19.768|77
Jabłoń|51.725|23.087|75
Jabłoń Dąbrowa|52.91|22.697|81
Jabłonica Polska|49.698|21.9|80
Jabłonka (podkarpackie)|49.694|22.116|80
Jabłonka (małopolskie)|49.48|19.694|77
Jabłonna (mazowieckie)|52.379|20.917|78
Jabłonna (lubelskie)|51.089|22.594|75
Jabłonna (wielkopolskie)|52.206|16.207|86
Jabłonna Lacka|52.477|22.442|78
Jabłonowo Pomorskie|53.391|19.155|73
Jadów|52.478|21.632|78
Jadowniki|49.959|20.644|77
Jadowniki Mokre|50.165|20.728|77
Jagiełła|50.095|22.573|80
Jagodno|51.052|17.059|72
Jakubów|52.22|21.68|78
Jakubowice Murowane|51.27|22.634|75
Janikowo|52.753|18.113|73
Janków Przygodzki|51.598|17.788|86
Jankowice|50.001|18.989|83
Jankowice Rybnickie|50.045|18.547|83
Janów|53.467|23.231|81
Janów Lubelski|50.707|22.41|75
Janów Podlaski|52.194|23.212|75
Janowice (małopolskie)|49.892|20.861|77
Janowice (śląskie)|49.885|19.094|83
Janowice Wielkie|50.876|15.923|72
Janowiec|51.324|21.889|75
Janowiec Wielkopolski|52.756|17.49|73
Januszkowice|50.392|18.137|79
Jaraczewo|51.969|17.297|86
Jarczów|50.424|23.586|75
Jarnołtów-Jerzmanowo|51.122|16.866|72
Jarocin (podkarpackie)|50.565|22.321|80
Jarocin (wielkopolskie)|51.973|17.503|86
Jarosław|50.016|22.678|80
Jaroszowice|49.863|19.52|77
Jaroszowiec|50.336|19.602|77
Jasień (małopolskie)|49.97|20.572|77
Jasień (lubuskie)|51.751|15.014|76
Jasienica (mazowieckie)|52.414|21.412|78
Jasienica (zachodniopomorskie)|53.592|14.542|87
Jasienica (małopolskie)|49.823|19.842|77
Jasienica (śląskie)|49.813|18.922|83
Jasienica Rosielna|49.751|21.942|80
Jasieniec|51.821|20.941|78
Jasionów|49.658|21.977|80
Jaśliska|49.442|21.808|80
Jasło|49.745|21.473|80
Jastarnia|54.698|18.677|82
Jastków|51.304|22.435|75
Jastrowie|53.42|16.818|86
Jastrząb (mazowieckie)|51.247|20.948|78
Jastrząb (śląskie)|50.67|19.182|83
Jastrzębia (mazowieckie)|51.497|21.237|78
Jastrzębia (małopolskie)|49.797|20.881|77
Jastrzębia Góra|54.831|18.313|82
Jawor|51.051|16.193|72
Jawornik (podkarpackie)|49.846|21.894|80
Jawornik (małopolskie)|49.856|19.893|77
Jawornik Polski|49.891|22.289|80
Jaworze|49.794|18.948|83
Jaworzyna Śląska|50.913|16.432|72
Jaworzynka|49.54|18.87|83
Jedlicze|49.717|21.649|80
Jedlina-Zdrój|50.72|16.346|72
Jedlińsk|51.514|21.116|78
Jedlnia-Letnisko|51.431|21.335|78
Jednorożec|53.141|21.052|78
Jędrzejów|50.639|20.305|84
Jedwabne|53.286|22.304|81
Jedwabno|53.53|20.727|85
Jejkowice|50.108|18.468|83
Jelcz|51.021|17.321|72
Jelcz Laskowice|51.021|17.316|72
Jeleśnia|49.642|19.327|83
Jemielnica|50.546|18.378|79
Jemielno|51.524|16.543|72
Jenin|52.696|15.098|76
Jerzmanowice|50.213|19.747|77
Jerzmanowo-Jarnołtów-Strachowice-Osiniec|51.123|16.863|72
Jeżewo|53.511|18.494|73
Jeziora Wielkie|52.53|18.268|73
Jeziorany|53.976|20.746|85
Jeziorzany|51.602|22.277|75
Jeżów|51.814|19.969|74
Jeżów Sudecki|50.935|15.743|72
Jeżowe|50.375|22.127|80
Jodłowa|49.872|21.279|80
Jodłówka (małopolskie)|49.993|20.548|77
Jodłówka (podkarpackie)|49.894|22.467|80
Jodłówka-Wałki|50.05|21.133|77
Joniec|52.601|20.582|78
Jonkowo|53.828|20.311|85
Jordanów|49.649|19.83|77
Jordanów Śląski|50.864|16.869|72
Józefosław|52.1|21.046|78
Józefów (mazowieckie)|52.194|20.696|78
Józefów (lubelskie)|50.481|23.054|75
Józefów nad Wisłą|51.042|21.83|75
Jugów|50.628|16.518|72
Juszczyn|49.693|19.691|77
Juszczyna|49.63|19.22|83
Jutrosin|51.65|17.17|86
Kabaty|52.13|21.081|78
Kaczory|53.103|16.882|86
Kaczyce|49.828|18.592|83
Kadzidło|53.234|21.465|78
Kalej|50.837|18.984|83
Kalety|50.563|18.893|83
Kaliska|53.905|18.219|82
Kalisz Pomorski|53.299|15.906|87
Kałuszyn|52.207|21.808|78
Kalwaria Zebrzydowska|49.868|19.677|77
Kamesznica|49.565|19.021|83
Kamień (podkarpackie)|50.341|22.135|80
Kamień (małopolskie)|50.012|19.585|77
Kamień Krajeński|53.534|17.52|73
Kamień Pomorski|53.968|14.773|87
Kamienica (małopolskie)|49.575|20.345|77
Kamienica (śląskie)|49.796|19.017|83
Kamienica (opolskie)|50.45|16.954|79
Kamienica Polska|50.671|19.123|83
Kamieniec|52.166|16.462|86
Kamieniec Wrocławski|51.072|17.182|72
Kamieniec Ząbkowicki|50.525|16.879|72
Kamienna Góra|50.783|16.03|72
Kamiennik|50.57|17.15|79
Kamieńsk|51.202|19.497|74
Kamionka|51.472|22.463|75
Kamionka Wielka|49.568|20.824|77
Kampinos|52.268|20.463|78
Kamyk|50.902|19.029|83
Kańczuga|49.983|22.412|80
Kaniów (świętokrzyskie)|50.986|20.664|84
Kaniów (śląskie)|49.943|19.051|83
Karczew|52.077|21.25|78
Karczmiska|51.23|21.982|75
Kargowa|52.071|15.861|76
Karlino|54.035|15.877|87
Karłowice|51.141|17.052|72
Karłowice-Różanka|51.137|17.043|72
Karnice|54.03|15.055|87
Karniewo|52.837|20.989|78
Karpackie|49.803|19.029|83
Karpacz|50.777|15.756|72
Karsin|53.908|17.921|82
Kartuzy|54.334|18.197|82
Kasina Wielka|49.73|20.136|77
Kaszów|50.039|19.719|77
Kąty Wrocławskie|51.031|16.768|72
Kawęczyn|51.909|18.531|86
Kawęczyn Nowy|51.886|20.247|74
Kazanów|51.276|21.467|78
Kazimierz Biskupi|52.311|18.166|86
Kazimierz Dolny|51.319|21.955|75
Kazimierza Wielka|50.266|20.494|84
Kaźmierz|52.513|16.584|86
Kcynia|52.992|17.488|73
Kępice|54.241|16.89|82
Kępie Żaleszańskie|50.64|21.881|80
Kępno|51.278|17.989|86
Kęsowo|53.559|17.716|73
Kętrzyn|54.077|21.375|85
Kęty|49.882|19.223|77
Kielanówka|50.026|21.929|80
Kiełczów|51.14|17.178|72
Kiełpin|52.358|20.862|78
Kiernozia|52.269|19.871|74
Kietrz|50.08|18.004|79
Kije|50.607|20.571|84
Kikół|52.91|19.12|73
Kisielice|53.609|19.264|85
Kiszkowo|52.589|17.266|86
Kłaj|49.992|20.299|77
Kłecko|52.632|17.431|86
Klecza Dolna|49.883|19.538|77
Kleczew|52.371|18.177|86
Kleczków|51.128|17.028|72
Klembów|52.407|21.332|78
Klenica|51.992|15.784|76
Kleszczele|52.573|23.325|81
Kleszczewo|52.334|17.172|86
Kleszczów|51.224|19.304|74
Klikuszowa|49.519|19.985|77
Klimontów (świętokrzyskie)|50.656|21.456|84
Klimontów (małopolskie)|50.228|20.32|77
Kłobuck|50.901|18.937|83
Kłoczew|51.721|21.965|75
Kłodawa (lubuskie)|52.786|15.215|76
Kłodawa (wielkopolskie)|52.254|18.914|86
Kłodzko|50.435|16.661|72
Kłomnice|50.922|19.357|83
Klonowa|51.419|18.418|74
Kluczbork|50.973|18.218|79
Klucze|50.336|19.562|77
Kluki|51.342|19.239|74
Kluszkowce|49.451|20.302|77
Klwów|51.534|20.636|78
Knurów|50.22|18.651|83
Knyszyn|53.314|22.92|81
Kobiernice|49.855|19.216|83
Kobierzyce|50.971|16.935|72
Kobiór|50.061|18.935|83
Kobyla Góra|51.379|17.838|86
Kobylanka (małopolskie)|49.669|21.223|77
Kobylanka (zachodniopomorskie)|53.345|14.871|87
Kobylin|51.716|17.227|86
Kobyłka|52.34|21.196|78
Kobylnica (pomorskie)|54.44|16.998|82
Kobylnica (wielkopolskie)|52.446|17.076|86
Kochanowice|50.705|18.749|83
Kocierzew Południowy|52.217|20.018|74
Kock|51.64|22.444|75
Koczała|53.904|17.065|82
Kodeń|51.912|23.603|75
Kokoszki|54.356|18.491|82
Kokotów|50.013|20.078|77
Kołaczkowo|52.217|17.624|86
Kołaczyce|49.807|21.434|80
Kołbaskowo|53.336|14.438|87
Kołbiel|52.064|21.482|78
Kolbudy|54.27|18.466|82
Kolbuszowa|50.244|21.776|80
Kołczygłowy|54.239|17.232|82
Koleczkowo|54.486|18.344|82
Kolno|53.411|21.929|81
Koło|52.2|18.639|86
Kolonia Opacz|52.179|20.901|78
Kolonowskie|50.653|18.385|79
Kolsko|51.961|15.96|76
Koluszki|51.739|19.82|74
Komańcza|49.339|22.062|80
Komarów-Osada|50.629|23.477|75
Komarówka Podlaska|51.803|22.944|75
Komorniki|52.339|16.811|86
Komorów|52.146|20.816|78
Komorowice Krakowskie|49.868|19.051|83
Komorowice Śląskie|49.849|19.027|83
Komprachcice|50.637|17.826|79
Konary|51.657|17.042|86
Kończyce|50.426|22.154|80
Kończyce Małe|49.858|18.63|83
Kończyce Wielkie|49.835|18.645|83
Koniaków|49.551|18.949|83
Koniecpol|50.775|19.689|83
Konieczkowa|49.842|21.928|80
Konopiska|50.727|19.008|83
Konotop|51.932|15.904|76
Końskie|51.192|20.406|84
Końskowola|51.409|22.052|75
Konstancin-Jeziorna|52.094|21.118|78
Konstantynów|52.207|23.085|75
Konstantynów Łódzki|51.748|19.326|74
Kopernika|49.818|19.014|83
Koprzywnica|50.593|21.584|84
Korbielów|49.568|19.35|83
Korczew|52.353|22.613|78
Korczyna|49.716|21.809|80
Korfantów|50.489|17.599|79
Kórnik|52.248|17.089|86
Kornowac|50.072|18.328|83
Koronowo|53.314|17.937|73
Korsze|54.17|21.139|85
Kortowo|53.757|20.456|85
Korytnica|52.414|21.849|78
Korzenna|49.686|20.844|77
Kosakowo|54.589|18.485|82
Kościan|52.088|16.649|86
Kościelec (wielkopolskie)|52.174|18.571|86
Kościelec (śląskie)|50.897|19.216|83
Kościelisko|49.291|19.889|77
Kościerzyna|54.122|17.981|82
Kosina|50.072|22.329|80
Kosów Lacki|52.595|22.147|78
Kostomłoty Drugie|50.927|20.565|84
Kostomłoty Pierwsze|50.923|20.595|84
Kostrzyn|52.398|17.228|86
Kostrzyn nad Odrą|52.587|14.65|76
Koszarawa|49.645|19.401|83
Koszęcin|50.634|18.841|83
Koszyce|49.972|20.942|77
Koszyce Wielkie|49.981|20.946|77
Kotla|51.745|16.036|72
Kotlin|51.919|17.648|86
Kotuń|52.176|22.068|78
Kowal|52.53|19.148|73
Kowala|51.325|21.07|78
Kowale (pomorskie)|54.31|18.561|82
Kowale (dolnośląskie)|51.132|17.101|72
Kowale Oleckie|54.164|22.417|85
Kowale-Popiele|51.131|17.102|72
Kowalewo Pomorskie|53.154|18.899|73
Kowary|50.793|15.836|72
Kowiesy|51.889|20.419|74
Kozanów|51.144|16.969|72
Koziegłowy|50.6|19.163|83
Kozielice|53.107|14.822|87
Kozienice|51.583|21.548|78
Koźle|50.336|18.143|79
Kozłów|50.484|20.025|77
Kozłowo|53.307|20.291|85
Koźmin Wielkopolski|51.827|17.454|86
Koźminek|51.799|18.339|86
Kozubszczyzna|51.223|22.427|75
Kożuchów|51.746|15.595|76
Kozy|49.848|19.149|83
Kraczkowa|50.038|22.168|80
Krajenka|53.298|16.991|86
Krakowiec-Górki Zachodnie|54.361|18.751|82
Kramarzówka|49.86|22.501|80
Kramsk|52.265|18.424|86
Krapkowice|50.475|17.965|79
Krasiczyn|49.776|22.653|80
Krasne (mazowieckie)|52.924|20.967|78
Krasne (podkarpackie)|50.056|22.086|80
Kraśniczyn|50.932|23.349|75
Kraśnik|50.924|22.227|75
Krasnobród|50.546|23.213|75
Krasnopol|54.116|23.205|81
Krasnosielc|53.034|21.157|78
Krasnystaw|50.985|23.174|75
Krasocin|50.889|20.119|84
Kraszewice|51.519|18.22|86
Krempna|49.511|21.5|80
Krobia|51.774|16.982|86
Kroczyce|50.562|19.57|83
Krokowa|54.779|18.162|82
Krościenko nad Dunajcem|49.441|20.426|77
Krościenko Wyżne|49.679|21.829|80
Krośnica|49.448|20.34|77
Krośnice|51.476|17.359|72
Krośniewice|52.256|19.17|74
Krosno (wielkopolskie)|52.224|16.833|86
Krosno Odrzańskie|52.055|15.099|76
Krotoszyn|51.699|17.437|86
Kruklanki|54.089|21.922|85
Krupski Młyn|50.573|18.623|83
Kruszwica|52.676|18.331|73
Krynica Morska|54.381|19.444|82
Krynica-Zdrój|49.422|20.959|77
Krynice|50.588|23.382|75
Krynki|53.264|23.773|81
Kryry|50.017|18.806|83
Kryspinów|50.044|19.798|77
Krzanowice|50.018|18.123|83
Krzczonów (małopolskie)|49.738|19.918|77
Krzczonów (lubelskie)|51.007|22.711|75
Krzęcin (zachodniopomorskie)|53.082|15.49|87
Krzęcin (małopolskie)|49.943|19.742|77
Krzeczów|49.989|20.488|77
Krzeczowice|49.989|22.464|80
Krzemienica|50.062|22.181|80
Krzemieniewo|51.859|16.834|86
Krzepice|50.971|18.729|83
Krzeszów (podkarpackie)|50.404|22.342|80
Krzeszów (dolnośląskie)|50.734|16.07|72
Krzeszów (małopolskie)|49.759|19.489|77
Krzeszowice|50.142|19.632|77
Krzeszyce|52.583|15.007|76
Krzyki|51.071|16.995|72
Krzyki-Partynice|51.064|17.002|72
Krzykosy|52.11|17.374|86
Krzymów|52.19|18.431|86
Krzynowłoga Mała|53.158|20.786|78
Krzyszkowice|49.883|19.923|77
Krzywaczka|49.894|19.832|77
Krzywcza|49.799|22.545|80
Krzywda|51.795|22.2|75
Krzywiń|51.963|16.82|86
Krzyż Wielkopolski|52.881|16.011|86
Krzyżanów|52.184|19.456|74
Krzyżanowice|49.982|18.268|83
Krzyżowa|49.592|19.345|83
Krzyżowice|49.985|18.673|83
Ksawerów|51.683|19.403|74
Książ Wielkopolski|52.062|17.24|86
Książenice|50.155|18.599|83
Książki|53.33|19.07|73
Księże|51.075|17.086|72
Księże Małe-Księże Wielkie|51.073|17.089|72
Księżomierz|50.909|21.99|75
Księżpol|50.423|22.735|75
Kuczbork-Osada|53.086|20.048|78
Kudowa-Zdrój|50.443|16.244|72
Kuków|49.733|19.485|77
Kunice|51.222|16.248|72
Kunice Żarskie|51.599|15.165|76
Kunów|50.962|21.281|84
Kup|50.807|17.884|79
Kurów|51.389|22.186|75
Kuryłówka|50.3|22.466|80
Kurzętnik|53.399|19.579|85
Kuślin|52.364|16.315|86
Kutno|52.231|19.364|74
Kuźnia Raciborska|50.201|18.311|83
Kuźnica|53.511|23.65|81
Kuźniki|51.125|16.951|72
Kwaczała|50.064|19.492|77
Kwidzyn|53.725|18.931|82
Kwilcz|52.555|16.086|86
Łabiszyn|52.952|17.92|73
Łabowa|49.528|20.855|77
Łabunie|50.655|23.366|75
Lachowice|49.716|19.475|77
Łąck|52.466|19.611|78
Łącko|49.558|20.436|77
Łączany|49.984|19.579|77
Łączna|51.002|20.797|84
Lądek|52.209|17.93|86
Lądek-Zdrój|50.344|16.879|72
Łąg|53.83|18.066|82
Łagiewniki|50.791|16.845|72
Łagów (świętokrzyskie)|50.775|21.084|84
Łagów (lubuskie)|52.334|15.298|76
Łagów (dolnośląskie)|51.158|15.044|72
Łajski|52.429|20.949|78
Łąka Prudnicka|50.311|17.528|79
Laliki|49.534|19.005|83
Łambinowice|50.539|17.561|79
Lanckorona|49.845|19.716|77
Łańcut|50.069|22.229|80
Łanięta|52.362|19.28|74
Łapanów|49.865|20.291|77
Łapczyca|49.96|20.384|77
Łapsze Niżne|49.398|20.243|77
Łapy|52.991|22.884|81
Lasek|49.509|19.981|77
Łasin|53.518|19.088|73
Łask|51.591|19.133|74
Łaskarzew|51.79|21.591|78
Laskowa|49.761|20.45|77
Łaszczów|50.533|23.726|75
Laszki|50.02|22.9|80
Latowicz|52.026|21.808|78
Łaziska (lubelskie)|51.142|21.879|75
Łaziska (śląskie)|49.936|18.447|83
Łaziska Górne|50.15|18.842|83
Łazy (mazowieckie)|52.084|20.874|78
Łazy (śląskie)|50.428|19.395|83
Łeba|54.761|17.555|82
Lębork|54.539|17.75|82
Lecka|49.879|22.014|80
Łęczna|51.301|22.881|75
Łęczyca|52.06|19.2|74
Łęczyce|54.594|17.859|82
Lędziny|50.143|19.131|83
Legnickie Pole|51.144|16.242|72
Łęgowo|54.226|18.643|82
Łęka Opatowska|51.212|18.107|86
Łękawica|49.722|19.265|83
Łęki|49.81|21.66|80
Łęki Dolne|49.974|21.247|80
Łęki Dukielskie|49.6|21.677|80
Łęki Górne|49.974|21.174|80
Łęki Szlacheckie|51.188|19.798|74
Łęknica|51.541|14.736|76
Lelkowo|54.325|20.225|85
Lelów|50.683|19.626|83
Leńcze|49.899|19.735|77
Lesko|49.47|22.33|80
Leśna (dolnośląskie)|51.024|15.264|72
Leśna (śląskie)|49.67|19.128|83
Leśna Podlaska|52.133|23.028|75
Leśnica (małopolskie)|49.401|20.06|77
Leśnica (opolskie)|50.431|18.187|79
Leśnica-Ratyń-Pustki|51.142|16.848|72
Leszczyny|49.799|19.063|83
Leszno (mazowieckie)|52.258|20.591|78
Lesznowola|52.091|20.935|78
Letnica|54.392|18.647|82
Łętownia (podkarpackie)|50.325|22.234|80
Łętownia (małopolskie)|49.697|19.871|77
Lewin Brzeski|50.749|17.617|79
Lewin Kłodzki|50.406|16.291|72
Leżajsk|50.263|22.419|80
Lgota Wielka|51.149|19.327|74
Libertów|49.972|19.895|77
Libiąż|50.104|19.316|77
Licheń Stary|52.312|18.355|86
Lidzbark|53.263|19.827|85
Lidzbark Warmiński|54.126|20.58|85
Ligota|49.899|18.951|83
Limanowa|49.706|20.422|77
Linia|54.451|17.935|82
Liniewo|54.077|18.227|82
Lipa Piotrowska|51.174|16.994|72
Lipce Reymontowskie|51.899|19.942|74
Lipiany|53.003|14.969|87
Lipie|51.013|18.797|83
Lipinki|49.673|21.293|77
Lipinki Łużyckie|51.64|14.999|76
Lipka|53.496|17.251|86
Lipkowo|54.001|22.562|85
Lipnica (podkarpackie)|50.289|21.888|80
Lipnica (pomorskie)|53.996|17.407|82
Lipnica Mała|49.515|19.635|77
Lipnica Wielka (małopolskie)|49.705|20.868|77
Lipnik (świętokrzyskie)|50.73|21.494|84
Lipnik (małopolskie)|49.789|20.085|77
Lipnik (śląskie)|49.823|19.075|83
Lipno (kujawsko-pomorskie)|52.844|19.179|73
Lipno (wielkopolskie)|51.917|16.567|86
Lipowa|49.676|19.094|83
Lipowiec Kościelny|53.105|20.176|78
Lipsk|53.733|23.402|81
Lipsko|51.16|21.649|78
Lipusz|54.098|17.785|82
Lisewo|53.296|18.687|73
Lisewo Malborskie|54.097|18.829|82
Lisia Góra|50.08|21.044|77
Lisków|51.833|18.398|86
Liszki|50.039|19.768|77
Liw|52.375|21.968|78
Lniano|53.528|18.213|73
Łobez|53.639|15.621|87
Łobodno|50.931|18.991|83
Łobżenica|53.262|17.256|86
Łochów|52.531|21.682|78
Łodygowice|49.73|19.139|83
Łomazy|51.904|23.177|75
Łomianki|52.334|20.886|78
Łoniów|50.564|21.526|84
Łopiennik Górny|51.041|23.018|75
Łopuszka Wielka|49.935|22.393|80
Łopuszna|49.473|20.13|77
Łopuszno|50.949|20.251|84
Łosice|52.211|22.718|78
Łosiów|50.791|17.566|79
Łososina Dolna|49.75|20.631|77
Łowicz|52.107|19.945|74
Lubaczów|50.157|23.123|80
Lubań|51.12|15.288|72
Lubanie|52.747|18.919|73
Lubartów|51.46|22.61|75
Lubasz|52.852|16.523|86
Lubawa|53.504|19.75|85
Lubawka|50.705|16.0|72
Lubenia|49.931|21.927|80
Lubiana|54.114|17.87|82
Łubianka|53.139|18.481|73
Lubichowo|53.851|18.399|82
Lubicz Dolny|53.032|18.746|73
Lubicz Górny|53.027|18.771|73
Lubień|49.719|19.978|77
Lubień Kujawski|52.406|19.164|73
Lubiewo|53.465|18.03|73
Lubiszyn|52.781|14.948|76
Lublewo Gdańskie|54.285|18.504|82
Lubliniec|50.669|18.684|83
Łubniany|50.786|18.001|79
Łubnice (świętokrzyskie)|50.412|21.15|84
Łubnice (łódzkie)|51.164|18.291|74
Lubniewice|52.516|15.25|76
Lubochnia|51.608|20.054|74
Lubomia|50.04|18.308|83
Lubomierz (małopolskie)|49.609|20.202|77
Lubomierz (dolnośląskie)|51.013|15.51|72
Lubomino|54.067|20.24|85
Luboń|52.347|16.893|86
Lubowidz|53.119|19.846|78
Łubowo (zachodniopomorskie)|53.586|16.392|87
Łubowo (wielkopolskie)|52.512|17.453|86
Lubraniec|52.542|18.833|73
Lubrza (lubuskie)|52.304|15.443|76
Lubrza (opolskie)|50.336|17.626|79
Lubsko|51.785|14.972|76
Lubsza|50.916|17.522|79
Lubycza Królewska|50.341|23.519|75
Łucka|51.436|22.636|75
Ludwikowice Kłodzkie|50.625|16.461|72
Ludwin|51.346|22.906|75
Ludźmierz|49.467|19.983|77
Łuków|51.929|22.38|75
Łukowa (lubelskie)|50.374|22.943|75
Łukowa (małopolskie)|50.093|20.975|77
Łukowica|49.611|20.483|77
Luszowice|50.174|19.404|77
Lutocin|52.982|19.767|78
Lutomiersk|51.754|19.211|74
Lutoryż|49.967|21.912|80
Lutowiska|49.253|22.693|80
Lututów|51.37|18.435|74
Luzino|54.566|18.109|82
Łużna|49.713|21.046|77
Lwówek|52.448|16.181|86
Lwówek Śląski|51.111|15.586|72
Łyse|53.364|21.565|78
Lyski|50.12|18.391|83
Łysomice|53.086|18.62|73
Łyszkowice|51.986|19.907|74
Maciejowice|51.692|21.553|78
Majdan Królewski|50.379|21.746|80
Maków|51.947|20.052|74
Maków Mazowiecki|52.865|21.101|78
Maków Podhalański|49.73|19.677|77
Mała Wieś|52.458|20.102|78
Malanów|51.954|18.391|86
Malczyce|51.22|16.494|72
Małdyty|53.92|19.744|85
Malec|49.921|19.245|77
Małkinia Górna|52.692|22.028|78
Małogoszcz|50.812|20.264|84
Małomice|51.556|15.45|76
Malta|52.604|15.029|76
Mały Płock|53.304|22.028|81
Manasterz|49.935|22.346|80
Maniowy|49.46|20.265|77
Marciszów|50.845|16.021|72
Margonin|52.973|17.095|86
Marianowo|53.383|15.266|87
Marki|52.321|21.105|78
Markłowice|50.017|18.521|83
Markowa|50.026|22.332|80
Markuszów|51.375|22.258|75
Marszowice|51.172|16.884|72
Maślice|51.158|16.927|72
Maślice Małe|51.149|16.942|72
Maślice Wielkie|51.163|16.928|72
Masłów|50.901|20.723|84
Maszewo (zachodniopomorskie)|53.496|15.062|87
Maszewo (lubuskie)|52.069|14.906|76
Maszewo Duże|52.58|19.629|78
Maszkienice|49.989|20.687|77
Matarnia|54.386|18.473|82
Mazańcowice|49.858|18.977|83
Mędrzechów|50.282|20.947|77
Medyka|49.805|22.922|80
Mełgiew|51.225|22.784|75
Meszna|49.746|19.056|83
Mętków|50.053|19.375|77
Miączyn|50.738|23.501|75
Miasteczko Krajeńskie|53.098|17.005|86
Miasteczko Śląskie|50.503|18.939|83
Miastko|54.003|16.983|82
Miastków Kościelny|51.884|21.825|78
Michałów (lubelskie)|50.737|23.023|75
Michałów (świętokrzyskie)|50.495|20.462|84
Michałów-Reginów|52.417|20.966|78
Michałowice (mazowieckie)|52.174|20.881|78
Michałowice (małopolskie)|50.159|19.98|77
Michałowo (podlaskie)|53.035|23.61|81
Michalowo (warmińsko-mazurskie)|53.726|19.372|85
Michów|51.526|22.314|75
Miechów|50.356|20.028|77
Miechów Charsznica|50.396|19.95|77
Miedziana Góra|50.937|20.551|84
Miedzichowo|52.376|15.959|86
Miedzna (mazowieckie)|52.468|22.089|78
Miedźna (śląskie)|49.982|19.049|83
Miedzno|50.97|18.981|83
Międzybórz|51.396|17.666|72
Międzybrodzie Bialskie|49.787|19.197|83
Międzychód|52.599|15.897|86
Międzylesie (lubuskie)|52.145|15.383|76
Międzylesie (dolnośląskie)|50.148|16.667|72
Międzyrzec Podlaski|51.986|22.782|75
Międzyrzecz|52.445|15.578|76
Międzyrzecze Dolne|49.855|18.954|83
Międzyrzecze Górne|49.844|18.942|83
Międzyzdroje|53.929|14.451|87
Miejsce Piastowe|49.634|21.787|80
Miejska Górka|51.656|16.958|86
Miękinia (dolnośląskie)|51.188|16.736|72
Miękinia (małopolskie)|50.156|19.609|77
Mieleszyn|52.669|17.498|86
Mielno|54.261|16.062|87
Mieroszów|50.666|16.189|72
Mierzęcice|50.445|19.129|83
Mierzyn|53.43|14.465|87
Mieścisko|52.744|17.332|86
Mieszka I|49.827|19.027|83
Mieszkowice|52.787|14.493|87
Miętne|51.921|21.575|78
Mikołajki|53.803|21.57|85
Mikołajki Pomorskie|53.851|19.166|82
Mikołów|50.171|18.904|83
Mikstat|51.532|17.974|86
Mikuszowice|49.781|19.053|83
Mikuszowice Krakowskie|49.789|19.076|83
Miłakowo|54.009|20.071|85
Milanów|51.704|22.888|75
Milanówek|52.119|20.672|78
Milejczyce|52.52|23.132|81
Milejów|51.232|22.924|75
Milicz|51.528|17.271|72
Miłkowice|51.256|16.072|72
Miłomłyn|53.764|19.838|85
Miłoradz|54.014|18.918|82
Miłosław|52.203|17.49|86
Milówka|49.555|19.091|83
Mińsk Mazowiecki|52.179|21.573|78
Mircze|50.652|23.896|75
Mirków|51.161|17.17|72
Mirocin|50.042|22.556|80
Mirosławiec|53.341|16.088|87
Mirów|51.197|21.033|78
Mirsk|50.971|15.386|72
Mirzec|51.135|21.057|84
Mława|53.113|20.384|78
Młodzieszyn|52.299|20.2|78
Młynary|54.187|19.721|85
Młynarze|52.954|21.411|78
Młyniska|54.377|18.634|82
Mnich|49.889|18.807|83
Mników|50.06|19.726|77
Mniów|51.012|20.484|84
Mniszków|51.37|20.039|74
Mochowo|52.766|19.556|78
Modliborzyce|50.754|22.329|75
Modlnica|50.13|19.865|77
Modlniczka|50.117|19.855|77
Mogielnica|51.694|20.722|78
Mogilany|49.939|19.89|77
Mogilno|52.658|17.956|73
Mokobody|52.265|22.112|78
Mokotów|52.193|21.035|78
Mokrsko|51.179|18.489|74
Mońki|53.405|22.798|81
Morąg|53.917|19.926|85
Morawica|50.747|20.618|84
Mordy|52.212|22.517|78
Moryń|52.858|14.393|87
Mosina|52.245|16.847|86
Mosty (pomorskie)|54.612|18.496|82
Mosty (zachodniopomorskie)|53.548|14.956|87
Moszczanka|50.3|17.491|79
Moszczenica (małopolskie)|49.737|21.092|77
Moszczenica (łódzkie)|51.503|19.72|74
Mrągowo|53.864|21.305|85
Mrocza|53.243|17.604|73
Mrozów|51.188|16.788|72
Mrozy (mazowieckie)|52.166|21.803|78
Mrzezino|54.654|18.43|82
Mrzeżyno|54.144|15.291|87
Mstów|50.83|19.285|83
Mszana|49.969|18.528|83
Mszana Dolna|49.674|20.08|77
Mszana Górna|49.662|20.097|77
Mszczonów|51.974|20.521|78
Muchobór Mały|51.109|16.969|72
Muchobór Wielki|51.097|16.945|72
Murcki|50.2|19.044|83
Murów|50.863|17.946|79
Murowana Goślina|52.575|17.009|86
Murzasichle|49.302|20.04|77
Muszyna|49.357|20.897|77
Mykanów|50.924|19.201|83
Mysiadło|52.102|21.019|78
Myślachowice|50.185|19.481|77
Mysłakowice|50.841|15.779|72
Myślenice|49.834|19.938|77
Myślibórz|52.924|14.868|87
Myszków|50.575|19.325|83
Myszyniec|53.381|21.35|78
Nadarzyn|52.094|20.808|78
Nadodrze|51.125|17.031|72
Nagłowice|50.678|20.107|84
Nakło (opolskie)|50.58|18.118|79
Nakło (śląskie)|50.437|18.911|83
Nakło nad Notecią|53.142|17.602|73
Nałęczów|51.286|22.215|75
Namysłów|51.076|17.723|79
Naprawa|49.647|19.879|77
Narew|52.914|23.52|81
Narol|50.349|23.327|80
Naruszewo|52.527|20.352|78
Nasielsk|52.589|20.806|78
Nawojowa|49.567|20.739|77
Nędza|50.161|18.311|83
Nekla|52.365|17.413|86
Neuhof|54.116|20.544|85
Nidek|49.905|19.325|77
Nidzica|53.361|20.427|85
Niebieszczany|49.503|22.157|80
Niebocko|49.678|22.105|80
Nieborów|52.078|20.069|74
Niebylec|49.857|21.903|80
Niechanowo|52.465|17.678|86
Niechobrz|49.995|21.878|80
Niedobczyce|50.065|18.495|83
Niedomice|50.107|20.895|77
Niedrzwica Duża|51.115|22.389|75
Niedzica|49.41|20.303|77
Niedźwiada (lubelskie)|51.544|22.691|75
Niedźwiada (podkarpackie)|49.989|21.522|80
Niedźwiedź|49.621|20.078|77
Niegowonice|50.389|19.423|83
Nielisz|50.801|23.045|75
Niemce|51.362|22.639|75
Niemcza|50.72|16.836|72
Niemodlin|50.642|17.619|79
Nienadowa|49.829|22.427|80
Niepołomice|50.041|20.223|77
Nieporęt|52.432|21.032|78
Nieszawa|52.835|18.899|73
Nisko|50.52|22.14|80
Niwiska|50.225|21.63|80
Nowa Dęba|50.43|21.751|80
Nowa Góra|50.173|19.591|77
Nowa Ruda|50.58|16.502|72
Nowa Sarzyna|50.321|22.345|80
Nowa Słupia|50.864|21.09|84
Nowa Sól|51.803|15.717|76
Nowa Wieś|49.907|19.216|77
Nowa Wieś Lęborska|54.559|17.728|82
Nowa Wieś Wielka|52.972|18.09|73
Nowa Wola|52.093|20.972|78
Nowe|53.649|18.727|73
Nowe Brzesko|50.132|20.377|77
Nowe Grocholice|52.159|20.911|78
Nowe Lipiny|52.358|21.271|78
Nowe Miasteczko|51.691|15.732|76
Nowe Miasto|52.657|20.628|78
Nowe Miasto Lubawskie|53.421|19.595|85
Nowe Miasto nad Pilicą|51.618|20.576|78
Nowe Miasto nad Wartą|52.09|17.411|86
Nowe Ostrowy|52.303|19.192|74
Nowe Sioło|50.232|23.159|80
Nowe Skalmierzyce|51.71|17.993|86
Nowe Warpno|53.723|14.29|87
Nowodwór|51.639|22.102|75
Nowogard|53.674|15.116|87
Nowogród|53.227|21.882|81
Nowogród Bobrzański|51.799|15.235|76
Nowogródek Pomorski|52.911|15.029|87
Nowogrodziec|51.195|15.399|72
Nowosielce|50.057|22.411|80
Nowosielce-Gniewosz|49.568|22.069|80
Nowy Duninów|52.583|19.48|78
Nowy Dwór|51.115|16.956|72
Nowy Dwór Gdański|54.213|19.118|82
Nowy Dwór Mazowiecki|52.43|20.717|78
Nowy Korczyn|50.301|20.808|84
Nowy Port|54.402|18.668|82
Nowy Staw|54.136|19.009|82
Nowy Tomyśl|52.319|16.128|86
Nowy Wiśnicz|49.915|20.461|77
Nowy Żmigród|49.604|21.524|80
Nozdrzec|49.773|22.199|80
Nur|52.668|22.322|78
Nurzec-Stacja|52.462|23.086|81
Nysa|50.474|17.334|79
Obora|51.418|16.137|72
Oborniki|52.647|16.814|86
Oborniki Śląskie|51.301|16.915|72
Obrazów|50.693|21.65|84
Obrowo|52.971|18.879|73
Obryte|52.716|21.249|78
Obrzycko|52.703|16.528|86
Obsza|50.315|22.957|75
Ochaby|49.843|18.769|83
Ochla|51.879|15.471|76
Ochojno|49.953|19.975|77
Ochota|52.221|20.985|78
Ochotnica Dolna|49.527|20.343|77
Ochotnica Górna|49.509|20.243|77
Odolanów|51.574|17.674|86
Odrzechowa|49.545|21.976|80
Odrzykoń|49.741|21.741|80
Odrzywół|51.52|20.556|78
Ogrodzieniec|50.452|19.52|83
Ojrzeń|52.766|20.543|78
Okocim|49.949|20.602|77
Okonek|53.536|16.852|86
Oksa|50.729|20.101|84
Oława|50.947|17.293|72
Ołbin|51.121|17.053|72
Olecko|54.034|22.507|85
Oleśnica (świętokrzyskie)|50.454|21.065|84
Oleśnica (dolnośląskie)|51.213|17.39|72
Olesno (małopolskie)|50.202|20.926|77
Olesno (opolskie)|50.877|18.421|79
Oleszyce|50.167|23.035|80
Oliwa|54.407|18.554|82
Olkusz|50.281|19.565|77
Ołpiny|49.807|21.205|77
Olszana|49.567|20.521|77
Olszanica (podkarpackie)|49.477|22.444|80
Olszanica (dolnośląskie)|51.207|15.8|72
Olszanka|50.795|17.479|79
Olszówka (małopolskie)|49.615|20.029|77
Olszówka (wielkopolskie)|52.19|18.863|86
Olsztyn (śląskie)|50.752|19.267|83
Olsztynek|53.584|20.285|85
Olszyna|51.067|15.372|72
Olszynka|54.337|18.667|82
Ołtaszyn|51.062|17.029|72
Olza|49.954|18.339|83
Opalenica|52.309|16.413|86
Opatów (świętokrzyskie)|50.801|21.425|84
Opatów (wielkopolskie)|51.215|18.146|86
Opatów (śląskie)|50.956|18.819|83
Opatówek|51.74|18.217|86
Opatowiec|50.243|20.723|84
Opinogóra Górna|52.906|20.718|78
Opoczno|51.376|20.278|74
Opole Lubelskie|51.148|21.969|75
Oporów|52.264|19.564|74
Orchowo|52.509|18.016|86
Orla|52.705|23.332|81
Orle|54.64|18.171|82
Orły|49.871|22.803|80
Orneta|54.115|20.133|85
Ornontowice|50.194|18.754|83
Orońsko|51.313|20.991|78
Orunia Górna-Gdańsk Południe|54.325|18.616|82
Orunia-Św. Wojciech-Lipce|54.315|18.637|82
Orzech|50.427|18.923|83
Orzechówka|49.731|21.945|80
Orzesze|50.156|18.779|83
Orzysz|53.81|21.948|85
Osie|53.599|18.344|73
Osięciny|52.629|18.722|73
Osieck|51.967|21.419|78
Osieczany|49.843|19.982|77
Osieczna|51.904|16.679|86
Osiedle Henrykowskie|51.09|17.053|72
Osiedle Kosmonautów|51.128|16.962|72
Osiedle-Nowiny|50.818|20.541|84
Osiedle Powstańców Śląskich|51.093|17.021|72
Osiek (świętokrzyskie)|50.52|21.442|84
Osiek (pomorskie)|53.722|18.491|82
Osiek (kujawsko-pomorskie)|52.926|18.808|73
Osiek (dolnośląskie)|51.367|16.234|72
Osiek (małopolskie)|50.244|19.6|77
Osiek Jasielski|49.638|21.488|80
Osiek Mały|52.276|18.602|86
Osiek nad Notecią|53.12|17.291|86
Osielec|49.681|19.782|77
Osielsko|53.185|18.084|73
Osina|53.605|15.012|87
Osjaków|51.289|18.792|74
Ośno Lubuskie|52.454|14.875|76
Osobnica|49.709|21.402|80
Osobowice-Rędzin|51.167|16.983|72
Osowa|54.431|18.467|82
Ostaszewo|54.213|18.951|82
Ostrężnica|50.193|19.571|77
Ostróda|53.697|19.965|85
Ostroróg|52.627|16.45|86
Ostroszowice|50.646|16.64|72
Ostrów (podkarpackie)|50.098|21.593|80
Ostrów Lubelski|51.494|22.853|75
Ostrów Mazowiecka|52.802|21.895|78
Ostrówek (mazowieckie)|52.553|21.76|78
Ostrówek (lubelskie)|51.581|22.612|75
Ostrowite (kujawsko-pomorskie)|53.069|19.293|73
Ostrowite (wielkopolskie)|52.382|18.045|86
Ostrowsko|49.476|20.101|77
Ostrowy|52.304|19.166|74
Ostrowy nad Okszą|50.978|19.054|83
Ostrzeszów|51.426|17.934|86
Oświęcim|50.034|19.21|77
Otmuchów|50.466|17.173|79
Otrębusy|52.128|20.761|78
Otwock|52.106|21.261|78
Otyń|51.848|15.711|76
Owczarnia|52.111|20.705|78
Ożarów (świętokrzyskie)|50.888|21.667|84
Ożarów (łódzkie)|51.145|18.511|74
Ożarów Mazowiecki|52.21|20.797|78
Ożarowice|50.462|19.043|83
Ozimek|50.679|18.214|79
Ozorków|51.963|19.291|74
Pacanów|50.4|21.041|84
Pacyna|52.303|19.71|78
Paczków|50.464|17.007|79
Padew Narodowa|50.439|21.501|80
Pajęczno|51.144|18.996|74
Pakość|52.802|18.085|73
Pakosław|51.614|17.058|86
Pakosławice|50.545|17.366|79
Palcza|49.805|19.744|77
Pamiątkowo|52.553|16.681|86
Paniówki|50.231|18.781|83
Panki|50.883|18.752|83
Pantalowice|49.952|22.436|80
Paprotnia (mazowieckie)|52.301|22.468|78
Paradyż|51.306|20.114|74
Parchowo|54.207|17.668|82
Parczew|51.64|22.901|75
Partynice|51.068|17.014|72
Parysów|51.976|21.68|78
Parzęczew|51.949|19.206|74
Pasłęk|54.062|19.659|85
Pasym|53.651|20.792|85
Paszowice|51.011|16.153|72
Pątnów|51.144|18.617|74
Pawlikowice|49.953|20.055|77
Pawłosiów|49.995|22.648|80
Pawłów|50.962|21.121|84
Pawłowice|49.961|18.718|83
Pawłowice-Kłokoczyce|51.165|17.098|72
Pawłowiczki|50.247|18.049|79
Pawonków|50.695|18.581|83
Pcim|49.752|19.971|77
Pecna|52.183|16.8|86
Pęczniew|51.804|18.723|74
Pełczyce|53.044|15.304|87
Pelplin|53.928|18.698|82
Pępowo|51.766|17.127|86
Perlejewo|52.567|22.565|81
Perzów|51.276|17.81|86
Pewel Ślemieńska|49.69|19.334|83
Pewel Wielka|49.675|19.375|83
Piaseczno|52.081|21.024|78
Piasek|50.011|18.948|83
Piaski (lubelskie)|51.139|22.849|75
Piaski (wielkopolskie)|51.885|17.073|86
Piastów|52.184|20.84|78
Piastowskie|49.823|19.024|83
Piątek|52.069|19.48|74
Piątnica|53.197|22.096|81
Piechowice|50.85|15.599|72
Piecki|53.758|21.339|85
Piecki-Migowo|54.357|18.582|82
Piekary|50.025|19.796|77
Piekielnik|49.477|19.768|77
Piekoszów|50.88|20.464|84
Pielgrzymowice|49.905|18.649|83
Pieniężno|54.236|20.128|85
Pieńsk|51.249|15.047|72
Pierściec|49.833|18.814|83
Pierzchnica|50.698|20.755|84
Pieszyce|50.713|16.582|72
Pietrowice Wielkie|50.085|18.091|83
Pietrzykowice|49.696|19.16|83
Pilawa|51.959|21.531|78
Piława Górna|50.684|16.744|72
Pilchowice|50.217|18.561|83
Pilchowo|53.496|14.48|87
Pilczyce|51.137|16.958|72
Pilczyce-Kozanów-Popowice Północne|51.131|16.977|72
Pilica|50.468|19.657|83
Pilzno|49.979|21.292|80
Pińczów|50.521|20.526|84
Pionki|51.476|21.45|78
Piotrków Kujawski|52.551|18.499|73
Pisarzowice (dolnośląskie)|51.145|15.231|72
Pisarzowice (śląskie)|49.884|19.146|83
Piskorowice|50.236|22.529|80
Pisz|53.627|21.813|85
Piszczac|51.981|23.377|75
Piwniczna-Zdrój|49.441|20.714|77
Plac Grunwaldzki|51.112|17.06|72
Pławno|50.978|19.455|74
Płaza|50.1|19.465|77
Pleśna|49.926|20.945|77
Pleszew|51.896|17.785|86
Plewiska|52.367|16.81|86
Płoniawy-Bramura|52.978|21.072|78
Płońsk|52.623|20.376|78
Płoty|53.802|15.267|87
Płużnica|53.297|18.777|73
Pniewy (mazowieckie)|51.915|20.746|78
Pniewy (wielkopolskie)|52.509|16.257|86
Pobiedziska|52.478|17.288|86
Pobierowo|54.061|14.933|87
Poddębice|51.893|18.957|74
Podebłocie|51.64|21.744|78
Podedwórze|51.688|23.2|75
Podegrodzie|49.577|20.589|77
Podgórzyn|50.833|15.682|72
Podjuchy|53.362|14.6|87
Podkowa Leśna|52.122|20.727|78
Podłęże|50.015|20.168|77
Podwilk|49.548|19.739|77
Pogórska Wola|50.019|21.158|77
Pogórze (pomorskie)|54.564|18.482|82
Pogórze (śląskie)|49.8|18.843|83
Pogorzela|51.822|17.23|86
Pogorzyce|50.102|19.422|77
Pogrzebień|50.067|18.299|83
Pogwizdów|49.804|18.601|83
Pokój|50.903|17.838|79
Pokrówka|51.095|23.463|75
Pokrzywnica|52.621|21.019|78
Połajewo|52.799|16.733|86
Polańczyk|49.37|22.421|80
Polanica-Zdrój|50.404|16.513|72
Połaniec|50.433|21.281|84
Polanka Wielka|49.985|19.326|77
Polanów|54.119|16.685|87
Polanowice-Poświętne-Ligota|51.16|17.039|72
Połczyn-Zdrój|53.764|16.096|87
Police|53.552|14.572|87
Policzna|51.455|21.627|78
Polkowice|51.504|16.073|72
Połomia (podkarpackie)|49.905|21.892|80
Połomia (śląskie)|49.992|18.551|83
Polska Cerekiew|50.228|18.127|79
Polskich Skrzydeł|49.812|18.999|83
Pomiechówek|52.471|20.729|78
Poniatowa|51.18|22.131|75
Poniec|51.763|16.809|86
Ponikiew|49.833|19.466|77
Popielów|50.826|17.744|79
Popów|51.04|18.931|83
Porąbka|49.817|19.218|83
Porąbka Uszewska|49.943|20.691|77
Poraj|50.678|19.215|83
Poraż|49.486|22.225|80
Poręba (małopolskie)|49.796|20.017|77
Poręba (śląskie)|50.488|19.339|83
Poręba Spytkowska|49.94|20.554|77
Poręba Wielka|50.011|19.284|77
Poronin|49.338|20.003|77
Poświętne (mazowieckie)|52.33|21.421|78
Poświętne (łódzkie)|51.532|20.365|74
Poświętne (dolnośląskie)|51.157|17.029|72
Potęgowo|54.483|17.486|82
Potok Górny|50.385|22.562|75
Potok Wielki|50.791|22.216|75
Potok Złoty|50.707|19.431|83
Potworów|51.509|20.722|78
Powidz|52.414|17.919|86
Powstańców Śląskich Wschód|51.092|17.025|72
Powstańców Śląskich Zachód-Centrum Południow|51.096|17.018|72
Pozezdrze|54.141|21.86|85
Prabuty|53.755|19.205|82
Pracze Odrzańskie-Janówek|51.188|16.908|72
Praga Północ|52.254|21.035|78
Praga Południe|52.244|21.085|78
Praszka|51.054|18.453|79
Prażmów|51.94|20.955|78
Prochowice|51.273|16.365|72
Promna|51.68|20.959|78
Prostki|53.699|22.432|85
Prószków|50.577|17.871|79
Proszowice|50.193|20.289|77
Pruchna|49.865|18.682|83
Pruchnik|49.906|22.516|80
Prudnik|50.321|17.575|79
Prusice|51.371|16.96|72
Pruszcz|53.33|18.199|73
Pruszcz Gdański|54.262|18.636|82
Przasnysz|53.019|20.88|78
Przechlewo|53.798|17.252|82
Przecieszyn|49.978|19.17|77
Przeciszów|50.006|19.376|77
Przecław (podkarpackie)|50.193|21.48|80
Przecław (zachodniopomorskie)|53.374|14.473|87
Przedbórz|51.088|19.874|74
Przedecz|52.334|18.899|86
Przedmieście Dubieckie|49.837|22.372|80
Przedmieście Oławskie|51.102|17.048|72
Przedmieście Świdnickie|51.101|17.035|72
Przędzel|50.495|22.219|80
Przeginia|50.238|19.689|77
Przelewice|53.104|15.076|87
Przemęt|52.008|16.301|86
Przemków|51.525|15.794|72
Przeróbka|54.367|18.683|82
Przesmyki|52.268|22.584|78
Przeworno|50.686|17.166|72
Przeworsk|50.059|22.494|80
Przewóz|51.481|14.952|76
Przodkowo|54.38|18.288|82
Przybiernów|53.758|14.785|87
Przyborów (małopolskie)|50.03|20.663|77
Przyborów (lubuskie)|51.8|15.769|76
Przyborów (śląskie)|49.621|19.387|83
Przybyszówka|50.048|21.926|80
Przygodzice|51.592|17.824|86
Przykona|51.982|18.612|86
Przyłęk|51.309|21.747|78
Przymorze Małe|54.41|18.578|82
Przymorze Wielkie|54.412|18.598|82
Przyrów|50.801|19.528|83
Przysietnica|49.73|22.053|80
Przystajń|50.885|18.692|83
Przysucha|51.359|20.629|78
Przyszowice|50.248|18.746|83
Przytkowice|49.918|19.686|77
Przytoczna|52.578|15.679|76
Przytoczno|51.62|22.271|75
Przytyk|51.466|20.906|78
Przywidz|54.195|18.321|82
Psary (dolnośląskie)|51.187|17.032|72
Psary (śląskie)|50.615|18.97|83
Psary (małopolskie)|50.172|19.53|77
Psie Pole|51.146|17.035|72
Psie Pole Południe-Kiełczów|51.148|17.127|72
Psie Pole Zawidawie|51.148|17.114|72
Pszczew|52.477|15.782|76
Pszczółki|54.173|18.698|82
Pszczyna|49.98|18.954|83
Pszów|50.04|18.395|83
Puchaczów|51.31|22.974|75
Puck|54.718|18.408|82
Pułtusk|52.703|21.083|78
Puńców|49.718|18.662|83
Puńsk|54.251|23.181|81
Purda|53.708|20.707|85
Puszcza Mariańska|51.979|20.35|78
Puszczykowo|52.286|16.849|86
Pyrzyce|53.146|14.893|87
Pyskowice|50.4|18.633|83
Pysznica|50.57|22.129|80
Pyzdry|52.171|17.69|86
Raba Wyżna|49.567|19.88|77
Rąbino|53.866|15.945|87
Rabka-Zdrój|49.609|19.967|77
Rachanie|50.538|23.547|75
Raciąż|52.782|20.118|78
Raciążek|52.856|18.813|73
Racławice (podkarpackie)|50.514|22.166|80
Racławice (małopolskie)|50.193|19.677|77
Racławice Śląskie|50.312|17.775|79
Raczki|53.987|22.785|81
Rączna|50.01|19.768|77
Radecznica|50.752|22.83|75
Radgoszcz|50.206|21.113|77
Radków|50.504|16.401|72
Radlin|50.05|18.476|83
Radłów|50.084|20.85|77
Radocza|49.918|19.475|77
Radomin|53.087|19.194|73
Radomsko|51.067|19.445|74
Radomyśl|50.681|21.944|80
Radomyśl Wielki|50.197|21.277|80
Radostowice|50.003|18.881|83
Radoszyce|51.074|20.258|84
Radowo Małe|53.666|15.448|87
Radwanice (dolnośląskie)|51.571|15.948|72
Radymno|49.947|22.824|80
Radzanów (mazowieckie)|52.942|20.092|78
Radzanowo|52.573|19.891|78
Radziechowy|49.647|19.131|83
Radziejów|52.625|18.528|73
Radziejowice|52.008|20.548|78
Radziłów|53.41|22.41|81
Radzionków|50.4|18.902|83
Radziszów|49.935|19.815|77
Radzymin|52.416|21.184|78
Radzyń Chełmiński|53.385|18.937|73
Radzyń Podlaski|51.783|22.617|75
Rajcza|49.509|19.113|83
Rajgród|53.731|22.705|81
Rajsko|50.012|19.193|77
Rakoniewice|52.139|16.273|86
Raków|50.674|21.045|84
Rakszawa|50.161|22.239|80
Raniżów|50.259|21.971|80
Raszczyce|50.122|18.3|83
Raszków|51.718|17.726|86
Raszowa|50.398|18.177|79
Raszyn|52.156|20.923|78
Ratowice|51.033|17.272|72
Rawa Mazowiecka|51.764|20.255|74
Rawicz|51.609|16.859|86
Recz|53.26|15.547|87
Ręczno|51.19|19.854|74
Reda|54.605|18.347|82
Rędziny|50.859|19.216|83
Regimin|52.942|20.553|78
Regnów|51.748|20.387|74
Regulice|50.083|19.528|77
Rejon alei Kromera|51.134|17.071|72
Rejon placu Grunwaldzkiego|51.117|17.061|72
Rejon placu Świętego Macieja|51.121|17.038|72
Rejon ulicy Borowskiej-Południe|51.077|17.026|72
Rejon ulicy Klęczkowskiej|51.13|17.034|72
Rejon ulicy Mieleckiej|51.091|17.002|72
Rejon ulicy Saperów|51.086|17.0|72
Rejon ulicy Traugutta|51.102|17.048|72
Rejowiec|51.091|23.282|75
Rejowiec Fabryczny|51.114|23.247|75
Rekowo Dolne|54.631|18.363|82
Rembertów|52.261|21.164|78
Reńska Wieś|50.316|18.126|79
Repki|52.386|22.391|78
Resko|53.773|15.406|87
Reszel|54.05|21.146|85
Rewal|54.081|15.015|87
Roczyny|49.854|19.316|77
Rogalinek|52.249|16.9|86
Rogów (świętokrzyskie)|51.204|20.435|84
Rogów (łódzkie)|51.818|19.887|74
Rogów (śląskie)|49.991|18.351|83
Rogowo (kujawsko-pomorskie)|52.977|19.385|73
Rogoźnik|50.391|19.038|83
Rogóźno (lubelskie)|50.464|23.39|75
Rogóźno (podkarpackie)|50.074|22.375|80
Rogóźno (kujawsko-pomorskie)|53.536|18.929|73
Rogoźno (wielkopolskie)|52.752|16.99|86
Rokiciny (łódzkie)|51.651|19.802|74
Rokiciny (małopolskie)|49.572|19.923|77
Rokiciny-Kolonia|51.665|19.783|74
Rokietnica (podkarpackie)|49.9|22.642|80
Rokietnica (wielkopolskie)|52.512|16.746|86
Rokitno|52.121|23.295|75
Rokitno Szlacheckie|50.432|19.433|83
Ropa|49.591|21.044|77
Ropczyce|50.052|21.609|80
Rościszewo|52.903|19.774|78
Rossosz|51.858|23.137|75
Rotmanka|54.274|18.604|82
Różan|52.888|21.391|78
Różanka-Polanka|51.143|17.02|72
Rozbórz|50.056|22.547|80
Rozdrażew|51.782|17.505|86
Rozogi|53.485|21.362|85
Rozprza|51.303|19.646|74
Rozwadza|50.435|18.1|79
Ruciane-Nida|53.642|21.54|85
Ruda-Huta|51.237|23.595|75
Ruda Maleniecka|51.146|20.224|84
Rudawa|50.122|19.712|77
Rudka|52.724|22.727|81
Rudna|51.51|16.264|72
Rudna Mała|50.099|21.96|80
Rudna Wielka|50.088|21.948|80
Rudnik (lubelskie)|50.88|22.973|75
Rudnik (śląskie)|50.127|18.186|83
Rudnik (małopolskie)|49.852|19.847|77
Rudnik nad Sanem|50.442|22.249|80
Rudniki (śląskie)|50.879|19.246|83
Rudy|50.19|18.453|83
Rudziczka|50.036|18.762|83
Rudziniec|50.353|18.409|83
Rumia|54.571|18.388|82
Rusiec|51.324|18.985|74
Rusinów|51.437|20.587|78
Rusocice|49.996|19.606|77
Rutki|53.091|22.435|81
Rutki-Kossaki|53.089|22.44|81
Rybarzowice|49.73|19.102|83
Rybczewice|51.029|22.851|75
Rybie|52.152|20.937|78
Rybno (mazowieckie)|52.243|20.103|78
Rybno (warmińsko-mazurskie)|53.383|19.932|85
Rycerka Dolna|49.478|19.062|83
Rycerka Górna|49.444|19.016|83
Rychtal|51.145|17.851|86
Rychwał|52.071|18.165|86
Ryczów|49.981|19.55|77
Ryczywół (mazowieckie)|51.691|21.422|78
Ryczywół (wielkopolskie)|52.813|16.831|86
Rydułtowy|50.059|18.417|83
Rydzyna|51.787|16.668|86
Ryglice|49.879|21.137|77
Ryjewo|53.845|18.961|82
Ryki|51.626|21.933|75
Rymań|53.944|15.529|87
Rymanów|49.576|21.868|80
Ryn|53.938|21.546|85
Rypin|53.066|19.409|73
Rytro|49.489|20.666|77
Rytwiany|50.529|21.206|84
Rząska|50.097|19.845|77
Rząśnik|52.713|21.368|78
Rzeczenica|53.758|17.108|82
Rzeczniów|51.128|21.44|78
Rzeczyca (lubelskie)|51.962|22.749|75
Rzeczyca (łódzkie)|51.598|20.295|74
Rzekuń|53.048|21.621|78
Rzepedź|49.37|22.112|80
Rzepiennik Strzyżewski|49.805|21.036|77
Rzepin|52.346|14.832|76
Rzeszotary|49.946|19.973|77
Rzewnie|52.835|21.337|78
Rzezawa|49.99|20.515|77
Rzgów|51.663|19.492|74
Rzgów Pierwszy|52.151|18.05|86
Rzozów|49.954|19.797|77
Rzyki|49.811|19.396|77
Sabnie|52.501|22.307|78
Sączów|50.435|19.03|83
Sadki|53.16|17.449|73
Sadkowice|51.725|20.515|74
Sadlinki (pomorskie)|53.665|18.868|82
Sadlinki (kujawsko-pomorskie)|53.385|19.172|73
Sadowie|50.853|21.369|84
Sadowne|52.641|21.846|78
Samborzec|50.647|21.648|84
Sanka|50.069|19.646|77
Sanniki|52.33|19.868|78
Santok|52.738|15.41|76
Sarnaki|52.315|22.89|78
Sarnów|50.374|19.151|83
Sąspów|50.229|19.77|77
Sawin|51.274|23.434|75
Ścinawa|51.416|16.425|72
Secemin|50.767|19.836|84
Sędziejowice|51.507|19.028|74
Sędziszów|50.566|20.056|84
Sędziszów Małopolski|50.071|21.701|80
Sejny|54.108|23.347|81
Sękowa|49.622|21.198|77
Sępolno|51.11|17.102|72
Sępólno Krajeńskie|53.452|17.532|73
Sępopol|54.269|21.015|85
Serby|51.685|16.112|72
Serniki|51.437|22.659|75
Serock|52.51|21.069|78
Serokomla|51.701|22.332|75
Sianów|54.226|16.291|87
Sicienko|53.204|17.801|73
Sidzina (opolskie)|50.574|17.449|79
Sidzina (małopolskie)|49.987|19.875|77
Siechnice|51.034|17.147|72
Siedlce (pomorskie)|54.347|18.617|82
Siedlec|52.138|16.003|86
Siedleczka|49.961|22.379|80
Siedliska (podkarpackie)|49.954|21.947|80
Siedliska (małopolskie)|49.872|20.996|77
Siedlisko|51.769|15.814|76
Siekierczyn|51.122|15.194|72
Siemiątkowo|52.881|20.029|78
Siemiatycze|52.427|22.862|81
Siemiechów|49.854|20.906|77
Siemień|51.629|22.772|75
Siemkowice|51.202|18.899|74
Sieniawa (podkarpackie)|50.178|22.61|80
Sieniawa (lubuskie)|52.363|15.378|76
Sieniawa (małopolskie)|49.539|19.93|77
Sieniawa Żarska|51.64|15.06|76
Siennica|52.092|21.619|78
Siennica Różana|51.001|23.323|75
Sienno|51.088|21.483|78
Siepraw|49.914|19.959|77
Sieradza|50.135|20.929|77
Sieraków|52.651|16.08|86
Sieraków Śląski|50.803|18.575|83
Sierakowice|54.346|17.893|82
Sieroszewice|51.633|17.972|86
Sierpc|52.857|19.669|78
Sietesz|49.986|22.347|80
Siewierz|50.467|19.23|83
Sitno|50.749|23.363|75
Skała|50.231|19.854|77
Skalbmierz|50.32|20.399|84
Skalmierzyce|51.701|17.963|86
Skąpe|52.153|15.458|76
Skarbimierz Osiedle|50.846|17.419|79
Skarszewy|54.069|18.444|82
Skaryszew|51.311|21.252|78
Skarżysko-Kamienna|51.113|20.872|84
Skarżysko Kościelne|51.138|20.912|84
Skawica|49.677|19.623|77
Skawina|49.975|19.829|77
Skawinki|49.823|19.713|77
Skępe|52.868|19.356|73
Skierbieszów|50.852|23.359|75
Skoczów|49.801|18.788|83
Skoki|52.672|17.161|86
Skołyszyn|49.75|21.337|80
Skomielna Czarna|49.727|19.836|77
Skomlin|51.171|18.387|74
Skórcz|53.794|18.526|82
Skorogoszcz|50.759|17.682|79
Skoroszyce|50.596|17.382|79
Skórzec|52.107|22.131|78
Skrwilno|53.016|19.624|73
Skrzydlna|49.753|20.186|77
Skrzyszów (małopolskie)|49.994|21.061|77
Skrzyszów (śląskie)|49.949|18.489|83
Skulsk|52.482|18.331|86
Skwierzyna|52.599|15.507|76
Sława|51.876|16.072|76
Sławatycze|51.763|23.555|75
Sławięcice|50.372|18.322|79
Sławków|50.299|19.39|83
Sławno (łódzkie)|51.393|20.14|74
Sławno (zachodniopomorskie)|54.363|16.679|87
Sławoborze|53.89|15.707|87
Ślemień|49.718|19.367|83
Ślesin (kujawsko-pomorskie)|53.165|17.703|73
Ślesin (wielkopolskie)|52.37|18.306|86
Śliwice|53.709|18.174|73
Słomniki|50.24|20.082|77
Słoneczne|49.815|19.027|83
Słońsk|52.563|14.805|76
Słopnice|49.685|20.343|77
Słotowa|49.946|21.294|80
Słubice (mazowieckie)|52.369|19.939|78
Słubice (lubuskie)|52.351|14.561|76
Słupca|52.287|17.872|86
Słupia (świętokrzyskie)|51.014|20.141|84
Słupia (łódzkie)|51.855|19.97|74
Słupia pod Kępnem|51.239|18.043|86
Słupiec|50.328|21.194|77
Słupno (mazowieckie)|52.384|21.156|78
Smęgorzów|50.228|21.004|77
Smętowo Graniczne|53.746|18.686|82
Śmigiel|52.013|16.527|86
Śmiłowo|53.136|16.921|86
Smołdzino|54.663|17.214|82
Smolec|51.073|16.882|72
Smyków|51.044|20.4|84
Śniadowo|53.039|21.991|81
Sobienie Jeziory|51.933|21.303|78
Sobków|50.7|20.451|84
Sobolew|51.737|21.663|78
Sobótka|50.9|16.744|72
Sochaczew|52.229|20.238|78
Sochocin|52.687|20.473|78
Sokółka|53.407|23.502|81
Sokolniki (podkarpackie)|50.638|21.806|80
Sokolniki (łódzkie)|51.307|18.333|74
Sokołów Małopolski|50.229|22.12|80
Sokołów Podlaski|52.407|22.253|78
Sokoły|52.993|22.701|81
Sól|49.488|19.042|83
Solec Kujawski|53.084|18.226|73
Solec Nad Wisłą|51.136|21.766|78
Solec-Zdrój|50.366|20.89|84
Sołtysowice|51.153|17.071|72
Somonino|54.276|18.199|82
Sompolno|52.388|18.503|86
Sonina|50.061|22.266|80
Sońsk|52.782|20.699|78
Sopotnia Wielka|49.569|19.283|83
Sośnica|49.901|22.875|80
Sośnicowice|50.272|18.53|83
Sośnie|51.473|17.634|86
Sośno|53.389|17.687|73
Sosnowica|51.521|23.092|75
Sosnowice|49.94|19.715|77
Sosnówka (lubelskie)|51.751|23.338|75
Sosnówka (dolnośląskie)|50.818|15.723|72
Spiczyn|51.341|22.754|75
Spytkowice (małopolskie)|49.997|19.511|77
Śrem|52.089|17.015|86
Środa Śląska|51.164|16.595|72
Środa Wielkopolska|52.228|17.276|86
Śródmieście (mazowieckie)|52.229|21.016|78
Środmieście (pomorskie)|54.35|18.656|82
Śródmieście (dolnośląskie)|51.113|17.081|72
Śródmieście Bielsko|49.819|19.044|83
Srokowo|54.214|21.523|85
Stabłowice|51.154|16.9|72
Stanisław Dolny|49.905|19.653|77
Stanisław Górny|49.912|19.629|77
Stanisławice|49.986|20.351|77
Stanisławów|52.289|21.548|78
Stanisławów Pierwszy|52.375|21.052|78
Stanowice (dolnośląskie)|50.931|16.374|72
Stanowice (śląskie)|50.13|18.671|83
Stąporków|51.138|20.572|84
Stara Błotnica|51.547|20.975|78
Stara Dąbrowa|53.422|15.144|87
Stara Kamienica|50.916|15.573|72
Stara Kiszewa|53.99|18.17|82
Stara Kornica|52.182|22.938|78
Stara Wieś|49.715|22.004|80
Starcza|50.664|19.042|83
Stare Babice|52.26|20.834|78
Stare Bielsko|49.825|19.009|83
Stare Bogaczowice|50.848|16.193|72
Stare Czarnowo|53.279|14.779|87
Stare Juchy|53.922|22.174|85
Stare Kurowo|52.857|15.677|76
Stare Miasto (podkarpackie)|50.289|22.429|80
Stare Miasto (wielkopolskie)|52.18|18.215|86
Stare Miasto (dolnośląskie)|51.11|17.037|72
Stare Pole|54.057|19.209|82
Starogard Gdański|53.964|18.526|82
Starokrzepice|50.949|18.653|83
Starowa Góra|51.691|19.484|74
Staroźreby|52.633|19.985|78
Stary Sącz|49.564|20.635|77
Stary Targ|53.923|19.17|82
Stary Wiśnicz|49.925|20.486|77
Stary Zamość|50.82|23.172|75
Staszów|50.563|21.166|84
Stawiguda|53.657|20.4|85
Stawiski|53.38|22.155|81
Stawiszyn|51.918|18.112|86
Stegna|54.327|19.113|82
Stepnica|53.652|14.626|87
Sterdyń|52.58|22.294|78
Stęszew|52.284|16.701|86
Stężyca (lubelskie)|51.582|21.771|75
Stężyca (pomorskie)|54.206|17.956|82
Stoczek|52.543|21.9|78
Stoczek Łukowski|51.961|21.971|75
Stopnica|50.44|20.938|84
Stoszowice|50.6|16.739|72
Strachocin-Wojnów|51.105|17.151|72
Strachocina|49.608|22.088|80
Strachówka|52.427|21.635|78
Straconka|49.797|19.095|83
Straszydle|49.9|21.981|80
Straszyn|54.272|18.581|82
Strawczyn|50.942|20.421|84
Stromiec|51.647|21.092|78
Stronie|49.831|19.675|77
Stronie Śląskie|50.296|16.874|72
Stróża|49.796|19.924|77
Strumień|49.921|18.766|83
Stryków|51.902|19.605|74
Stryszawa|49.713|19.522|77
Stryszów|49.826|19.618|77
Strzałkowo|52.307|17.818|86
Strzebiń|50.616|18.898|83
Strzegom|50.963|16.35|72
Strzegowo|52.894|20.285|78
Strzelce|52.315|19.407|74
Strzelce Krajeńskie|52.877|15.53|76
Strzelce Opolskie|50.511|18.301|79
Strzelce Wielkie|51.139|19.145|74
Strzeleczki|50.462|17.857|79
Strzelin|50.782|17.065|72
Strzelno (pomorskie)|54.786|18.325|82
Strzelno (kujawsko-pomorskie)|52.628|18.172|73
Strzyża|54.386|18.586|82
Strzyżów|49.871|21.794|80
Strzyżowice (lubelskie)|51.048|22.44|75
Strzyżowice (śląskie)|50.387|19.08|83
Stubno|49.898|22.956|80
Studzienice|54.093|17.576|82
Studzionka|49.962|18.773|83
Stupsk|53.023|20.437|78
Subkowy|54.002|18.769|82
Sucha|51.62|20.949|78
Sucha Beskidzka|49.742|19.594|77
Suchań|53.28|15.325|87
Suchanino|54.355|18.604|82
Suchedniów|51.048|20.829|84
Suchowola|53.578|23.106|81
Suchożebry|52.259|22.253|78
Suchy Dąb|54.208|18.767|82
Suchy Las|52.473|16.877|86
Sulbiny Górne|51.873|21.632|78
Sulechów|52.084|15.625|76
Sulęcin|52.444|15.117|77
Sulęczyno|54.233|17.773|82
Sulejów|51.354|19.885|74
Sulejówek|52.252|21.269|78
Sulików|51.076|15.068|72
Sułkowice (mazowieckie)|51.923|21.089|78
Sułkowice (małopolskie)|49.841|19.801|77
Sulmierzyce (wielkopolskie)|51.606|17.531|86
Sulmierzyce (łódzkie)|51.185|19.196|74
Sułoszowa|50.268|19.733|77
Sułów (lubelskie)|50.907|22.361|75
Sułów (dolnośląskie)|51.5|17.168|72
Supraśl|53.205|23.339|81
Suraż|52.949|22.957|81
Susiec|50.42|23.196|75
Susz|53.717|19.336|85
Suszec|50.03|18.792|83
Swarzędz|52.413|17.085|86
Świątniki Górne|49.934|19.954|77
Świdnica (lubuskie)|51.888|15.39|76
Świdnik|51.219|22.696|75
Świdwin|53.775|15.777|87
Świebodzice|50.86|16.32|72
Świebodzin|52.248|15.534|76
Świecie|53.41|18.447|73
Świecie nad Osą|53.444|19.102|73
Święciechowa|51.855|16.498|86
Świedziebnia|53.152|19.555|73
Świekatowo|53.419|18.097|73
Świeradów-Zdrój|50.909|15.343|72
Świercze|52.671|20.764|78
Świerczewo|53.427|14.513|87
Świerczów|50.96|17.759|79
Świerklaniec|50.442|18.937|83
Świerklany Dolne|50.018|18.577|83
Świerklany Górne|50.028|18.59|83
Świerzawa|51.014|15.895|72
Świerzno|53.965|14.965|87
Święta Katarzyna|51.026|17.115|72
Swiętajno (warmińsko-mazurskie)|54.002|22.318|85
Świlcza|50.072|21.898|80
Świnice Warckie|52.041|18.918|74
Świnna|49.658|19.254|83
Swojczyce|51.116|17.125|72
Syców|51.308|17.72|72
Sypniewo (mazowieckie)|53.006|21.307|78
Sypniewo (wielkopolskie)|53.468|16.606|86
Sypniewo (kujawsko-pomorskie)|53.37|17.327|73
Syrynia|50.02|18.346|83
Szadek|51.692|18.975|74
Szaflary|49.427|20.027|77
Szamocin|53.028|17.127|86
Szamotuły|52.612|16.578|86
Szarów|49.995|20.27|77
Szastarka|50.855|22.32|75
Szczaniec|52.269|15.682|76
Szczawnica|49.424|20.485|77
Szczawno-Zdrój|50.804|16.257|72
Szczebrzeszyn|50.695|22.98|75
Szczecinek|53.708|16.699|87
Szczekociny|50.627|19.825|83
Szczepanów|51.198|16.611|72
Szczepin|51.116|17.01|72
Szczerbice|50.094|18.449|83
Szczerców|51.333|19.11|74
Szczucin|50.31|21.074|77
Szczuczyn|53.563|22.285|81
Szczurowa|50.119|20.636|77
Szczutowo|52.94|19.574|78
Szczyrk|49.717|19.032|83
Szczytna|50.413|16.447|72
Szczytno|53.563|20.987|85
Szelków|52.835|21.218|78
Szemud|54.487|18.223|82
Szepietowo|52.87|22.544|81
Szerszenie|52.398|22.956|81
Szerzyny|49.809|21.247|77
Szklarska Poręba|50.826|15.523|72
Szlachta|53.768|18.114|82
Szlichtyngowa|51.712|16.244|76
Szpetal Górny|52.681|19.1|73
Szprotawa|51.566|15.537|76
Szreńsk|53.013|20.12|78
Sztum|53.921|19.031|82
Sztutowo|54.327|19.179|82
Szubin|53.01|17.74|73
Szumowo|52.919|22.084|81
Szydłów|50.591|21.007|84
Szydłowiec|51.228|20.861|78
Szydłowo (mazowieckie)|53.081|20.451|78
Szydłowo (wielkopolskie)|53.162|16.612|86
Szynwałd|49.968|21.123|77
Tarczyn|51.982|20.834|78
Targanice|49.806|19.324|77
Targówek|52.292|21.048|78
Targowisko|49.985|20.293|77
Tarłów|51.002|21.715|84
Tarnawa Dolna|49.78|19.565|77
Tarnawatka|50.532|23.396|75
Tarnobrzeg|50.573|21.679|80
Tarnogaj|51.082|17.063|72
Tarnogród|50.361|22.742|75
Tarnów Opolski|50.576|18.084|79
Tarnowiec (małopolskie)|49.982|20.987|77
Tarnowiec (podkarpackie)|49.731|21.577|80
Tarnówka|53.342|16.853|86
Tarnowo Podgórne|52.466|16.663|86
Tarnowskie Góry|50.445|18.861|83
Tczów|51.326|21.447|78
Telatyn|50.527|23.84|75
Tenczynek|50.12|19.613|77
Teresin|52.199|20.417|78
Terespol|52.075|23.616|75
Tereszpol|50.584|22.88|75
Tłuchowo|52.747|19.466|73
Tłuszcz|52.431|21.436|78
Tokarnia|49.727|19.872|77
Tolkmicko|54.32|19.527|85
Tomaszkowice|49.979|20.1|77
Tomaszów Lubelski|50.448|23.416|75
Tomice|49.898|19.484|77
Topólka|52.503|18.712|73
Toporzysko|49.625|19.802|77
Torzym|52.313|15.082|76
Toszek|50.454|18.522|83
Trąbki (mazowieckie)|51.948|21.599|78
Trąbki (małopolskie)|49.962|20.142|77
Trąbki Wielkie|54.171|18.54|82
Trablice|51.352|21.129|78
Trawniki|51.136|22.998|75
Trojanów|51.692|21.811|78
Troszyn|53.031|21.731|78
Truskaw|52.301|20.782|78
Truskolasy|50.867|18.827|83
Tryńcza|50.161|22.55|80
Trzciana (podkarpackie)|50.308|21.337|80
Trzciana (małopolskie)|49.845|20.374|77
Trzcianka|53.041|16.456|86
Trzciel|52.365|15.873|76
Trzcinica (podkarpackie)|49.743|21.418|80
Trzcinica (wielkopolskie)|51.167|18.005|86
Trzcińsko Zdrój|52.965|14.607|87
Trzebiatów|54.061|15.265|87
Trzebiechów|52.021|15.736|76
Trzebiel|51.635|14.816|76
Trzebielino|54.2|17.087|82
Trzebieszów|51.99|22.555|75
Trzebież|53.66|14.516|87
Trzebinia (małopolskie)|50.159|19.47|77
Trzebinia (śląskie)|49.65|19.223|83
Trzebnica|51.311|17.063|72
Trzebownisko|50.078|22.037|80
Trzebunia|49.791|19.847|77
Trzemeśnia|49.828|20.022|77
Trzemeszno|52.561|17.823|86
Trzydnik Duży|50.849|22.134|75
Tuchola|53.588|17.859|73
Tuchomie|54.115|17.336|82
Tuchów|49.895|21.054|77
Tuczępy|50.517|20.992|84
Tuczna|51.88|23.425|75
Tuczno|53.194|16.154|87
Tuliszków|52.077|18.295|86
Tułowice|50.596|17.653|79
Tuplice|51.676|14.829|76
Turek|52.015|18.501|86
Turobin|50.824|22.743|75
Turośń Kościelna|53.015|23.055|81
Turza Śląska|49.972|18.438|83
Turze Pole|49.663|22.005|80
Tuszyn|51.609|19.53|74
Twardawa|50.343|17.991|79
Twardogóra|51.365|17.469|72
Tworków|50.006|18.236|83
Tworóg|50.531|18.716|83
Tychowo|53.928|16.258|87
Tyczyn|49.964|22.034|80
Tykocin|53.206|22.775|81
Tylicz|49.396|21.024|77
Tymbark|49.729|20.325|77
Tyniec Mały|51.019|16.92|72
Tyrawa Wołoska|49.577|22.37|80
Tyszowce|50.617|23.699|75
Uciechów|50.755|16.682|72
Udanin|51.037|16.455|72
Uherce Mineralne|49.465|22.398|80
Ujazd (łódzkie)|51.598|19.922|74
Ujazd (opolskie)|50.389|18.349|79
Ujeścisko-Łostowice|54.324|18.603|82
Ujście|53.053|16.732|86
Ujsoły|49.483|19.138|83
Ulanów|50.49|22.264|80
Ułęż|51.592|22.107|75
Ulhówek|50.45|23.8|75
Uniejów|51.974|18.793|74
Unisław|53.212|18.386|73
Ursus|52.195|20.884|78
Ursynów|52.151|21.05|78
Urszulin|51.394|23.195|75
Urzędów|50.993|22.143|75
Urzejowice|50.012|22.462|80
Uście Gorlickie|49.522|21.138|77
Uścimów Stary|51.47|22.955|75
Ustka|54.58|16.862|82
Ustroń|49.722|18.802|83
Ustronie Morskie|54.215|15.756|87
Ustrzyki Dolne|49.43|22.594|80
VII Dwór|54.393|18.574|82
Wąbrzeźno|53.28|18.948|73
Wąchock|51.074|21.012|84
Wadowice|49.883|19.493|77
Wadowice Górne|50.263|21.302|80
Waganiec|52.801|18.876|73
Wągrowiec|52.808|17.2|86
Waksmund|49.482|20.076|77
Walce|50.373|18.004|79
Wałcz|53.278|16.471|87
Walichnowy|51.296|18.381|74
Walim|50.697|16.445|72
Wąpielsk|53.138|19.278|73
Wapienica|49.817|18.983|83
Wapno|52.908|17.475|86
Warka|51.784|21.191|78
Warlubie|53.588|18.634|73
Warnice|53.254|14.994|87
Warta|51.71|18.625|74
Wartkowice|51.976|19.002|74
Wasilków|53.199|23.208|81
Waśniów|50.899|21.223|84
Wąsosz (podlaskie)|53.522|22.319|81
Wąsosz (dolnośląskie)|51.562|16.691|72
Wawer|52.197|21.178|78
Wąwolnica|51.295|22.147|75
Wawrów|52.748|15.297|76
Wawrzeńczyce|50.11|20.316|77
Węgierska Górka|49.608|19.116|83
Węgliniec|51.288|15.229|72
Węglówka|49.734|20.086|77
Węgorzewo|54.216|21.737|85
Węgorzyno|53.541|15.56|87
Węgrów|52.4|22.016|78
Węgry|50.743|18.017|79
Węgrzce Wielkie|50.015|20.111|77
Werbkowice|50.754|23.764|75
Wesoła (mazowieckie)|52.255|21.224|78
Wesoła (podkarpackie)|49.8|22.1|80
Wiązów|50.814|17.202|72
Wiązownica|50.081|22.707|80
Widawa (łódzkie)|51.439|18.944|74
Widawa (dolnośląskie)|51.169|17.021|72
Widawa-Lipa Piotrowska-Polanowice|51.171|17.022|72
Widuchowa|53.127|14.391|87
Więcbork|53.354|17.491|73
Wieczfnia Kościelna|53.195|20.476|78
Większyce|50.337|18.102|79
Wielbark|53.399|20.946|85
Wieleń|52.895|16.171|86
Wielgie|52.741|19.264|73
Wielichowo|52.116|16.352|86
Wieliczka|49.987|20.065|77
Wieliszew|52.451|20.968|78
Wielka Nieszawka|52.996|18.51|73
Wielka Wieś (świętokrzyskie)|51.071|20.967|84
Wielka Wieś (małopolskie)|49.936|20.823|77
Wielki Kack|54.468|18.488|82
Wielkie Oczy|50.024|23.164|80
Wielopole Skrzyńskie|49.946|21.615|80
Wielowieś|50.51|18.616|83
Wieluń|51.221|18.57|74
Wieniawa|51.362|20.795|78
Wieprz (małopolskie)|49.891|19.357|77
Wieprz (śląskie)|49.647|19.18|83
Wieruszów|51.295|18.155|74
Wierzawice|50.236|22.451|80
Wierzbica|51.249|21.083|78
Wierzbinek|52.44|18.511|86
Wierzbna|50.033|22.601|80
Wierzbno (mazowieckie)|52.31|21.859|78
Wierzbno (dolnośląskie)|50.937|17.18|72
Wierzchlas|51.205|18.665|74
Wierzchosławice (małopolskie)|50.025|20.857|77
Wierzchosławice (kujawsko-pomorskie)|52.869|18.356|73
Wierzchowo|53.46|16.1|87
Wierzchucino|54.788|18.003|82
Wieszowa|50.384|18.759|83
Wietrzychowice|50.191|20.765|77
Wijewo|51.916|16.186|86
Wilamowice|49.917|19.152|83
Wilanów|52.163|21.087|78
Wilcza|50.189|18.597|83
Wilczogóra|52.473|18.167|86
Wilczyce (świętokrzyskie)|50.747|21.658|84
Wilczyce (dolnośląskie)|51.129|17.155|72
Wilczyn|52.488|18.161|86
Wilga|51.852|21.378|78
Wilkołaz|51.015|22.35|75
Wilków (lubelskie)|51.262|21.878|75
Wilków (opolskie)|51.102|17.663|79
Wilków (dolnośląskie)|51.092|15.928|72
Wilkowice (wielkopolskie)|51.885|16.534|86
Wilkowice (śląskie)|49.763|19.09|83
Winnica|52.643|20.941|78
Winów|50.636|17.906|79
Wińsko|51.47|16.614|72
Wiskitki|52.088|20.387|78
Wisła|49.656|18.859|83
Wiślica|50.349|20.674|84
Wiśniew|52.073|22.294|78
Wiśniewo|53.065|20.348|78
Wiśniowa (podkarpackie)|49.869|21.655|80
Wiśniowa (małopolskie)|49.788|20.115|77
Wisznice|51.789|23.208|75
Witanowice|49.918|19.526|77
Witaszyce|51.942|17.562|86
Witkowice|49.907|19.28|77
Witkowo|52.44|17.773|86
Witnica|52.673|14.898|76
Witonia|52.147|19.3|74
Witów|49.325|19.825|77
Wizna|53.195|22.382|81
Władysławów|52.103|18.476|86
Władysławowo|54.791|18.401|82
Wleń|51.016|15.675|72
Włochy|52.179|20.946|78
Włodawa|51.55|23.55|75
Włodowice|50.556|19.452|83
Włosienica|50.018|19.317|77
Włoszakowice|51.928|16.365|86
Włoszczowa|50.853|19.966|84
Wodynie|52.04|21.956|78
Wodzierady|51.718|19.151|74
Wodzisław|50.52|20.192|84
Wodzisław Śląski|50.004|18.472|83
Wohyń|51.756|22.786|75
Wojaszówka|49.778|21.671|80
Wojciechów|51.235|22.246|75
Wojciechowice|50.842|21.589|84
Wojcieszków|51.769|22.316|75
Wojcieszów|50.952|15.922|72
Wojkowice|50.365|19.037|83
Wojnicz|49.958|20.838|77
Wojska Polskiego|49.814|19.007|83
Wojsławice|50.919|23.546|75
Wojszyce|51.058|17.045|72
Wola (mazowieckie)|52.235|20.96|78
Wola (śląskie)|50.017|19.123|83
Wola Batorska|50.053|20.266|77
Wola Dębińska|49.982|20.688|77
Wola Filipowska|50.134|19.58|77
Wola Jachowa|50.845|20.858|84
Wola Krzysztoporska|51.344|19.581|74
Wola Radziszowska|49.906|19.788|77
Wola Rębkowska|51.902|21.558|78
Wola Sernicka|51.45|22.684|75
Wola Uhruska|51.321|23.626|75
Wola Zabierzowska|50.073|20.332|77
Wola Żarczycka|50.291|22.25|80
Wolanów|51.38|20.977|78
Wolbórz|51.502|19.83|74
Wolbrom|50.38|19.758|77
Wołczyn|51.018|18.05|79
Wolin|53.842|14.615|87
Wólka Niedźwiedzka|50.242|22.188|80
Wólka Pełkińska|50.096|22.623|80
Wólka Podleśna|50.118|22.112|80
Wólka Tanewska|50.5|22.261|80
Wołomin|52.34|21.242|78
Wołów|51.337|16.644|72
Wołowice|49.989|19.726|77
Wolsztyn|52.116|16.117|86
Wożniki (śląskie)|50.589|19.06|83
Woźniki (małopolskie)|49.938|19.491|77
Wręczyca Wielka|50.846|18.921|83
Wróblew|51.612|18.615|74
Wronki|52.711|16.38|86
Wrząsowice|49.959|19.947|77
Września|52.325|17.565|86
Wrzeszcz|54.376|18.608|82
Wrzeszcz Dolny|54.385|18.613|82
Wrzeszcz Górny|54.38|18.595|82
Wschowa|51.807|16.317|76
Wydminy|53.982|22.032|85
Wymiarki|51.511|15.082|76
Wyry|50.133|18.901|83
Wyrzysk|53.153|17.268|86
Wyśmierzyce|51.625|20.814|78
Wysoka (podkarpackie)|50.045|22.26|80
Wysoka (wielkopolskie)|53.181|17.084|86
Wysoka (śląskie)|50.43|19.354|83
Wysoka (małopolskie)|49.907|19.604|77
Wysoka Głogowska|50.16|22.021|80
Wysoka Strzyżowska|49.831|21.741|80
Wysokie|50.911|22.666|75
Wysokie Mazowieckie|52.917|22.517|81
Wyspa Sobieszewska|54.333|18.891|82
Wyszki|52.841|22.981|81
Wyszków|52.593|21.458|78
Wyszogród|52.39|20.191|78
Wzgórze Mickiewicza|54.343|18.608|82
Żabia Wola|52.032|20.691|78
Żabianka-Wejhera-Jelitkowo-Tysiąclecia|54.423|18.574|82
Żabieniec|52.059|21.048|78
Zabierzów|50.114|19.798|77
Zabierzów Bocheński|50.068|20.319|77
Ząbki|52.293|21.105|78
Ząbkowice Śląskie|50.59|16.812|72
Zabłocie|49.903|18.781|83
Zabłudów|53.014|23.338|81
Żabnica|49.581|19.156|83
Żabno|50.133|20.886|77
Zabór|51.952|15.717|76
Zaborze (małopolskie)|50.022|19.241|77
Zaborze (śląskie)|49.873|18.804|83
Zabrzeg|49.916|18.943|83
Zacisze|51.123|17.075|72
Zacisze-Zalesie-Szczytniki|51.114|17.074|72
Zadzim|51.777|18.849|74
Żagań|51.618|15.315|76
Zagnańsk|50.98|20.663|84
Zagórnik|49.837|19.379|77
Zagórów|52.168|17.896|86
Zagórz|49.515|22.267|80
Zagórze|50.094|19.404|77
Zagórzyce|50.017|21.675|80
Zagrodno|51.191|15.865|72
Zahutyń|49.53|22.234|80
Zakliczyn|49.856|20.809|77
Zaklików|50.758|22.102|80
Zakroczym|52.434|20.612|78
Zakrzew (mazowieckie)|51.441|21.001|78
Zakrzew (lubelskie)|50.89|22.591|75
Zakrzewo|53.412|17.155|86
Zakrzów (małopolskie)|49.826|19.65|77
Zakrzów (dolnośląskie)|51.166|17.137|72
Zakrzówek|50.951|22.381|75
Zalas|50.08|19.621|77
Zalesie (lubelskie)|52.037|23.364|75
Zalesie (podkarpackie)|50.012|22.533|80
Zalesie Górne|52.028|21.037|78
Zalesie i Stadion|51.12|17.092|72
Zaleszany|50.648|21.891|80
Zalewo|53.845|19.605|85
Załuski|52.512|20.529|78
Zamarski|49.783|18.67|83
Zambrów|52.986|22.243|81
Zamch|50.317|23.028|75
Zaniemyśl|52.156|17.162|86
Zapolice|51.543|18.883|74
Żarki (śląskie)|50.625|19.364|83
Żarki (małopolskie)|50.083|19.352|77
Żarki-Letnisko|50.623|19.275|83
Żarnów|51.246|20.175|74
Żarów|50.941|16.495|72
Zarszyn|49.582|22.013|80
Żary|51.642|15.137|76
Zarzecze (podkarpackie)|50.528|22.195|80
Zarzecze (małopolskie)|50.367|19.696|77
Zarzecze (śląskie)|49.719|19.175|83
Zaspa-Młyniec|54.391|18.598|82
Zaspa-Rozstaje|54.397|18.613|82
Zator|49.996|19.438|77
Zatory|52.599|21.183|78
Zawadzkie|50.605|18.485|79
Zawichost|50.807|21.854|84
Zawidów|51.025|15.062|83
Zawidz|52.827|19.874|78
Zawoja|49.644|19.542|77
Zbąszyń|52.251|15.925|86
Zbąszynek|52.243|15.817|76
Zblewo|53.934|18.323|82
Zbójna|53.243|21.788|81
Zbójno|53.008|19.157|73
Zbrosławice|50.416|18.754|83
Zbuczyn|52.09|22.438|78
Zbytków|49.923|18.727|83
Zduńska Wola|51.599|18.94|74
Zduny|51.646|17.377|86
Zdziechowice Drugie|50.785|22.11|80
Zdzieszowice|50.425|18.123|79
Zębowice|50.763|18.344|79
Zebrzydowice (śląskie)|50.1|18.5|83
Zebrzydowice (małopolskie)|49.89|19.673|77
Żegocina|49.814|20.42|77
Żelazków|51.854|18.174|86
Żelechlinek|51.712|20.035|74
Żelechów|51.811|21.897|78
Żelistrzewo|54.678|18.417|82
Zelów|51.465|19.22|74
Zembrzyce|49.775|19.601|77
Żerków|52.069|17.563|86
Żernica|50.248|18.615|83
Żerniki|51.123|16.92|72
Żerniki Wrocławskie|51.033|17.057|72
Zgłobień|50.013|21.855|80
Zgorzelec|51.149|15.008|72
Zgorzelisko|51.138|17.134|72
Ziębice|50.601|17.041|72
Zielonka|52.304|21.16|78
Zielonki|50.121|19.922|77
Zławieś Wielka|53.096|18.329|73
Złocieniec|53.533|16.011|87
Złoczew|51.417|18.604|74
Złota (świętokrzyskie)|50.382|20.594|84
Złota (małopolskie)|49.881|20.693|77
Zlote Lany|49.814|19.072|83
Złotniki (wielkopolskie)|52.494|16.845|86
Złotniki (dolnośląskie)|51.138|16.889|72
Złotniki Kujawskie|52.899|18.146|73
Złotoryja|51.126|15.92|72
Złotów|53.363|17.041|86
Złoty Stok|50.445|16.876|72
Zmiennica|49.677|21.966|80
Żmigród|51.467|16.906|72
Żnin|52.85|17.72|73
Żołędowo|53.219|18.056|73
Żoliborz|52.269|20.986|78
Żółkiewka|50.91|22.835|75
Żołynia|50.162|22.308|80
Żórawina|50.981|17.037|72
Żory|50.045|18.701|83
Zubrzyca Dolna|49.527|19.673|77
Zubrzyca Górna|49.562|19.65|77
Żukowo|54.342|18.365|82
Żurawica|49.823|22.789|80
Żurawiczki|50.014|22.499|80
Żuromin|53.066|19.909|78
Żurowa|49.826|21.169|77
Zwierzyń|52.832|15.568|76
Zwierzyniec|50.614|22.975|75
Zwoleń|51.355|21.588|78
Żychlin|52.244|19.626|74
Żyraków|50.085|21.396|80
Żyrardów|52.049|20.446|78
Żyrzyn|51.499|22.092|75
Żywiec|49.685|19.192|83`.split('\n').forEach(l=>{const [n,a,b,w]=l.split('|');CITIES.push({n,lat:+a,lon:+b,tz:'Europe/Warsaw',r:'woj. '+WOJ[w]})});
`Mumbai|19.02|72.86|0|IN
Karachi|24.87|66.99|1|PK
Dhaka|23.72|90.41|2|BD
Kolkata|22.49|88.32|0|IN
Jakarta|-6.17|106.83|3|ID
Tehran|35.67|51.42|4|IR
Lima|-12.05|-77.05|5|PE
Manila|14.6|120.98|6|PH
Bogota|4.6|-74.08|7|CO
Osaka|34.75|135.46|8|JP
Rio de Janeiro|-22.93|-43.23|9|BR
Kinshasa|-4.33|15.31|10|CD
Lahore|31.56|74.35|1|PK
Guangzhou|23.14|113.33|11|CN
Bengaluru|12.97|77.56|0|IN
Chennai|13.09|80.28|0|IN
Wuhan|30.58|114.27|11|CN
Tianjin|39.13|117.2|11|CN
Chongqing|29.56|106.59|12|CN
Baghdad|33.34|44.39|13|IQ
Hyderabad|17.4|78.48|0|IN
Melbourne|-37.82|144.98|14|AU
Taipei|25.04|121.57|15|TW
Lagos|6.44|3.39|16|NG
Ahmedabad|23.03|72.58|0|IN
Dongguan|23.05|113.74|11|CN
Ho Chi Minh City|10.78|106.7|17|VN
Riyadh|24.64|46.77|18|SA
Chittagong|22.33|91.8|2|BD
Shenyeng|41.8|123.45|11|CN
Houston|29.82|-95.34|19|US
Chengdu|30.67|104.07|12|CN
St. Petersburg|59.94|30.32|20|RU
Alexandria|31.2|29.95|21|EG
Belo Horizonte|-19.92|-43.92|9|BR
Pune|18.53|73.85|0|IN
Yokohama|35.32|139.58|8|JP
Rangoon|16.78|96.17|22|MM
Xian|34.28|108.89|12|CN
Luanda|-8.84|13.23|23|AO
Ankara|39.93|32.86|24|TR
Philadelphia|40.0|-75.17|25|US
Abidjan|5.32|-4.04|26|CI
Busan|35.1|129.01|27|KR
Harbin|45.75|126.65|28|CN
Nanjing|32.05|118.78|11|CN
Surat|21.2|72.84|0|IN
Khartoum|15.59|32.53|29|SD
Hechi|23.1|109.61|12|CN
Casablanca|33.6|-7.62|30|MA
Kabul|34.52|69.18|31|AF
Kano|12.0|8.52|16|NG
Brasilia|-15.78|-47.92|9|BR
Salvador|-12.97|-38.48|32|BR
Montréal|45.5|-73.58|33|CA
Dallas|32.82|-96.84|19|US
Kanpur|26.46|80.32|0|IN
Miami|25.79|-80.22|25|US
Fortaleza|-3.75|-38.58|34|BR
Jeddah|21.52|39.22|18|SA
Haora|22.58|88.33|0|IN
Addis Ababa|9.03|38.7|35|ET
Guadalajara|20.67|-103.33|36|MX
Hanoi|21.03|105.85|17|VN
Pyongyang|39.02|125.75|37|KP
Santiago|-33.45|-70.67|38|CL
Nairobi|-1.28|36.82|39|KE
Changchun|43.87|125.34|28|CN
Cape Town|-33.92|18.43|40|ZA
New Taipei|25.01|121.47|15|TW
Taiyuan|37.88|112.55|11|CN
Jaipur|26.92|75.81|0|IN
Dar es Salaam|-6.8|39.27|41|TZ
Johannesburg|-26.17|28.03|40|ZA
Durban|-29.87|30.98|40|ZA
Nagoya|35.15|136.91|8|JP
Algiers|36.76|3.05|42|DZ
Medellin|6.28|-75.58|7|CO
Porto Alegre|-30.05|-51.2|9|BR
Surabaya|-7.25|112.75|3|ID
Dalian|38.92|121.63|11|CN
Lucknow|26.86|80.91|0|IN
Recife|-8.08|-34.92|43|BR
Faisalabad|31.41|73.11|1|PK
Dakar|14.72|-17.47|44|SN
Boston|42.33|-71.07|25|US
Detroit|42.33|-83.08|45|US
Damascus|33.5|36.3|46|SY
Atlanta|33.83|-84.4|25|US
Daegu|35.87|128.61|27|KR
Izmir|38.44|27.15|24|TR
Washington, D.C.|38.9|-77.01|25|US
Hangzhou|30.25|120.17|11|CN
Phoenix|33.54|-112.07|47|US
Zhangzhou|24.52|117.67|11|CN
Jinan|36.67|117.0|11|CN
Monterrey|25.67|-100.33|48|MX
Guiyang|26.58|106.72|12|CN
Caracas|10.5|-66.92|49|VE
Nagpur|21.17|79.09|0|IN
Changsha|28.2|112.97|11|CN
Zhengzhou|34.75|113.67|11|CN
Mashhad|36.27|59.57|4|IR
Curitiba|-25.42|-49.32|9|BR
Omdurman|15.62|32.48|29|SD
Lanzhou|36.06|103.79|12|CN
Qingdao|36.09|120.33|11|CN
Guayaquil|-2.22|-79.92|50|EC
Ibadan|7.38|3.93|16|NG
Cali|3.4|-76.5|7|CO
Shijianzhuang|38.05|114.48|11|CN
Sapporo|43.07|141.34|8|JP
Xiangtan|27.85|112.9|11|CN
Nanchong|30.78|106.13|12|CN
Aleppo|36.23|37.17|46|SY
Kaohsiung|22.63|120.27|15|TW
Jilin|43.85|126.55|28|CN
Nanchang|28.68|115.88|11|CN
Fukuoka|33.6|130.41|8|JP
San Francisco|37.74|-122.46|51|US
Havana|23.13|-82.36|52|CU
Tashkent|41.31|69.29|53|UZ
Bandung|-6.95|107.57|3|ID
Accra|5.55|-0.22|54|GH
Baku|40.4|49.86|55|AZ
Kunming|25.07|102.68|12|CN
Suzhou|33.64|116.98|11|CN
Bekasi|-6.22|106.97|3|ID
San Diego|32.82|-117.18|51|US
Medan|3.58|98.65|3|ID
Indore|22.72|75.87|0|IN
Denver|39.74|-104.98|56|US
Sanaa|15.35|44.21|57|YE
Campinas|-22.9|-47.1|9|BR
Fuzhou|26.08|119.3|11|CN
Patna|25.62|85.13|0|IN
Zibo|36.8|118.05|11|CN
Saidu|34.75|72.35|1|PK
Santa Cruz|-17.75|-63.23|58|BO
Taichung|24.15|120.68|15|TW
Urumqi|43.81|87.58|59|CN
Seattle|47.57|-122.34|51|US
Rawalpindi|33.6|73.04|1|PK
Benoni|-26.15|28.33|40|ZA
Puebla|19.05|-98.2|36|MX
Belem|-1.45|-48.48|60|BR
Beirut|33.87|35.51|61|LB
Stuttgart|48.78|9.2|62|DE
Shuyang|34.13|118.77|11|CN
Maracaibo|10.73|-71.66|49|VE
Tangshan|39.62|118.19|11|CN
Hefei|31.85|117.28|11|CN
Rabat|34.03|-6.84|30|MA
Wanzhou|30.82|108.4|12|CN
Bhopal|23.25|77.41|0|IN
Xuzhou|34.28|117.18|11|CN
Sendai|38.29|141.02|8|JP
Manaus|-3.1|-60.0|63|BR
Birmingham|52.47|-1.92|64|GB
Kyoto|35.03|135.75|8|JP
Taian|36.2|117.12|11|CN
Douala|4.06|9.71|65|CM
Naples|40.84|14.25|66|IT
Port-au-Prince|18.54|-72.34|67|HT
Irvine|33.68|-117.83|51|US
George Town|5.41|100.33|68|MY
Wenzhou|28.02|120.65|11|CN
Haikou|20.05|110.32|12|CN
Ludhiana|30.93|75.87|0|IN
Goiania|-16.72|-49.3|9|BR
Palembang|-2.98|104.75|3|ID
Hiroshima|34.39|132.44|8|JP
Vadodara|22.31|73.18|0|IN
Kalyan|19.25|73.16|0|IN
Isfahan|32.7|51.7|4|IR
Tunis|36.8|10.18|69|TN
Valencia|10.23|-67.98|49|VE
Harare|-17.82|31.04|70|ZW
Luoyang|34.68|112.47|11|CN
Quito|-0.21|-78.5|50|EC
Xiamen|24.45|118.08|11|CN
Antananarivo|-18.92|47.52|71|MG
Luzhou|28.88|105.38|12|CN
Pittsburgh|40.43|-80.0|25|US
Kobe|34.68|135.17|8|JP
Barranquilla|10.96|-74.8|7|CO
Agra|27.17|78.02|0|IN
Suzhou|31.3|120.62|11|CN
Handan|36.58|114.48|11|CN
Conakry|9.53|-13.68|72|GN
Minneapolis|44.98|-93.25|19|US
Nanning|22.82|108.32|12|CN
Multan|30.2|71.46|1|PK
Santiago|19.5|-70.67|73|DO
Kumasi|6.69|-1.63|54|GH
Shantou|23.37|116.67|11|CN
Phnom Penh|11.55|104.92|74|KH
Tijuana|32.5|-117.08|75|MX
Datong|40.08|113.3|11|CN
Vancouver|49.27|-123.12|76|CA
Daejeon|36.34|127.43|27|KR
Gujranwala|32.16|74.19|1|PK
Kuala Lumpur|3.17|101.7|68|MY
Khulna|22.84|89.56|2|BD
San Juan|18.44|-66.13|77|PR
Liuzhou|24.28|109.25|12|CN
Fushun|41.87|123.87|11|CN
Baltimore|39.3|-76.62|25|US
Wuxi|31.58|120.3|11|CN
Gwangju|35.17|126.91|27|KR
Bursa|40.2|29.07|24|TR
Suining|30.53|105.53|12|CN
Karaj|35.8|50.97|4|IR
Hyderabad|25.38|68.37|1|PK
Anshan|41.12|122.94|11|CN
Yantai|37.53|121.4|11|CN
Xinyang|32.13|114.07|11|CN
Ad Damman|26.43|50.1|18|SA
Luan|31.75|116.48|11|CN
Bamako|12.65|-8.0|78|ML
Brisbane|-27.46|153.04|79|AU
Kampala|0.32|32.58|80|UG
Nasik|20.0|73.78|0|IN
Córdoba|-31.4|-64.18|81|AR
Jinxi|40.75|120.83|11|CN
San Antonio|29.49|-98.51|19|US
Makkah|21.43|39.82|18|SA
Ciudad Juárez|31.69|-106.49|82|MX
Semarang|-6.97|110.42|3|ID
Kharkiv|50.0|36.25|83|UA
Pretoria|-25.71|28.23|40|ZA
Mannheim|49.5|8.47|62|DE
Yaounde|3.87|11.52|65|CM
Asansol|23.68|86.98|0|IN
Coimbatore|11.0|76.95|0|IN
Ningbo|29.88|121.55|11|CN
Tampa|27.95|-82.46|25|US
Tainan|23.0|120.2|15|TW
Maputo|-25.96|32.59|84|MZ
Meerut|29.0|77.7|0|IN
Davao|7.11|125.63|6|PH
Tabriz|38.09|46.3|4|IR
Leon|21.15|-101.7|36|MX
Lusaka|-15.42|28.28|85|ZM
Vishakhapatnam|17.73|83.3|0|IN
Haiphong|20.83|106.68|17|VN
San Jose|37.3|-121.85|51|US
Yekaterinburg|56.85|60.6|86|RU
Ujungpandang|-5.14|119.43|87|ID
Qiqihar|47.34|123.99|28|CN
Peshawar|34.01|71.54|1|PK
St. Louis|38.64|-90.24|19|US
Brazzaville|-4.26|15.28|88|CG
Turin|45.07|7.67|66|IT
Varanasi|25.33|83.0|0|IN
Hohhot|40.82|111.66|12|CN
Nizhny Novgorod|56.33|44.0|20|RU
Adana|36.99|35.32|24|TR
Shiraz|29.63|52.57|4|IR
Huainan|32.63|116.98|11|CN
Baotou|40.65|109.82|12|CN
Mosul|36.35|43.15|13|IQ
Maoming|21.92|110.87|59|CN
Ganzhou|25.92|114.95|11|CN
Novosibirsk|55.03|82.96|89|RU
Tripoli|32.89|13.18|90|LY
Portland|45.52|-122.68|51|US
Perth|-31.96|115.84|91|AU
La Paz|-16.5|-68.15|58|BO
Kaduna|10.52|7.44|16|NG
Rajkot|22.31|70.8|0|IN
Linyi|35.08|118.33|11|CN
Cilacap|-7.72|109.02|3|ID
Cleveland|41.47|-81.69|25|US
Mandalay|21.97|96.09|22|MM
Zaozhuang|34.88|117.57|11|CN
Essen|51.45|7.02|62|DE
Jabalpur|23.18|79.96|0|IN
Amritsar|31.64|74.87|0|IN
Las Vegas|36.21|-115.22|51|US
Changzhou|31.78|119.97|11|CN
Prayagraj|25.45|81.84|0|IN
Xianyang|34.35|108.71|12|CN
Lubumbashi|-11.68|27.48|92|CD
Zhanjiang|21.2|110.38|59|CN
Indianapolis|39.75|-86.17|93|US
Fort Lauderdale|26.14|-80.14|25|US
Madurai|9.92|78.12|0|IN
Lome|6.13|1.22|94|TG
Nanyang|33.0|112.53|11|CN
Yerevan|40.18|44.51|95|AM
Marseille|43.29|5.38|96|FR
Bhilai|21.22|81.43|0|IN
Almaty|43.32|76.92|97|KZ
Rosario|-32.95|-60.67|81|AR
Ft. Worth|32.74|-97.34|19|US
Doha|25.29|51.53|98|QA
Omsk|54.99|73.4|99|RU
Mbuji-Mayi|-6.15|23.6|92|CD
Changwon|35.22|128.58|27|KR
Santo Domingo|18.47|-69.9|73|DO
Suwon|37.26|127.01|27|KR
Chhatrapati Sambhajinagar|19.9|75.32|0|IN
Kochi|10.02|76.22|0|IN
Kuwait|29.37|47.98|100|KW
Santos|-23.95|-46.33|9|BR
Amman|31.95|35.93|101|JO
Srinagar|34.1|74.82|0|IN
Tbilisi|41.73|44.79|102|GE
Baoding|38.87|115.48|11|CN
Sacramento|38.58|-121.47|51|US
Warangal|18.01|79.58|0|IN
Rostov|47.23|39.71|20|RU
Abbottabad|34.15|73.2|1|PK
Ankang|32.68|109.02|12|CN
Zhuhai|22.28|113.57|11|CN
Port Harcourt|4.81|7.01|16|NG
Chelyabinsk|55.15|61.44|86|RU
Toluca|19.33|-99.67|36|MX
Kazan|55.75|49.13|20|RU
Calgary|51.08|-114.08|103|CA
Ulsan|35.55|129.32|27|KR
Medina|24.5|39.58|18|SA
Guatemala|14.62|-90.53|104|GT
Sholapur|17.67|75.9|0|IN
Vitória|-20.32|-40.37|9|BR
Maracay|10.25|-67.6|49|VE
Neijiang|29.58|105.05|12|CN
Vijayawada|16.52|80.63|0|IN
Columbus|39.98|-82.99|25|US
Zhongli|24.97|121.22|15|TW
Maceio|-9.62|-35.73|105|BR
Maanshan|31.73|118.48|11|CN
Samara|53.2|50.15|106|RU
Niteroi|-22.9|-43.1|9|BR
Changde|29.03|111.68|11|CN
Ouagadougou|12.37|-1.52|107|BF
Leeds|53.83|-1.58|64|GB
Adelaide|-34.93|138.6|108|AU
Kitakyushu|33.87|130.82|8|JP
Mogadishu|2.07|45.37|109|SO
Huambo|-12.75|15.76|23|AO
Milwaukee|43.05|-87.92|19|US
Fez|34.05|-5.0|30|MA
Yichun|27.83|114.4|11|CN
Natal|-6.98|-60.27|63|BR
Ottawa|45.42|-75.7|110|CA
Weifang|36.72|119.1|11|CN
San Bernardino|34.12|-117.3|51|US
Cincinnati|39.16|-84.46|25|US
Ufa|54.79|56.04|86|RU
Shangqiu|34.45|115.65|11|CN
Barquisimeto|10.05|-69.3|49|VE
Xinyi|34.38|118.35|11|CN
Jodhpur|26.29|73.02|0|IN
Jamshedpur|22.79|86.2|0|IN
Seville|37.41|-5.98|111|ES
Kansas City|39.11|-94.6|19|US
Mudangiang|44.58|129.59|28|CN
The Hague|52.08|4.27|112|NL
Oakland|37.77|-122.22|51|US
Dnipropetrovsk|48.48|35.0|83|UA
Daqing|46.58|125.0|28|CN
Lyon|45.77|4.83|96|FR
Chandigarh|30.72|76.78|0|IN
Ranchi|23.37|85.33|0|IN
Charlotte|35.2|-80.83|25|US
Da Nang|16.06|108.25|17|VN
Gaziantep|37.07|37.38|24|TR
Asuncion|-25.3|-57.64|113|PY
Jianmen|30.65|113.16|11|CN
Florence|43.78|11.25|66|IT
Qom|34.65|50.95|4|IR
Gwalior|26.23|78.18|0|IN
Benin City|6.34|5.62|16|NG
Natal|-5.78|-35.24|34|BR
Baoshan|25.12|99.15|12|CN
Benxi|41.33|123.75|11|CN
Sheffield|53.37|-1.5|64|GB
Shangrao|28.47|117.97|11|CN
Managua|12.15|-86.27|114|NI
Austin|30.27|-97.74|19|US
Ahvaz|31.28|48.72|4|IR
Kelang|3.02|101.55|68|MY
Jerusalem|31.78|35.21|115|IL
Monrovia|6.31|-10.8|116|LR
Huaiyin|33.58|119.03|11|CN
Huaibei|33.95|116.75|11|CN
Xining|36.62|101.77|12|CN
Jacksonville|30.33|-81.67|25|US
Ikare|7.53|5.76|16|NG
Tegucigalpa|14.1|-87.22|117|HN
Xiantao|30.37|113.44|11|CN
Zigong|29.4|104.78|12|CN
Kathmandu|27.72|85.32|118|NP
Zhuzhou|27.83|113.15|11|CN
Hims|34.73|36.72|46|SY
Hengyang|26.88|112.59|11|CN
Hamamatsu|34.72|137.73|8|JP
Cartagena|10.4|-75.51|7|CO
Lupanshui|26.59|104.83|12|CN
Edmonton|53.55|-113.5|103|CA
Glasgow|55.87|-4.25|64|GB
Dushanbe|38.56|68.77|119|TJ
Duisburg|51.43|6.75|62|DE
Zhucheng|35.99|119.38|11|CN
Bandar Lampung|-5.45|105.3|3|ID
Qinhuangdao|39.93|119.62|11|CN
Banghazi|32.12|20.07|90|LY
Mysuru|12.31|76.66|0|IN
Virginia Beach|36.85|-75.98|25|US
Aba|5.1|7.35|16|NG
Donetsk|48.0|37.83|83|UA
Kaifeng|34.85|114.35|11|CN
Basra|30.51|47.81|13|IQ
Thiruvananthapuram|8.5|76.95|0|IN
Abuja|9.08|7.53|16|NG
Xuanzhou|30.95|118.76|11|CN
Tiruchirappalli|10.81|78.69|0|IN
Cagayan de Oro|8.45|124.69|6|PH
Bogor|-6.57|106.75|3|ID
Marrakesh|31.63|-8.0|30|MA
Yangquan|37.87|113.57|11|CN
Pingdingshan|33.73|113.3|11|CN
Padang|-0.96|100.36|3|ID
Odessa|46.49|30.71|83|UA
Panama City|8.97|-79.53|120|PA
Nova Iguacu|-22.74|-43.47|9|BR
Az Zarqa|32.07|36.1|101|JO
Duque de Caxias|-22.77|-43.31|9|BR
Hubballi|15.36|75.13|0|IN
Merida|20.97|-89.62|121|MX
Mombasa|-4.04|39.69|39|KE
Yancheng|33.39|120.13|11|CN
Ndjamena|12.11|15.05|122|TD
San Luis Potosi|22.17|-101.0|36|MX
Anyang|36.08|114.35|11|CN
Torreon|25.57|-103.42|48|MX
Port Elizabeth|-33.97|25.6|40|ZA
Mianyang|31.47|104.77|12|CN
Niamey|13.52|2.12|123|NE
Kermanshah|34.38|47.06|4|IR
Mendoza|-32.88|-68.82|124|AR
Ulaanbaatar|47.92|106.92|125|MN
Yueyang|29.38|113.1|11|CN
Salem|11.67|78.18|0|IN
Quanzhou|24.9|118.58|11|CN
Xinxiang|35.32|113.87|11|CN
Bishkek|42.87|74.59|126|KG
Jullundur|31.33|75.57|0|IN
Guilin|25.28|110.28|12|CN
Jining|35.4|116.55|11|CN
Newcastle|-32.85|151.82|127|AU
Saratov|51.58|46.03|128|RU
Chifeng|42.27|118.95|11|CN
Cebu|10.32|123.9|6|PH
Valencia|39.49|-0.4|111|ES
Nantong|32.03|120.83|11|CN
Lingyuan|41.24|119.4|11|CN
Cochabamba|-17.41|-66.17|58|BO
Joao Pessoa|-7.1|-34.88|34|BR
Bhubaneshwar|20.27|85.83|0|IN
Zhangjiakou|40.83|114.93|11|CN
Kigali|-1.95|30.06|129|RW
Volgograd|48.71|44.5|130|RU
Rotterdam|51.92|4.48|112|NL
Kingston|17.98|-76.77|131|JM
Baoji|34.38|107.15|12|CN
Heze|35.23|115.45|11|CN
Irbil|36.18|44.01|13|IQ
Kota|25.18|75.83|0|IN
Porto|41.15|-8.62|132|PT
Nampo|38.77|125.45|37|KP
Bucaramanga|7.13|-73.13|7|CO
Raleigh|35.82|-78.64|25|US
Queretaro|20.63|-100.38|36|MX
Callao|-12.07|-77.13|5|PE
Foshan|23.03|113.12|11|CN
Jiamusi|46.83|130.35|28|CN
Bareilly|28.35|79.42|0|IN
Jinzhou|41.12|121.1|11|CN
Aligarh|27.89|78.06|0|IN
Orlando|28.51|-81.38|25|US
Atal Nagar|21.23|81.64|0|IN
Yiyang|28.6|112.33|11|CN
Malang|-7.98|112.61|3|ID
Arequipa|-16.42|-71.53|5|PE
Aden|12.78|45.01|57|YE
Vereeniging|-26.65|27.96|40|ZA
Fuyang|30.05|119.95|11|CN
Palermo|38.13|13.35|66|IT
Xiangfan|32.02|112.13|11|CN
Aguascalientes|21.88|-102.29|36|MX
Djibouti|11.6|43.15|133|DJ
Mesa|33.42|-111.74|47|US
Auckland|-36.85|174.76|134|NZ
Montevideo|-34.86|-56.17|135|UY
Rajshahi|24.37|88.61|2|BD
Zaria|11.08|7.71|16|NG
Moradabad|28.84|78.76|0|IN
Memphis|35.12|-90.0|19|US
Okayama|34.67|133.92|8|JP
Agadir|30.44|-9.62|30|MA
Yangjiang|21.85|111.97|12|CN
Bhiwandi|19.35|73.13|0|IN
Dandong|40.14|124.39|11|CN
Quetta|30.22|67.02|1|PK
Chihuahua|28.64|-106.08|136|MX
Teresina|-5.1|-42.78|34|BR
General Santos|6.11|125.17|6|PH
Zhenjiang|32.22|119.43|11|CN
Vila Velha|3.22|-51.22|60|BR
Liaoyang|41.28|123.18|11|CN
Jos|9.93|8.89|16|NG
Mexicali|32.65|-115.48|75|MX
Bengbu|32.95|117.33|11|CN
Dhanbad|23.8|86.42|0|IN
Bacolod|10.63|122.98|6|PH
Fuxin|42.01|121.66|11|CN
Bangui|4.37|18.56|137|CF
Jiaxing|30.77|120.75|11|CN
Cotonou|6.4|2.52|138|BJ
Albuquerque|35.1|-106.64|56|US
Oran|35.71|-0.62|42|DZ
Cucuta|7.92|-72.52|7|CO
Cheongju|36.64|127.5|27|KR
Tangier|35.75|-5.83|30|MA
Konya|37.88|32.48|24|TR
San Salvador|13.71|-89.2|139|SV
Geneva|46.21|6.14|140|CH
Lianyungang|34.6|119.17|11|CN
Joinville|-26.32|-48.84|9|BR
New Haven|41.33|-72.9|25|US
Qingyuan|23.7|113.03|11|CN
Changzhi|36.18|113.11|11|CN
Pekanbaru|0.56|101.43|3|ID
Maiduguri|11.85|13.16|16|NG
Nashville|36.17|-86.78|19|US
Antalya|36.89|30.7|24|TR
Nouakchott|18.09|-15.98|141|MR
Ilorin|8.49|4.55|16|NG
Yongzhou|26.23|111.62|11|CN
Kumamoto|32.8|130.7|8|JP
Bulawayo|-20.17|28.58|70|ZW
Kozhikode|11.25|75.77|0|IN
Culiacan|24.83|-107.38|142|MX
Sao Jose dos Campos|-23.2|-45.88|9|BR
Huzhou|30.87|120.1|11|CN
Langfang|39.52|116.68|11|CN
Yingkow|40.67|122.28|11|CN
Islamabad|33.7|73.17|1|PK
Can Tho|10.05|105.77|17|VN
Antwerpen|51.22|4.42|143|BE
Enugu|6.45|7.5|16|NG
Huangshi|30.22|115.1|11|CN
Campo Grande|-20.45|-54.62|144|BR
Jiaozuo|35.25|113.22|11|CN
Shizuoka|34.99|138.39|8|JP
Jixi|45.3|130.97|28|CN
Acapulco|16.85|-99.92|36|MX
Taizz|13.6|44.04|57|YE
Warri|5.52|5.76|16|NG
Jaboatao|-8.11|-35.02|43|BR
Jeonju|35.83|127.14|27|KR
Saltillo|25.42|-101.0|48|MX
Tucumán|-26.82|-65.22|145|AR
Yichang|30.7|111.28|11|CN
West Palm Beach|26.75|-80.12|25|US
Shaoguan|24.8|113.58|11|CN
Gorakhpur|26.75|83.38|0|IN
Tucson|32.2|-110.89|47|US
Birmingham|33.53|-86.82|19|US
Tulsa|36.12|-95.93|19|US
Amravati|20.95|77.77|0|IN
Pingxiang|27.62|113.85|11|CN
Puyang|35.7|114.98|11|CN
Providence|41.82|-71.41|25|US
Sarajevo|43.85|18.38|146|BA
Vientiane|17.97|102.6|147|LA
Chisinau|47.01|28.86|148|MD
Muscat|23.61|58.59|149|OM
Oklahoma City|35.47|-97.52|19|US
Olinda|-8.0|-34.85|43|BR
Wuhu|31.35|118.37|11|CN
El Paso|31.78|-106.51|56|US
Tirana|41.33|19.82|150|AL
Hegang|47.4|130.37|28|CN
Zunyi|27.7|106.92|12|CN
Yinchuan|38.47|106.27|12|CN
Ipoh|4.6|101.06|68|MY
Kolhapur|16.7|74.22|0|IN
Leshan|29.57|103.73|12|CN
As Sulaymaniyah|35.56|45.43|13|IQ
Shiyan|32.57|110.78|11|CN
Ashgabat|37.95|58.38|151|TM
Bien Hoa|10.97|106.83|17|VN
Zhanyi|25.6|103.82|12|CN
Samarqand|39.67|66.94|152|UZ
Tianshui|34.6|105.92|12|CN
Tolyatti|53.48|49.53|106|RU
Sokoto|13.06|5.24|16|NG
Buffalo|42.88|-78.88|25|US
Lilongwe|-13.98|33.78|153|MW
Dehra Dun|30.32|78.05|0|IN
Malacca|2.21|102.25|68|MY
Norfolk|36.85|-76.28|25|US
Hue|16.47|107.58|17|VN
Omaha|41.24|-96.01|19|US
San Jose|9.94|-84.08|154|CR
Diyarbakir|37.92|40.23|24|TR
Toulouse|43.62|1.45|96|FR
Liverpool|53.42|-2.92|64|GB
Haifa|32.82|34.98|115|IL
Yulin|22.63|110.15|12|CN
Yogyakarta|-7.78|110.38|3|ID
Lille|50.65|3.08|96|FR
Bremen|53.08|8.8|62|DE
Ciudad Guayana|8.37|-62.62|49|VE
Nice|43.72|7.27|96|FR
Jammu|32.71|74.85|0|IN
Al Hudaydah|14.8|42.95|57|YE
Genoa|44.41|8.93|66|IT
Meknes|33.9|-5.56|30|MA
Pietermaritzburg|-29.61|30.39|40|ZA
Hamilton|43.25|-79.83|110|CA
Dahuk|36.87|43.0|13|IQ
Jhansi|25.45|78.56|0|IN
Hannover|52.37|9.72|62|DE
Morelia|19.73|-101.19|36|MX
Nürnberg|49.45|11.08|62|DE
Jinhua|29.12|119.65|11|CN
Zamboanga|6.92|122.08|6|PH
Bilbao|43.25|-2.93|111|ES
Kananga|-5.89|22.4|92|CD
Kandahar|31.61|65.69|31|AF
Krasnoyarsk|56.01|92.87|155|RU
An Najaf|32.0|44.34|13|IQ
Taizhou|32.49|119.9|11|CN
Xiangtai|37.05|114.5|11|CN
Naha|26.21|127.67|8|JP
Izhevsk|56.85|53.23|106|RU
Belagavi|15.87|74.51|0|IN
Cardiff|51.5|-3.23|64|GB
Winnipeg|49.88|-97.17|156|CA
Cuiaba|-15.57|-56.08|157|BR
Pointe-Noire|-4.77|11.88|88|CG
Sangli|16.86|74.58|0|IN
Krasnodar|45.02|39.0|20|RU
Zaporizhzhya|47.86|35.18|158|UA
Anshun|26.25|105.93|12|CN
Namangan|41.0|71.67|53|UZ
Shaoxing|30.0|120.57|11|CN
Mangaluru|12.9|74.85|0|IN
Louisville|38.23|-85.75|159|US
Hamhung|39.91|127.55|37|KP
Ogbomosho|8.13|4.24|16|NG
Al Hillah|23.49|46.76|18|SA
At Taif|21.26|40.38|18|SA
Asmara|15.33|38.93|160|ER
Cuernavaca|18.92|-99.24|36|MX
Thessaloniki|40.7|22.89|161|GR
Dortmund|51.53|7.45|62|DE
Bandjarmasin|-3.33|114.58|87|ID
Aracaju|-10.9|-37.12|105|BR
Nanded|19.17|77.3|0|IN
Chiclayo|-6.76|-79.84|5|PE
Vladivostok|43.13|131.91|162|RU
Bannu|32.99|70.6|1|PK
Blantyre|-15.79|34.99|153|MW
San Pedro Sula|15.5|-88.03|117|HN
Hsinchu|24.82|120.98|15|TW
Abu Dhabi|24.47|54.37|163|AE
Cuttack|20.47|85.89|0|IN
Honolulu|21.31|-157.86|164|US
Pontianak|-0.03|109.32|165|ID
Bridgeport|41.18|-73.2|25|US
Tampico|22.3|-97.87|48|MX
Icel|36.8|34.62|24|TR
Québec|46.84|-71.25|33|CA
Zahedan|29.5|60.83|4|IR
Samsun|41.28|36.34|24|TR
Veracruz|19.18|-96.16|36|MX
Shihezi|44.3|86.03|59|CN
Tongliao|43.62|122.27|11|CN
Irkutsk|52.32|104.25|166|RU
Yibin|28.77|104.57|12|CN
Salt Lake City|40.78|-111.93|56|US
Kryvyy Rih|47.93|33.34|83|UA
Ulyanovsk|54.33|48.41|167|RU
Yaroslavl|57.62|39.87|20|RU
Voronezh|51.73|39.27|20|RU
Barnaul|53.35|83.75|168|RU
Denpasar|-8.65|115.22|87|ID
Florianopolis|-27.58|-48.52|9|BR
Macau|22.2|113.55|169|MO
Beihai|21.48|109.1|12|CN
Tarsus|36.92|34.88|24|TR
Nottingham|52.97|-1.17|64|GB
Malegaon|20.56|74.53|0|IN
Wuppertal|51.25|7.17|62|DE
Khabarovsk|48.45|135.12|162|RU
Naypyidaw|19.77|96.12|22|MM
Kayseri|38.73|35.49|24|TR
Bur Said|31.26|32.29|21|EG
Sorocaba|-23.49|-47.47|9|BR
Kisangani|0.52|25.22|92|CD
Utsunomiya|36.55|139.87|8|JP
Novo Hamburgo|-29.71|-51.14|9|BR
Kerman|30.3|57.08|4|IR
Rizhao|35.43|119.45|11|CN
Surakarta|-7.56|110.83|3|ID
Kirkuk|35.47|44.39|13|IQ
Mar del Plata|-38.0|-57.58|170|AR
Raurkela|22.23|84.83|0|IN
Hermosillo|29.1|-110.95|171|MX
Ajmer|26.45|74.64|0|IN
Bahawalpur|29.39|71.67|1|PK
Dresden|51.05|13.75|62|DE
Richmond|37.55|-77.45|25|US
Concepcion|-36.83|-73.05|38|CL
Zaragoza|41.65|-0.89|111|ES
Hungnam|39.82|127.62|37|KP
Luxor|25.7|32.65|21|EG
Tiruppur|11.08|77.33|0|IN
Salerno|40.68|14.77|66|IT
Jiujiang|29.73|115.98|11|CN
Arlington|32.68|-97.02|19|US
Rasht|37.3|49.63|4|IR
Qui Nhon|13.78|109.18|17|VN
Sargodha|32.09|72.67|1|PK
Nellore|14.44|79.99|0|IN
Fresno|36.75|-119.77|51|US
El Mansura|31.05|31.38|21|EG
Yangzhou|32.4|119.43|11|CN
Xingyi|25.09|104.89|12|CN
Malaga|36.72|-4.42|111|ES
Yuci|37.68|112.73|11|CN
Kuching|1.53|110.33|172|MY
Niigata|37.92|139.04|8|JP
Newcastle|55.0|-1.6|64|GB
Kagoshima|31.59|130.56|8|JP
Linfen|36.08|111.52|11|CN
Jiangmen|22.58|113.08|11|CN
Orenburg|51.78|55.11|86|RU
Libreville|0.39|9.46|173|GA
Guntur|16.33|80.45|0|IN
Novokuznetsk|53.75|87.11|174|RU
Siping|43.17|124.33|28|CN
Cangzhou|38.32|116.87|11|CN
Constantine|36.36|6.6|42|DZ
New Orleans|30.0|-90.04|19|US
Makhachkala|42.98|47.5|20|RU
Matsuyama|33.85|132.77|8|JP
São Luís|-2.52|-44.27|34|BR
Leipzig|51.34|12.41|62|DE
St. Petersburg|27.77|-82.68|25|US
Trujillo|-8.12|-79.02|5|PE
Göteborg|57.75|12.0|175|SE
Ribeirao Preto|-21.17|-47.83|9|BR
Jincheng|35.5|112.83|11|CN
Al Hufuf|25.35|49.59|18|SA
Hartford|41.77|-72.68|25|US
Bordeaux|44.85|-0.6|96|FR
Siliguri|26.72|88.46|0|IN
Vinh|18.7|105.68|17|VN
Bouake|7.69|-5.03|26|CI
St. Paul|44.94|-93.08|19|US
Bhavnagar|21.78|72.13|0|IN
Shashi|30.32|112.23|11|CN
Beira|-19.82|34.87|84|MZ
Xinyu|27.8|114.93|11|CN
Kanazawa|36.56|136.64|8|JP
Pereira|4.81|-75.68|7|CO
Braga|41.55|-8.42|132|PT
Matola|-25.97|32.46|84|MZ
Ryazan|54.62|39.72|20|RU
Lipetsk|52.62|39.64|20|RU
Tabuk|28.38|36.55|18|SA
Santiago de Cuba|20.03|-75.82|52|CU
Puerto la Cruz|10.17|-64.68|49|VE
Basel|47.58|7.59|140|CH
Guwahati|26.16|91.77|0|IN
Shuangyashan|46.67|131.35|28|CN
Chongjin|41.78|129.79|37|KP
Suez|30.0|32.55|21|EG
Trabzon|40.98|39.72|24|TR
Londrina|-23.3|-51.18|9|BR
Uyo|5.01|7.85|16|NG
Astrakhan|46.35|48.05|176|RU
Changhua|24.07|120.51|15|TW
Wuwei|37.93|102.64|12|CN
Kota Kinabalu|5.98|116.11|172|MY
Bristol|51.45|-2.58|64|GB
Eskisehir|39.79|30.53|24|TR
Jian|27.13|115.0|11|CN
Port Sudan|19.62|37.22|29|SD
Cancun|21.17|-86.83|177|MX
Tirunelveli|8.73|77.69|0|IN
Stockton|37.96|-121.29|51|US
Andijon|40.79|72.34|53|UZ
Shivamogga|13.93|75.56|0|IN
Bikaner|28.03|73.33|0|IN
Liaoyuan|42.9|125.13|28|CN
Ujjain|23.19|75.79|0|IN
Saharanpur|29.97|77.55|0|IN
Uberlandia|-18.9|-48.28|9|BR
Salta|-24.78|-65.42|178|AR
Skopje|42.0|21.43|179|MK
Albany|42.67|-73.82|25|US
Rochester|43.17|-77.62|25|US
Bhatpara|22.85|88.52|0|IN
Catania|37.5|15.08|66|IT
Gulbarga|17.35|76.82|0|IN
Ife|7.48|4.56|16|NG
Fargona|40.39|71.78|53|UZ
Al Hillah|32.47|44.42|13|IQ
Tula|54.2|37.63|20|RU
Gaza|31.53|34.45|180|PS
Sialkote|32.52|74.56|1|PK
Nagano|36.65|138.17|8|JP
Oyo|7.85|3.93|16|NG
Palu|-0.91|119.83|87|ID
Tuxtla Gutierrez|16.75|-93.15|36|MX
Samarinda|-0.5|117.15|87|ID
Saarbrucken|49.25|6.97|62|DE
Liege|50.63|5.58|143|BE
Karbala|32.61|44.02|13|IQ
Homyel|52.43|31.0|181|BY
Sao Jose dos Pinhais|-25.57|-49.18|9|BR
Kashgar|39.48|75.97|182|CN
Tomsk|56.49|84.98|183|RU
Jiaojing|28.68|121.45|11|CN
Irbid|32.55|35.85|101|JO
Kemerovo|55.34|86.09|174|RU
Ismailia|30.59|32.26|21|EG
Edinburgh|55.95|-3.22|64|GB
Anqing|30.5|117.05|11|CN
Davangere|14.47|75.92|0|IN
Mazatlán|29.02|-110.13|171|MX
Canoas|-29.92|-51.18|9|BR
Akola|20.71|77.01|0|IN
Dayton|39.75|-84.2|25|US
Kikwit|-5.03|18.85|10|CD
Mwanza|-2.52|32.93|41|TZ
Juiz de Fora|-21.77|-43.37|9|BR
Butterworth|5.42|100.4|68|MY
Iligan|8.17|124.22|6|PH
Moshi|-3.34|37.34|41|TZ
Arak|34.08|49.7|4|IR
Chandrapur|19.97|79.3|0|IN
Naberezhnyye Chelny|55.7|52.32|20|RU
Tyumen|57.14|65.53|86|RU
Tacoma|47.21|-122.52|51|US
Bloemfontein|-29.12|26.23|40|ZA
Zhaotang|27.32|103.72|12|CN
Kenitra|34.27|-6.58|30|MA
Reynosa|26.08|-98.3|184|MX
Naga|13.62|123.18|6|PH
Kirov|58.59|49.67|185|RU
Durango|24.03|-104.67|48|MX
Hengshui|37.72|115.7|11|CN
Bello|6.33|-75.57|7|CO
Yazd|31.92|54.37|4|IR
Malatya|38.37|38.3|24|TR
Matamoros|25.88|-97.5|184|MX
Akron|41.07|-81.52|25|US
Taoyuan|24.99|121.31|15|TW
Manado|1.48|124.85|87|ID
Xuchang|34.02|113.82|11|CN
Feira de Santana|-12.25|-38.97|32|BR
Chlef|36.17|1.32|42|DZ
Iquitos|-3.75|-73.25|5|PE
Ado Ekiti|7.63|5.22|16|NG
Panzhihua|26.55|101.73|12|CN
Udaipur|24.6|73.73|0|IN
Wiesbaden|50.08|8.25|62|DE
Cheboksary|56.13|47.25|20|RU
Keelung|25.13|121.73|15|TW
Yichun|47.7|128.9|28|CN
Abeokuta|7.16|3.35|16|NG
La Plata|-34.91|-57.96|170|AR
Chaoyang|41.55|120.42|11|CN
Balikpapan|-1.25|116.83|87|ID
Hamah|35.15|36.73|46|SY
Shymkent|42.32|69.6|97|KZ
Al Ladhiqiyah|35.54|35.78|46|SY
Herat|34.33|62.17|31|AF
Jambi|-1.59|103.61|3|ID
Xalapa|19.53|-96.92|36|MX
Otsu|35.01|135.87|8|JP
Tongling|30.95|117.78|11|CN
Khomeini Shahr|32.7|51.47|4|IR
Bilaspur|22.09|82.16|0|IN
Tuticorin|8.82|78.13|0|IN
Pohang|36.02|129.37|27|KR
Valparaiso|-33.05|-71.62|38|CL
Stamford|41.05|-73.54|25|US
San Juan|-31.55|-68.52|186|AR
Macapá|0.03|-51.05|60|BR
Katsina|12.99|7.6|16|NG
Aurora|39.7|-104.81|56|US
Sanliurfa|37.17|38.79|24|TR
Gold Coast|-28.08|153.45|79|AU
Bologna|44.5|11.34|66|IT
Likasi|-10.97|26.78|92|CD
Colorado Springs|38.86|-104.79|56|US
Bryansk|53.26|34.43|20|RU
An Nasiriyah|31.04|46.27|13|IQ
Chaozhou|23.68|116.63|11|CN
Gaya|24.8|85.0|0|IN
Arak|25.28|3.75|42|DZ
Hisar|29.17|75.73|0|IN
Dhule|20.9|74.77|0|IN
Nagasaki|32.76|129.89|8|JP
Zhaoqing|23.05|112.45|11|CN
Akure|7.25|5.2|16|NG
Asyut|27.19|31.18|21|EG
Freetown|8.47|-13.23|187|SL
Bamenda|5.96|10.15|65|CM
Kolwezi|-10.72|25.47|92|CD
Sukkur|27.71|68.85|1|PK
Ivanovo|57.01|41.01|20|RU
Luohe|33.57|114.03|11|CN
Santa Marta|11.25|-74.2|7|CO
Knoxville|35.97|-83.92|25|US
Mariupol|47.1|37.56|83|UA
Ibague|4.44|-75.23|7|CO
Lowell|42.63|-71.32|25|US
Zhuozhou|39.54|115.79|11|CN
Thai Nguyen|21.6|105.83|17|VN
Bandar-e-Abbas|27.2|56.27|4|IR
Jundiai|-23.2|-46.88|9|BR
Kitchener|43.45|-80.5|110|CA
Ardabil|38.25|48.3|4|IR
Oita|33.24|131.6|8|JP
Mataram|-8.58|116.14|87|ID
Luhansk|48.57|39.33|83|UA
Bari|41.11|16.87|66|IT
Oshogbo|7.77|4.56|16|NG
Shuozhou|39.3|112.42|11|CN
Yanji|42.88|129.51|28|CN
Oujda|34.69|-1.91|30|MA
Douma|33.58|36.4|46|SY
Binjai|3.62|98.5|3|ID
Gifu|35.42|136.76|8|JP
Tanta|30.79|31.0|21|EG
Sohag|26.55|31.7|21|EG
Syracuse|43.05|-76.15|25|US
Yining|43.9|81.35|182|CN
Kaliningrad|54.7|20.5|188|RU
Pasay City|14.55|121.0|6|PH
Kitwe|-12.81|28.22|85|ZM
Jalalabad|34.44|70.44|31|AF
Awka|6.21|7.07|16|NG
Sunchon|39.42|125.94|37|KP
Mawlamyine|16.5|97.67|22|MM
Jingmen|31.03|112.1|11|CN
Quetzaltenango|14.83|-91.52|104|GT
Qazvin|36.27|50.0|4|IR
Vina del Mar|-33.03|-71.54|38|CL
Kursk|51.74|36.19|20|RU
Leicester|52.63|-1.13|64|GB
Qitaihe|45.8|130.85|28|CN
Bradford|53.8|-1.75|64|GB
Oaxaca|17.08|-96.67|36|MX
Oceanside|33.22|-117.33|51|US
Ostrava|49.83|18.25|189|CZ
Southend-on-Sea|51.55|0.72|64|GB
Bissau|11.87|-15.6|190|GW
Wakayama|34.22|135.17|8|JP
Villahermosa|18.0|-92.9|36|MX
Ndola|-13.0|28.65|85|ZM
Buraydah|26.37|43.96|18|SA
Huancayo|-12.08|-75.2|5|PE
Kollam|8.9|76.57|0|IN
Santa Fe|-31.62|-60.69|81|AR
Tsu|34.72|136.52|8|JP
Kota Baharu|6.12|102.23|68|MY
Niyala|12.06|24.89|29|SD
Erzurum|39.92|41.29|24|TR
Xuanhua|40.59|115.02|11|CN
Ballari|15.15|76.92|0|IN
Comilla|23.47|91.17|2|BD
Pasadena|29.66|-95.15|19|US
Toledo|41.67|-83.58|25|US
Zanzibar|-6.16|39.2|41|TZ
Blida|36.42|2.83|42|DZ
Iloilo|10.71|122.55|6|PH
Chiayi|23.48|120.44|15|TW
Nampula|-15.14|39.29|84|MZ
San Lorenzo|-25.34|-57.52|113|PY
Hail|27.52|41.7|18|SA
Southampton|50.9|-1.4|64|GB
Jingdezhen|29.27|117.18|11|CN
Izmit|40.78|29.93|24|TR
Campina Grande|-7.23|-35.88|34|BR
Tver|56.86|35.89|20|RU
Dezhou|37.45|116.3|11|CN
Ahmednagar|19.11|74.75|0|IN
Campos|-21.75|-41.32|9|BR
Brno|49.2|16.61|189|CZ
Wichita|37.72|-97.33|19|US
Qaraghandy|49.88|73.12|97|KZ
Chengde|40.96|117.93|11|CN
Caxias do Sul|-29.18|-51.17|9|BR
Zhoukou|33.63|114.63|11|CN
Putian|25.43|119.02|11|CN
Kahramanmaras|37.61|36.95|24|TR
Nizhny Tagil|57.92|59.97|86|RU
Changping|40.22|116.19|11|CN
Port Louis|-20.17|57.5|191|MU
Damanhûr|31.05|30.47|21|EG
Pasto|1.21|-77.28|7|CO
Kassala|15.46|36.39|29|SD
Linxia|35.6|103.2|12|CN
Resistencia|-27.46|-58.99|81|AR
Murcia|37.98|-1.13|111|ES
Bengkulu|-3.8|102.27|3|ID
Longyan|25.18|117.03|11|CN
Bakersfield|35.37|-119.02|51|US
Foz do Iguacu|-25.52|-54.53|9|BR
Manizales|5.06|-75.52|7|CO
Garoua|9.3|13.39|65|CM
Mazar-e Sharif|36.7|67.1|31|AF
Sfax|34.75|10.72|69|TN
Shillong|25.57|91.88|0|IN
Las Palmas|28.1|-15.43|192|ES
Larkana|27.56|68.21|1|PK
Kaunas|54.95|23.88|193|LT
El Minya|28.09|30.75|21|EG
Glendale|33.58|-112.2|47|US
Joliet|41.53|-88.11|19|US
Belfast|54.6|-5.96|64|GB
Hargeysa|9.56|44.07|109|-99
Grand Rapids|42.96|-85.67|45|US
San Mateo|37.56|-122.31|51|US
Latur|18.4|76.57|0|IN
Bhagalpur|25.23|86.98|0|IN
Mazatlan|23.22|-106.42|142|MX
Sheikhu Pura|31.72|73.99|1|PK
Trablous|34.42|35.87|61|LB
Jeju|33.51|126.52|27|KR
Piura|-5.21|-80.63|5|PE
Manama|26.24|50.58|194|BH
Baguio City|16.43|120.57|6|PH
Pingtung|22.68|120.48|15|TW
Sao Jose do Rio Preto|-20.8|-49.39|9|BR
Bhilwara|25.35|74.64|0|IN
Nantes|47.21|-1.59|96|FR
Maturin|9.75|-63.17|49|VE
Strasbourg|48.58|7.75|96|FR
Weihai|37.5|122.1|11|CN
Tokushima|34.07|134.55|8|JP
Annaba|36.92|7.76|42|DZ
Longxi|35.05|104.64|12|CN
Zanjan|36.67|48.5|4|IR
Calabar|4.96|8.33|16|NG
Ulan Ude|51.82|107.62|166|RU
Wuzhou|23.48|111.32|12|CN
Tumakuru|13.33|77.1|0|IN
Surgut|61.26|73.43|86|RU
Rahim Yar Khan|28.42|70.3|1|PK
Volta Redonda|-22.52|-44.09|9|BR
Mykolayiv|46.97|31.98|83|UA
Khorramabad|33.48|48.35|4|IR
Al Ayn|24.23|55.74|163|AE
Baicheng|45.62|122.82|28|CN
Kurnool|15.83|78.03|0|IN
Stavropol|45.05|41.98|20|RU
Muzaffarnagar|29.49|77.7|0|IN
Vinnytsya|49.23|28.48|83|UA
Oshawa|43.88|-78.85|110|CA
Coventry|52.42|-1.5|64|GB
Villavicencio|4.15|-73.63|7|CO
Nha Trang|12.25|109.17|17|VN
Nizamabad|18.67|78.1|0|IN
Sevastapol|44.6|33.46|195|UA
Bobo Dioulasso|11.18|-4.29|107|BF
Nazret|8.55|39.27|35|ET
Celaya|20.53|-100.8|36|MX
Banda Aceh|5.55|95.32|3|ID
Vancouver|45.63|-122.64|51|US
Mahilyow|53.9|30.32|181|BY
Pasuruan|-7.63|112.9|3|ID
Tamale|9.4|-0.84|54|GH
Denizli|37.77|29.08|24|TR
San Cristobal|7.77|-72.25|49|VE
Sandakan|5.84|118.11|172|MY
Jhang|31.28|72.32|1|PK
Asahikawa|43.76|142.38|8|JP
Vladikavkaz|43.05|44.67|20|RU
London|42.97|-81.25|110|CA
Yaan|29.98|103.08|12|CN
Corrientes|-27.49|-58.81|81|AR
Irapuato|20.67|-101.5|36|MX
Beni Suef|29.08|31.09|21|EG
Rajapalaiyam|9.42|77.58|0|IN
East London|-32.97|27.87|40|ZA
Ad Diwaniyah|31.99|44.92|13|IQ
Gent|51.03|3.7|143|BE
Americana|-22.75|-47.33|9|BR
Horlivka|48.3|38.05|83|UA
Tieling|42.3|123.82|11|CN
Seremban|2.71|101.94|68|MY
Cusco|-13.53|-71.97|5|PE
Manukau|-37.0|174.88|134|NZ
Vigo|42.22|-8.73|111|ES
Astana|51.18|71.43|97|KZ
Posadas|-27.36|-55.89|81|AR
Al Amarah|31.84|47.15|13|IQ
Parbhani|19.27|76.76|0|IN
Chimbote|-9.07|-78.57|5|PE
Vitsyebsk|55.19|30.19|181|BY
Muzaffarpur|26.12|85.38|0|IN
Taraz|42.9|71.36|97|KZ
Sanandaj|35.3|47.02|4|IR
Bujumbura|-3.38|29.36|196|BI
Pristina|42.67|21.17|197|-99
El Obeid|13.18|30.22|29|SD
Bukavu|-2.51|28.84|92|CD
Chitungwiza|-18.0|31.1|70|ZW
Batangas|13.78|121.02|6|PH
Karlsruhe|49.0|8.4|62|DE
Arusha|-3.36|36.67|41|TZ
Mathura|27.5|77.67|0|IN
Mymensingh|24.75|90.38|2|BD
Baishan|41.9|126.43|28|CN
Takamatsu|34.34|134.04|8|JP
Piracicaba|-22.71|-47.64|9|BR
Kurgan|55.46|65.34|86|RU
Orel|52.97|36.07|20|RU
Patiala|30.32|76.38|0|IN
Toyama|36.7|137.23|8|JP
Belgorod|50.63|36.6|20|RU
Taubate|-23.02|-45.56|9|BR
Sochi|43.59|39.73|20|RU
Van|38.5|43.4|24|TR
Iasi|47.17|27.57|198|RO
Stoke|53.0|-2.18|64|GB
Guangyuan|32.43|105.87|12|CN
Brahmapur|19.32|84.8|0|IN
Iwaki|37.06|140.89|8|JP
Portsmouth|50.8|-1.08|64|GB
Kochi|33.56|133.54|8|JP
Laredo|27.51|-99.51|19|US
Baton Rouge|30.46|-91.14|19|US
Wonsan|39.16|127.43|37|KP
Khmelnytskyy|49.42|27.0|83|UA
Camaguey|21.38|-77.92|52|CU
Rouen|49.43|1.08|96|FR
Sarasota|27.34|-82.53|25|US
Brighton|50.83|-0.17|64|GB
Cabimas|10.43|-71.45|49|VE
Ciudad del Este|-25.52|-54.62|113|PY
Safi|32.32|-9.24|30|MA
Kuantan|3.83|103.32|68|MY
Shahjahanpur|27.88|79.91|0|IN
Legazpi|13.17|123.75|6|PH
Maringa|-23.41|-51.93|9|BR
Palma|39.57|2.65|111|ES
Plovdiv|42.15|24.75|199|BG
Makiyivka|48.03|37.97|83|UA
Sikar|27.61|75.14|0|IN
Neiva|2.93|-75.33|7|CO
Al Kut|32.49|45.83|13|IQ
Ipatinga|-19.48|-42.52|9|BR
Ciudad Bolivar|8.1|-63.6|49|VE
Miyazaki|31.92|131.42|8|JP
Kuala Terengganu|5.33|103.12|68|MY
Santiago del Estero|-27.78|-64.27|81|AR
Rohtak|28.9|76.58|0|IN
Pavlodar|52.3|76.95|97|KZ
Dezful|32.38|48.47|4|IR
Sunderland|54.92|-1.38|64|GB
Abadan|30.33|48.28|4|IR
Armenia|4.53|-75.68|7|CO
Angeles|15.15|120.55|6|PH
Vladimir|56.13|40.41|20|RU
Najran|17.51|44.13|18|SA
Gomez Palacio|25.57|-103.5|48|MX
Maebashi|36.39|139.07|8|JP
Kaluga|54.52|36.27|20|RU
Granada|37.16|-3.59|111|ES
Covington|39.08|-84.51|25|US
Nakuru|-0.28|36.07|39|KE
Smolensk|54.78|32.05|20|RU
Bielefeld|52.03|8.53|62|DE
El Faiyum|29.31|30.84|21|EG
Pachuca|20.17|-98.73|36|MX
Greensboro|36.07|-79.8|25|US
Aksu|41.15|80.25|182|CN
Holguin|20.89|-76.26|52|CU
Timisoara|45.76|21.22|198|RO
Augsburg|48.35|10.9|62|DE
Magnitogorsk|53.42|58.98|86|RU
Medani|14.4|33.52|29|SD
San Luis|-33.3|-66.35|200|AR
Bauru|-22.33|-49.08|9|BR
Antsirabe|-19.85|47.03|71|MG
La Coruña|43.33|-8.42|111|ES
Firozabad|27.15|78.39|0|IN
Kisumu|-0.09|34.75|39|KE
Volzhskiy|48.79|44.77|130|RU
Simferopol|44.95|34.1|195|UA
Hatay|36.23|36.12|24|TR
Kaesong|37.96|126.56|37|KP
Viet Tri|21.33|105.43|17|VN
Pucallpa|-8.37|-74.53|5|PE
Rajamahendravaram|17.03|81.79|0|IN
Qarshi|38.87|65.8|152|UZ
Eindhoven|51.43|5.5|112|NL
Gijon|43.53|-5.67|111|ES
Los Teques|10.42|-67.02|49|VE
Mengzi|23.36|103.41|12|CN
Saransk|54.17|45.18|20|RU
Wafangdian|39.63|122.0|11|CN
Bukittinggi|-0.3|100.36|3|ID
Galati|45.46|28.05|198|RO
Koriyama|37.41|140.38|8|JP
Poltava|49.57|34.57|83|UA
Yeosu|34.74|127.75|27|KR
Semey|50.43|80.28|97|KZ
Yoshkar Ola|56.64|47.87|20|RU
Barddhaman|23.25|87.86|0|IN
Ganca|40.68|46.35|55|AZ
Gujrat|32.58|74.08|1|PK
Misratah|32.38|15.1|90|LY
Craiova|44.33|23.83|198|RO
Allentown|40.6|-75.5|25|US
Akita|39.71|140.09|8|JP
Cordoba|37.88|-4.77|111|ES
Mardan|34.2|72.04|1|PK
Verona|45.44|10.99|66|IT
Mito|36.37|140.48|8|JP
Montes Claros|-16.72|-43.86|9|BR
Tepic|21.51|-104.88|142|MX
Cluj-Napoca|46.79|23.6|198|RO
Valladolid|41.65|-4.75|111|ES
Pelotas|-31.75|-52.33|9|BR
Chiang Mai|18.8|98.98|201|TH
Jember|-8.17|113.69|3|ID
Al Kharj|24.16|47.31|18|SA
Berkeley|37.87|-122.27|51|US
Tawau|4.27|117.9|172|MY
Valledupar|10.48|-73.25|7|CO
Riverside|33.94|-117.4|51|US
Spanish Town|17.98|-76.95|131|JM
Kingston upon Hull|53.75|-0.33|64|GB
Tlaxcala|19.32|-98.23|36|MX
Rampur|28.82|79.02|0|IN
Alicante|38.35|-0.48|111|ES
Wellington|-41.3|174.78|134|NZ
Tambov|52.73|41.43|20|RU
Osh|40.54|72.79|126|KG
Antofagasta|-23.65|-70.4|38|CL
Christchurch|-43.54|172.63|134|NZ
Bournemouth|50.73|-1.9|64|GB
Archangel|64.57|40.55|20|RU
Morioka|39.72|141.13|8|JP
Al Mubarraz|25.43|49.57|18|SA
Sungai Petani|5.65|100.48|68|MY
Chernihiv|51.5|31.3|83|UA
Brasov|45.65|25.61|198|RO
Chita|52.06|113.47|202|RU
Thies|14.81|-16.93|44|SN
Kakinada|16.97|82.24|0|IN
Panipat|29.4|76.97|0|IN
Everett|47.96|-122.2|51|US
Khujand|40.29|69.62|119|TJ
Halifax|44.65|-63.6|203|CA
Bafoussam|5.49|10.41|65|CM
Kasur|31.13|74.46|1|PK
Naltchik|43.5|43.62|20|RU
Sumy|50.92|34.78|83|UA
Porto Velho|-8.75|-63.9|204|BR
Bhuj|23.25|69.81|0|IN
Hakodate|41.79|140.74|8|JP
Harrisburg|40.27|-76.88|25|US
Huizhou|23.08|114.4|11|CN
Sagar|23.85|78.75|0|IN
Montpellier|43.61|3.87|96|FR
Cumana|10.45|-64.18|49|VE
Springfield|42.12|-72.58|25|US
Des Moines|41.58|-93.62|19|US
Sakarya|40.77|30.4|24|TR
Blumenau|-26.92|-49.09|9|BR
Mirput Khas|25.53|69.01|1|PK
Eldoret|0.52|35.27|39|KE
Hrodna|53.68|23.83|181|BY
Cherkasy|49.43|32.07|83|UA
Rangpur|25.75|89.28|2|BD
Constanta|44.2|28.61|198|RO
Zagazig|30.58|31.52|21|EG
Heidelberg|49.42|8.7|62|DE
Ljubljana|46.06|14.51|205|SI
Ar Ramadi|33.42|43.3|13|IQ
Oskemen|49.99|82.61|97|KZ
Bukhara|39.78|64.43|152|UZ
Alwar|27.55|76.6|0|IN
Shache|38.43|77.25|182|CN
Cuenca|-2.9|-79.0|50|EC
Aomori|40.83|140.71|8|JP
Franca|-20.53|-47.39|9|BR
Canberra|-35.28|149.13|127|AU
Ca Mau|9.18|105.15|17|VN
Meizhou|24.3|116.12|11|CN
Petropolis|-22.51|-43.2|9|BR
Middlesbrough|54.58|-1.23|64|GB
Santa Cruz de Tenerife|28.47|-16.25|192|ES
Bahia Blanca|-38.74|-62.27|170|AR
Welkom|-27.97|26.73|40|ZA
Fukushima|37.74|140.47|8|JP
Anapolis|-16.32|-48.96|9|BR
Zhytomyr|50.25|28.66|83|UA
Kherson|46.63|32.6|83|UA
Kaolack|14.15|-16.1|44|SN
Shahrisabz|39.06|66.83|152|UZ
Hulan Ergi|47.21|123.61|28|CN
Aswan|24.09|32.9|21|EG
Alor Setar|6.11|100.37|68|MY
Sukabumi|-6.91|106.9|3|ID
Batman|37.89|41.14|24|TR
Madison|43.07|-89.4|19|US
Dayr az Zawr|35.33|40.13|46|SY
Pematangsiantar|2.96|99.06|3|ID
Merida|8.4|-71.13|49|VE
Chemnitz|50.83|12.92|62|DE
Setif|36.18|5.4|42|DZ
Bejaia|36.76|5.07|42|DZ
Kosti|13.17|32.66|29|SD
Aizawl|23.71|92.72|0|IN
Aurora|41.77|-88.3|19|US
Monteria|8.76|-75.89|7|CO
Grenoble|45.18|5.72|96|FR
Ciudad Obregon|27.47|-109.92|171|MX
Charleroi|50.42|4.45|143|BE
Spokane|47.67|-117.42|51|US
Ciudad Victoria|23.72|-99.13|48|MX
Vitoria da Conquista|-14.85|-40.84|32|BR
Sumqayt|40.58|49.63|55|AZ
Ratlam|23.35|75.03|0|IN
Nakhon Ratchasima|15.0|102.1|201|TH
Murmansk|68.97|33.1|20|RU
Elazig|38.68|39.23|24|TR
Ponta Grossa|-25.09|-50.16|9|BR
Qoqon|40.54|70.94|53|UZ
Tasikmalaya|-7.33|108.21|3|ID
Bijapur|16.84|75.71|0|IN
Venice|45.44|12.33|66|IT
Kupang|-10.18|123.58|87|ID
Hangu|39.23|117.78|11|CN
Talcahuano|-36.72|-73.12|38|CL
San Sebastián|43.32|-1.98|111|ES
Victoria|48.43|-123.35|76|CA
Jining|41.03|113.08|12|CN
Metairie|29.98|-90.15|19|US
Modesto|37.66|-120.99|51|US
Batna|35.57|6.17|42|DZ
Heyuan|23.73|114.68|11|CN
Tirupati|13.65|79.42|0|IN
Qena|26.15|32.72|21|EG
Port Moresby|-9.46|147.19|206|PG
Chernivtsi|48.31|25.92|83|UA
Porto-Novo|6.48|2.62|138|BJ
Brest|52.1|23.7|181|BY
Metz|49.12|6.18|96|FR
Olongapo|14.83|120.28|6|PH
Cherepovets|59.14|37.91|20|RU
Windhoek|-22.57|17.08|207|NA
Malmö|55.58|13.03|175|SE
Reno|39.53|-119.82|51|US
Linz|48.32|14.29|208|AT
Pakalongan|-6.88|109.67|3|ID
Fort Wayne|41.08|-85.13|93|US
Umuahia|5.53|7.49|16|NG
Komsomolsk na Amure|50.55|137.02|162|RU
Bago|17.32|96.51|22|MM
Hamadan|34.8|48.52|4|IR
Mokpo|34.81|126.4|27|KR
Sari|36.55|53.1|4|IR
Yamagata|38.27|140.32|8|JP
Toulon|43.13|5.92|96|FR
Ica|-14.07|-75.73|5|PE
Gorgan|36.83|54.48|4|IR
Mbeya|-8.89|33.43|41|TZ
Iksan|35.94|126.95|27|KR
Barinas|8.6|-70.25|49|VE
Tacna|-18.0|-70.25|5|PE
Birjand|32.88|59.22|4|IR
Maroua|10.6|14.32|65|CM
Aktobe|50.28|57.17|209|KZ
Gombe|10.29|11.17|16|NG
Coatzacoalcos|18.12|-94.42|36|MX
Popayan|2.42|-76.61|7|CO
San Salvador de Jujuy|-24.18|-65.3|210|AR
Karimnagar|18.46|79.11|0|IN
Reading|51.47|-0.98|64|GB
Rio Branco|-9.97|-67.8|211|BR
Etawah|26.79|79.01|0|IN
Columbia|34.04|-80.9|25|US
Durham|36.0|-78.92|25|US
Kostroma|57.77|40.94|20|RU
Hampton|37.03|-76.35|25|US
Ondo|7.09|4.84|16|NG
Damaturu|11.75|11.97|16|NG
Taganrog|47.23|38.92|20|RU
Gorontalo|0.55|123.07|87|ID
Hat Yai|7.0|100.47|201|TH
Kanggye|40.97|126.6|37|KP
Chuxiong|25.04|101.55|12|CN
Cirebon|-6.73|108.57|3|ID
Charleston|32.79|-79.99|25|US
Long Xuyen|10.38|105.42|17|VN
Sanya|18.26|109.5|12|CN
Münster|51.97|7.62|62|DE
Xichang|27.88|102.3|12|CN
Rivne|50.62|26.25|83|UA
Tongchuan|35.08|109.03|12|CN
Rach Gia|10.02|105.09|17|VN
Bidar|17.92|77.52|0|IN
Anchorage|61.22|-149.9|212|US
Temuco|-38.73|-72.58|38|CL
Borujerd|33.92|48.8|4|IR
Vologda|59.21|39.92|20|RU
Kiel|54.33|10.13|62|DE
Chenzhou|25.8|113.03|11|CN
Uruapan|19.42|-102.07|36|MX
Suihua|46.63|126.98|28|CN
Sonipat|29.0|77.02|0|IN
Dire Dawa|9.59|41.86|35|ET
Yuxi|24.38|102.57|12|CN
Podolsk|55.38|37.53|20|RU
Corpus Christi|27.74|-97.4|19|US
Cranbourne|-38.1|145.28|14|AU
Balikesir|39.65|27.89|24|TR
Georgetown|6.8|-58.17|213|GY
Kashan|33.98|51.58|4|IR
Hafar al Batin|28.43|45.96|18|SA
Minna|9.62|6.55|16|NG
Phan Thiet|10.93|108.1|17|VN
Miami Beach|25.81|-80.13|25|US
Buon Me Thuot|12.67|108.05|17|VN
Petrozavodsk|61.85|34.28|20|RU
Fuyu|45.18|124.82|28|CN
Kohat|33.6|71.43|1|PK
Mbale|1.09|34.17|80|UG
Buenaventura|3.87|-77.05|7|CO
Sivas|39.75|37.03|24|TR
Sousse|35.83|10.63|69|TN
Varna|43.22|27.9|199|BG
Makurdi|7.73|8.53|16|NG
Guantanamo|20.15|-75.21|52|CU
Lexington|38.05|-84.5|25|US
Columbia|38.95|-92.33|19|US
Hebi|35.95|114.22|11|CN
Bauchi|10.31|9.84|16|NG
Thu Dau Mot|10.97|106.65|17|VN
Imphal|24.8|93.95|0|IN
Lincoln|40.82|-96.68|19|US
Elgin|42.04|-88.29|19|US
Jessore|23.17|89.2|2|BD
San Bernardo|-33.6|-70.7|38|CL
Gunsan|35.98|126.72|27|KR
Kirovohrad|48.5|32.26|83|UA
McAllen|26.2|-98.23|19|US
Nam Dinh|20.42|106.2|17|VN
Hapur|28.74|77.76|0|IN
Graz|47.08|15.41|208|AT
Morogoro|-6.82|37.66|41|TZ
Prokopyevsk|53.9|86.71|174|RU
Chimoio|-19.12|33.47|84|MZ
Kassel|51.3|9.5|62|DE
Varzea Grande|-15.65|-56.14|157|BR
Boise|43.61|-116.23|214|US
Hosapete|15.28|76.38|0|IN
Itajai|-26.9|-48.68|9|BR
Fukui|36.07|136.22|8|JP
Linchuan|27.97|116.36|11|CN
Limeira|-22.55|-47.4|9|BR
Wonju|37.36|127.94|27|KR
Raichur|16.21|77.36|0|IN
Ternopil|49.54|25.58|83|UA
Braunschweig|52.25|10.5|62|DE
Maseru|-29.32|27.48|215|LS
Sincelejo|9.29|-75.38|7|CO
Mirzapur|25.15|82.57|0|IN
Plymouth|50.39|-4.16|64|GB
Tehuacan|18.45|-97.38|36|MX
Santa Maria|-29.68|-53.8|9|BR
Udon Thani|17.4|102.79|201|TH
Paramaribo|5.84|-55.17|216|SR
Ensenada|31.87|-116.62|75|MX
Caruaru|-8.28|-35.98|43|BR
Orizaba|18.85|-97.13|36|MX
As Sib|23.68|58.18|149|OM
Manisa|38.63|27.44|24|TR
Winston-Salem|36.11|-80.26|25|US
Tegal|-6.87|109.12|3|ID
Sylhet|24.9|91.87|2|BD
Soc Trang|9.6|105.98|17|VN
Sambalpur|21.47|83.97|0|IN
Shimonoseki|33.97|130.95|8|JP
Dera Ghazi Khan|30.06|70.64|1|PK
Sahiwal|30.67|73.11|1|PK
Dzerzhinsk|56.25|43.46|20|RU
Freiburg|48.0|7.87|62|DE
Sapele|5.89|5.68|16|NG
Daloa|6.89|-6.45|26|CI
Al Jubayl|27.0|49.65|18|SA
Kediri|-7.79|112.0|3|ID
Santa Clara|22.4|-79.97|52|CU
Ibb|13.98|44.17|57|YE
Uberaba|-19.78|-47.95|9|BR
Tacloban|11.25|125.0|6|PH
Santa Ana|-13.76|-65.58|58|BO
Juliaca|-15.5|-70.14|5|PE
Yanbu al Bahr|24.09|38.05|18|SA
Pamplona|42.82|-1.65|111|ES
Al-Qatif|26.52|50.01|18|SA
Yumen|39.83|97.73|59|CN
Swansea|51.63|-3.95|64|GB
Århus|56.16|10.21|217|DK
Worcester|42.27|-71.8|25|US
Saidpur|25.8|89.0|2|BD
Los Mochis|25.79|-109.0|142|MX
Angarsk|52.56|103.92|166|RU
Turkmenabat|39.11|63.58|151|TM
Provo|40.25|-111.64|56|US
Tampere|61.5|23.75|218|FI
Ploiesti|44.95|26.04|198|RO
Khammam|17.28|80.16|0|IN
Syktyvkar|61.66|50.82|20|RU
Nis|43.33|21.9|197|RS
Novorossiysk|44.73|37.77|20|RU
Noginsk|64.48|91.23|155|RU
Mbandaka|0.04|18.26|10|CD
Hualien|23.98|121.6|15|TW
Nawabshah|26.25|68.4|1|PK
Cotabato|7.22|124.25|6|PH
Bharatpur|27.25|77.5|0|IN
Cascavel|-24.96|-53.46|9|BR
Vung Tau|10.36|107.08|17|VN
Iskenderun|36.58|36.17|24|TR
Itu|-23.26|-47.3|9|BR
Er Rachidia|31.94|-4.45|30|MA
Nukus|42.47|59.62|152|UZ
Cagliari|39.22|9.1|66|IT
Petrolina|-9.38|-40.51|43|BR
Ogden|41.23|-111.97|56|US
Oruro|-17.98|-67.13|58|BO
Ambon|-3.72|128.2|219|ID
Little Rock|34.74|-92.33|19|US
Hyeson|41.39|128.19|37|KP
Pondicherry|11.93|79.83|0|IN
Magdeburg|52.13|11.62|62|DE
Taiping|4.86|100.72|68|MY
Quillacollo|-17.4|-66.28|58|BO
Liaocheng|36.43|115.97|11|CN
Parana|-31.73|-60.53|81|AR
Quzhou|28.97|118.87|11|CN
Baqubah|33.75|44.66|13|IQ
Lancaster|34.7|-118.14|51|US
Trenton|40.22|-74.74|25|US
Hachinohe|40.51|141.54|8|JP
Nyanza|-2.35|29.74|129|RW
Karnal|29.68|76.97|0|IN
Sasebo|33.16|129.72|8|JP
San Pablo|14.07|121.32|6|PH
Shreveport|32.5|-93.77|19|US
Messina|38.2|15.55|66|IT
Lubeck|53.87|10.67|62|DE
Okara|30.81|73.45|1|PK
Narayanganj|23.62|90.5|2|BD
Oviedo|43.35|-5.83|111|ES
Oostanay|53.22|63.63|220|KZ
Haeju|38.04|125.71|37|KP
Sucre|-19.04|-65.26|58|BO
Iquique|-20.25|-70.13|38|CL
Rancagua|-34.17|-70.74|38|CL
Juazeiro do Norte|-7.21|-39.32|34|BR
Ivano-Frankivsk|48.93|24.71|83|UA
Mobile|30.68|-88.05|19|US
Gueckedou|8.55|-10.15|72|GN
Banja Luka|44.78|17.18|146|BA
Chon Buri|13.4|101.0|201|TH
Neyshabur|36.22|58.82|4|IR
Groznyy|43.32|45.7|20|RU
Hailar|49.2|119.7|11|CN
Saint-Etienne|45.43|4.38|96|FR
El Fasher|13.63|25.35|29|SD
Yakutsk|62.03|129.74|221|RU
Butembo|0.13|29.28|92|CD
Novi Sad|45.25|19.85|197|RS
Al Khalil|31.54|35.1|222|PS
Cabanatuan|15.5|120.96|6|PH
Sterlitamak|53.63|55.96|86|RU
Myeik|12.45|98.61|22|MM
Miri|4.4|113.98|172|MY
Thanjavur|10.77|79.15|0|IN
Nagercoil|8.18|77.43|0|IN
Hami|42.83|93.52|59|CN
Velikiy Novgorod|58.5|31.33|20|RU
Wuhai|39.66|106.81|12|CN
Bandar Seri Begawan|4.88|114.93|223|BN
Chuncheon|37.87|127.73|27|KR
Ambato|-1.27|-78.62|50|EC
Uitenhage|-33.76|25.39|40|ZA
Matsumoto|36.24|137.97|8|JP
Debrecen|47.53|21.63|224|HU
Alajuela|10.02|-84.23|154|CR
Tanga|-5.07|39.09|41|TZ
Colombo|6.93|79.86|225|LK
Xinzhou|38.41|112.72|11|CN
Mutare|-18.97|32.65|70|ZW
Palm Springs|33.78|-116.53|51|US
Pathein|16.77|94.75|22|MM
Monclova|26.9|-101.42|48|MX
Sabzewar|36.22|57.63|4|IR
Palmas|-10.24|-48.29|226|BR
Pescara|42.46|14.22|66|IT
Owerri|5.49|7.03|16|NG
Luton|51.88|-0.42|64|GB
Mubi|10.27|13.27|16|NG
Petropavlovsk|54.88|69.22|97|KZ
Poza Rica de Hidalgo|20.55|-97.47|36|MX
Pathankot|32.27|75.72|0|IN
Le Havre|49.5|0.1|96|FR
Dili|-8.56|125.58|227|TL
Neuquen|-38.95|-68.06|178|AR
Itabuna|-14.79|-39.28|32|BR
Jackson|32.3|-90.18|19|US
Trieste|45.65|13.8|66|IT
Braila|45.29|27.97|198|RO
Qyzylorda|44.8|65.46|220|KZ
St. Charles|38.78|-90.51|19|US
Matadi|-5.82|13.45|10|CD
Babruysk|53.13|29.19|181|BY
Sekondi|4.94|-1.7|54|GH
Nicosia|35.17|33.37|228|CY
Lubbock|33.58|-101.88|19|US
Nacala|-14.52|40.72|84|MZ
Lutsk|50.75|25.33|83|UA
Beni|0.49|29.45|92|CD
Springs|-26.27|28.43|40|ZA
San Pedro de Macoris|18.45|-69.3|73|DO
Al Fallujah|33.35|43.78|13|IQ
Zinder|13.8|8.98|123|NE
Kondoz|36.73|68.87|31|AF
Amol|36.47|52.36|4|IR
Nizhnekamsk|55.64|51.82|20|RU
Kosice|48.73|21.25|229|SK
Oradea|47.05|21.92|198|RO
Miskolc|48.1|20.78|224|HU
Thai Binh|20.45|106.33|17|VN
Koblenz|50.35|7.6|62|DE
Mandya|12.57|76.92|0|IN
Laiyang|36.97|120.71|11|CN
Biysk|52.53|85.18|168|RU
Tapachula|14.9|-92.27|36|MX
Santarem|-2.43|-54.7|230|BR
Kremenchuk|49.08|33.43|83|UA
Lancaster|40.04|-76.31|25|US
Pali|25.79|73.33|0|IN
Iwo|7.63|4.18|16|NG
Kirikkale|39.85|33.53|24|TR
Toamasina|-18.18|49.4|71|MG
Cap-Haitien|19.76|-72.21|67|HT
Blackpool|53.83|-3.05|64|GB
Abha|18.23|42.5|18|SA
Ksar El Kebir|35.02|-5.91|30|MA
Blagoveshchensk|50.27|127.53|221|RU
Chattanooga|35.07|-85.25|25|US
Flint|43.01|-83.69|45|US
Shakhty|47.72|40.27|20|RU
Cadiz|10.96|123.31|6|PH
Machala|-3.26|-79.96|50|EC
Santa Ana|13.99|-89.56|139|SV
Oral|51.27|51.33|231|KZ
Ijebu Ode|6.82|3.92|16|NG
Rockford|42.27|-89.07|19|US
Rennes|48.1|-1.67|96|FR
Monywa|22.1|95.15|22|MM
Campeche|19.83|-90.5|121|MX
Rybinsk|58.05|38.82|20|RU
Ulanhot|46.08|122.08|11|CN
San-Pedro|4.77|-6.64|26|CI
Imperatriz|-5.52|-47.49|34|BR
Agartala|23.84|91.28|0|IN
Greenville|34.85|-82.39|25|US
Timon|-5.11|-42.84|34|BR
La Romana|18.42|-68.97|73|DO
Linhai|28.85|121.12|11|CN
Acarigua|9.58|-69.2|49|VE
Boa Vista|2.82|-60.67|232|BR
Mossoro|-5.19|-37.34|34|BR
Formosa|-26.17|-58.18|81|AR
Barisal|22.7|90.37|2|BD
Columbus|32.47|-84.98|25|US
Biskra|34.86|5.73|42|DZ
Chiniot|31.72|72.98|1|PK
Lashkar Gah|31.58|64.36|31|AF
Wollongong|-34.42|150.89|127|AU
Governador Valadares|-18.87|-41.97|9|BR
Gedaref|14.04|35.38|29|SD
Tshikapa|-6.41|20.77|92|CD
Sibu|2.3|111.84|172|MY
Puri|19.82|85.9|0|IN
Owo|7.2|5.59|16|NG
Dindigul|10.38|78.0|0|IN
Haldia|22.03|88.06|0|IN
Rostock|54.07|12.15|62|DE
Yamoussoukro|6.82|-5.28|26|CI
Bergen|60.39|5.32|233|NO
Bojnurd|37.47|57.32|4|IR
Sidi bel Abbes|35.19|-0.64|42|DZ
Starsy Oskol|51.3|37.84|20|RU
Pokhara|28.26|83.97|118|NP
Meymaneh|35.93|64.77|31|AF
Presidente Prudente|-22.12|-51.39|9|BR
Dodoma|-6.18|35.75|41|TZ
Khon Kaen|16.42|102.83|201|TH
Kindu|-2.96|25.91|92|CD
Vitoria|42.85|-2.67|111|ES
Groningen|53.22|6.58|112|NL
Osnabrück|52.28|8.05|62|DE
Lansing|42.73|-84.55|45|US
Bulandshahr|28.41|77.85|0|IN
Bern|46.92|7.47|140|CH
Purnia|25.79|87.48|0|IN
Saint-Louis|16.02|-16.51|44|MR
Ubon Ratchathani|15.25|104.83|201|TH
Zicheng|30.3|111.5|11|CN
Maradi|13.49|7.1|123|NE
Thanh Hoa|19.82|105.8|17|VN
Burhanpur|21.3|76.13|0|IN
Kure|34.25|132.57|8|JP
Beer Sheva|31.25|34.83|115|IL
Santander|43.38|-3.8|111|ES
Gandhinagar|23.3|72.64|0|IN
Jinja|0.44|33.2|80|UG
Split|43.52|16.47|234|HR
Adiyaman|37.77|38.28|24|TR
Eugene|44.05|-123.1|51|US
Sete Lagoas|-19.45|-44.25|9|BR
Youngstown|41.1|-80.65|25|US
Montgomery|32.36|-86.28|19|US
Nassau|25.08|-77.35|235|BS
Al Jahra|29.34|47.66|100|KW
Al Mukalla|14.54|49.13|57|YE
Saskatoon|52.17|-106.67|236|CA
Jizzax|40.1|67.83|53|UZ
Skikda|36.88|6.9|42|DZ
Kofu|35.65|138.58|8|JP
Da Lat|11.93|108.42|17|VN
Santa Rosa|38.45|-122.7|51|US
Az Zawiyah|32.76|12.72|90|LY
Ilheus|-14.78|-39.05|32|BR
Korla|41.73|86.15|59|CN
Machilipatnam|16.2|81.18|0|IN
Tebingtinggi|3.33|99.13|3|ID
Al Khums|32.66|14.26|90|LY
Az Aubayr|30.39|47.71|13|IQ
Bila Tserkva|49.77|30.13|83|UA
Nanping|26.63|118.17|11|CN
Tubruq|32.08|23.96|90|LY
Curepipe|-20.32|57.52|191|MU
Portoviejo|-1.06|-80.46|50|EC
Armavir|45.0|41.13|20|RU
Beipiao|41.81|120.76|11|CN
Klaipeda|55.72|21.12|193|LT
Dhamar|14.56|44.39|57|YE
Lausanne|46.53|6.65|140|CH
Lalitpur|27.67|85.33|118|NP
Kushiro|42.97|144.37|8|JP
Marilia|-22.21|-49.95|9|BR
Bhiwani|28.81|76.13|0|IN
Butuan|8.95|125.54|6|PH
Jiutai|44.14|125.84|28|CN
Pskov|57.83|28.33|20|RU
Ann Arbor|42.3|-83.72|45|US
Sadiqabad|28.3|70.13|1|PK
Ninde|26.68|119.53|11|CN
Sanford|28.79|-81.28|25|US
Erfurt|50.97|11.03|62|DE
Khvoy|38.53|44.97|4|IR
Zumpango|19.81|-99.11|36|MX
Salem|42.52|-70.88|25|US
Tours|47.38|0.7|96|FR
Kabwe|-14.44|28.45|85|ZM
Moratuwa|6.78|79.88|225|LK
Qurghonteppa|37.84|68.77|119|TJ
Dumyat|31.42|31.82|21|EG
Rize|41.02|40.52|24|TR
Salem|44.93|-123.02|51|US
Ongole|15.56|80.05|0|IN
Hotan|37.1|79.93|182|CN
Bahir Dar|11.6|37.38|35|ET
Proddatur|14.75|78.57|0|IN
Valletta|35.9|14.51|237|MT
Nagaoka|37.45|138.86|8|JP
Bac Lieu|9.28|105.72|17|VN
Tallahassee|30.45|-84.28|25|US
Kimchaek|40.67|129.2|37|KP
Nancy|48.68|6.2|96|FR
Manpo|41.15|126.3|37|KP
Porbandar|21.67|69.67|0|IN
Aberdeen|57.17|-2.08|64|GB
Talca|-35.46|-71.67|38|CL
Madiun|-7.63|111.51|3|ID
Gusau|12.17|6.66|16|NG
Clermont-Ferrand|45.78|3.08|96|FR
Coral Springs|26.27|-80.27|25|US
Bacau|46.58|26.92|198|RO
Huntsville|34.72|-86.61|19|US
Arar|30.99|41.02|18|SA
Sikasso|11.32|-5.68|78|ML
Mainz|49.98|8.27|62|DE
Mayaguez|18.2|-67.14|77|PR
Cabo Frio|-22.89|-42.04|9|BR
Tema|5.64|0.01|54|GH
Kismaayo|-0.36|42.52|109|SO
Mbombela|-25.47|30.98|40|ZA
Takapuna|-36.79|174.78|134|NZ
Quang Ngai|15.15|108.83|17|VN
Norwich|52.63|1.3|64|GB
Tiarat|35.38|1.32|42|DZ
Singaraja|-8.12|115.09|87|ID
Coro|11.42|-69.68|49|VE
Fayetteville|35.06|-78.88|25|US
Maiquetia|10.6|-66.97|49|VE
Puerto Vallarta|20.68|-105.24|36|MX
Dasoguz|41.84|59.96|151|TM
Tarlac|15.48|120.58|6|PH
Gaborone|-24.65|25.91|238|BW
Padangsidempuan|1.39|99.27|3|ID
Salalah|17.03|54.09|149|OM
Punto Fijo|11.72|-70.21|49|VE
Engels|51.5|46.12|128|RU
Criciuma|-28.68|-49.39|9|BR
Shibin el Kom|30.59|30.9|21|EG
Pinrang|-3.79|119.65|87|ID
Biratnagar|26.48|87.28|118|NP
Petropavlovsk Kamchatskiy|53.06|158.62|239|RU
Laayoune|27.15|-13.2|240|MA
Bahraich|27.62|81.67|0|IN
Severodvinsk|64.57|39.83|20|RU
Kom Ombo|24.47|32.95|21|EG
San Miguel|13.48|-88.18|139|SV
Probolinggo|-7.75|113.15|3|ID
Divinopolis|-20.15|-44.9|9|BR
Anda|46.4|125.32|28|CN
Kutaisi|42.25|42.73|102|GE
Tlimcen|34.89|-1.32|42|DZ
Aydin|37.85|27.85|24|TR
Kolpino|59.73|30.65|20|RU
Springfield|37.18|-93.32|19|US
La Paz|24.14|-110.32|142|MX
Tangail|24.25|89.92|2|BD
Lampang|18.29|99.48|201|TH
Mallawi|27.73|30.84|21|EG
Las Tunas|20.96|-76.95|52|CU
Reggio di Calabria|38.11|15.64|66|IT
Quelimane|-17.88|36.89|84|MZ
Kramatorsk|48.72|37.53|83|UA
Turpan|42.94|89.17|59|CN
Fort Collins|40.56|-105.06|56|US
Boma|-5.83|13.05|10|CD
Amarillo|35.23|-101.83|19|US
Jinshi|29.63|111.85|11|CN
Arica|-18.5|-70.29|38|CL
Berbera|10.44|45.02|109|-99
Sittwe|20.14|92.88|22|MM
Angers|47.48|-0.53|96|FR
Davenport|41.55|-90.59|19|US
Salzburg|47.81|13.04|208|AT
Zabol|31.02|61.48|4|IR
Reims|49.25|4.03|96|FR
Batu Pahat|1.85|102.93|68|MY
Barrancabermeja|7.09|-73.85|7|CO
Rio Claro|-22.41|-47.56|9|BR
Bhusawal|21.02|75.83|0|IN
Bayamo|20.38|-76.64|52|CU
El Oued|33.37|6.86|42|DZ
Cordoba|18.92|-96.92|36|MX
Arapiraca|-9.75|-36.67|105|BR
Shishou|29.7|112.4|11|CN
Vellore|12.92|79.15|0|IN
Nandyal|15.52|78.48|0|IN
Manta|-0.98|-80.73|50|EC
Alappuzha|9.5|76.37|0|IN
Kalemie|-5.93|29.2|92|CD
Kamensk Uralskiy|56.42|61.94|86|RU
Nakhon Si Thammarat|8.4|99.97|201|TH
Malayer|34.32|48.85|4|IR
Zacatecas|22.77|-102.58|36|MX
Minatitlan|17.98|-94.53|36|MX
Castello|39.97|-0.05|111|ES
Szeged|46.25|20.15|224|HU
Parakou|9.34|2.62|138|BJ
Zlatoust|55.17|59.65|86|RU
Ouargla|31.97|5.34|42|DZ
Regina|50.45|-104.62|236|CA
Tanjungpinang|0.92|104.47|3|ID
Ziguinchor|12.59|-16.29|44|SN
Fianarantsoa|-21.43|47.08|71|MG
Ar Raqqah|35.93|39.02|46|SY
Turku|60.45|22.25|218|FI
Colima|19.23|-103.72|36|MX
Sao Carlos|-22.02|-47.89|9|BR
Modena|44.65|10.92|66|IT
Furth|49.47|11.0|62|DE
Singkawang|0.91|108.97|165|ID
Cachoeiro de Itapemirim|-20.85|-41.13|9|BR
Yuzhno Sakhalinsk|46.96|142.74|241|RU
Huangyan|28.65|121.25|11|CN
Salatiga|-7.31|110.49|3|ID
Burgas|42.51|27.47|199|BG
Waterbury|41.55|-73.05|25|US
El Tigre|8.89|-64.26|49|VE
Puerto Cabello|10.47|-68.17|49|VE
Saida|33.56|35.37|61|LB
Chilpancingo|17.55|-99.5|36|MX
Gangneung|37.76|128.9|27|KR
Oxford|51.77|-1.25|64|GB
Simla|31.1|77.17|0|IN
Pinar del Rio|22.42|-83.7|52|CU
Qinzhou|21.95|108.62|12|CN
Nablus|32.22|35.25|222|PS
Noginsk|55.87|38.48|20|RU
Balakovo|52.03|47.8|128|RU
Bida|9.08|6.01|16|NG
Fort-de-France|14.61|-61.08|242|MQ
Korhogo|9.46|-5.64|26|CI
Weinan|34.5|109.5|12|CN
Navoi|40.11|65.35|152|UZ
Varamin|35.32|51.65|4|IR
Port-of-Spain|10.65|-61.52|243|TT
Polokwane|-23.89|29.45|40|ZA
South Bend|41.68|-86.25|93|US
Tebessa|35.41|8.12|42|DZ
Hirosaki|40.57|140.47|8|JP
Syzran|53.17|48.48|106|RU
Pecs|46.08|18.22|224|HU
Sirjan|29.47|55.73|4|IR
Zhuanghe|39.68|122.96|11|CN
Djelfa|34.68|3.25|42|DZ
Sirsa|29.49|75.03|0|IN
Melbourne|28.08|-80.61|25|US
Taza|34.22|-4.02|30|MA
Lobito|-12.37|13.54|23|AO
Orleans|47.9|1.9|96|FR
Bo|7.97|-11.74|187|SL
Atyrau|47.11|51.92|244|KZ
Colon|9.37|-79.87|120|PA
Dunhua|43.35|128.22|28|CN
Ruse|43.85|25.97|199|BG
Fuyang|32.9|115.82|11|CN
Chirala|15.86|80.34|0|IN
Zamora|19.98|-102.28|36|MX
Obihiro|42.93|143.17|8|JP
Pitesti|44.86|24.88|198|RO
Lhasa|29.65|91.1|59|CN
Medinipur|22.33|87.15|0|IN
Jaffna|9.68|80.01|225|LK
Puqi|29.72|113.88|11|CN
Corum|40.52|34.95|24|TR
Kutahya|39.42|29.93|24|TR
Canton|40.8|-81.38|25|US
Salamanca|20.57|-101.2|36|MX
Jamalpur|24.9|89.95|2|BD
Como|45.81|9.08|66|IT
Puerto Montt|-41.47|-72.93|38|CL
Sinuiju|40.09|124.42|37|KP
Bandar-e Bushehr|28.92|50.83|4|IR
Temirtau|50.07|72.96|97|KZ
Zhaodong|46.08|125.98|28|CN
Benha|30.47|31.18|21|EG
Barra Mansa|-22.56|-44.17|9|BR
Tonk|26.15|75.79|0|IN
Fatehpur|25.88|80.8|0|IN
Aracatuba|-21.21|-50.45|9|BR
Cartagena|37.6|-0.98|111|ES
Maraba|-5.35|-49.12|60|BR
San Fernando|10.28|-61.46|243|TT
Ha Tinh|18.33|105.9|17|VN
Kendari|-3.96|122.6|87|ID
Chingola|-12.54|27.85|85|ZM
Ceerigaabo|10.58|47.33|109|
Martapura|-3.41|114.84|87|ID
Barlett|35.22|-89.84|19|US
Gabes|33.9|10.1|69|TN
Serang|-6.11|106.15|3|ID
Caserta|41.06|14.34|66|IT
Parma|44.81|10.32|66|IT
Gweru|-19.45|29.82|70|ZW
Angren|41.03|70.15|53|UZ
Sitapur|27.63|80.75|0|IN
Uvira|-3.37|29.14|92|CD
Tulua|4.09|-76.21|7|CO
Kigoma|-4.88|29.61|41|TZ
Crato|-7.23|-39.42|34|BR
Crato|-7.46|-63.04|63|BR
Passo Fundo|-28.25|-52.42|9|BR
El Jadida|33.26|-8.51|30|MA
As Samawah|31.31|45.28|13|IQ
Luzern|47.05|8.28|140|CH
Dagupan|16.05|120.34|6|PH
St.-Denis|-20.88|55.45|245|RE
Baghlan|36.14|68.7|31|AF
Zhangye|38.93|100.45|12|CN
Mulhouse|47.75|7.35|96|FR
Klerksdorp|-26.88|26.62|40|ZA
Oldenburg|53.13|8.22|62|DE
Keluang|2.04|103.32|68|MY
Navsari|20.85|72.92|0|IN
Cork|51.9|-8.5|246|IE
Simao|22.78|100.98|12|CN
Nova Friburgo|-22.26|-42.54|9|BR
Catamarca|-28.47|-65.78|247|AR
Yangmei|24.92|121.15|15|TW
Jalal Abad|40.94|73.0|126|KG
Budaun|28.03|79.09|0|IN
Abakan|53.7|91.45|155|RU
Tomakomai|42.65|141.55|8|JP
Harar|9.32|42.15|35|ET
Geneina|13.45|22.44|29|SD
Isparta|37.77|30.53|24|TR
Pizen|49.74|13.36|189|CZ
Malakal|9.54|31.66|248|SS
Bergamo|45.7|9.67|66|IT
Potosi|-19.57|-65.75|58|BO
Hong Gai|20.96|107.1|17|VN
Salamanca|40.97|-5.67|111|ES
Xiaogan|30.92|113.9|11|CN
Taunggyi|20.78|97.04|22|MM
Dese|11.13|39.63|35|ET
Dijon|47.33|5.03|96|FR
Paarl|-33.7|18.96|40|ZA
Muar|2.03|102.57|68|MY
Pagadian|7.85|123.51|6|PH
Patra|38.23|21.73|161|GR
Nakhodka|67.75|77.52|86|RU
Novocherkassk|47.42|40.08|20|RU
Orsk|51.21|58.63|86|RU
Arad|46.17|21.32|198|RO
Kragujevac|44.02|20.92|197|RS
Mostaganem|35.94|0.09|42|DZ
Rubtsovsk|51.52|81.21|168|RU
Coquimbo|-29.95|-71.34|38|CL
Termiz|37.23|67.27|152|UZ
Waukesha|43.01|-88.23|19|US
Obuasi|6.19|-1.66|54|GH
Nimes|43.83|4.35|96|FR
Funtua|11.52|7.32|16|NG
Cuddalore|11.72|79.77|0|IN
Hetauda|27.42|85.03|118|NP
Samarra|34.19|43.88|13|IQ
Gainesville|29.65|-82.33|25|US
Hoshiarpur|31.52|75.98|0|IN
Gemena|3.26|19.77|10|CD
Hinthada|17.65|95.47|22|MM
San Cristobal de Las Casas|16.75|-92.63|36|MX
Pingliang|35.53|106.68|12|CN
Prizren|42.23|20.75|197|
Hurghada|27.23|33.83|21|EG
Jamaame|0.07|42.75|109|SO
Thohoyandou|-22.95|30.48|40|ZA
Rustavi|41.57|45.05|102|GE
Baranavichy|53.14|26.01|181|BY
Kasama|-10.2|31.18|85|ZM
Ponce|18.0|-66.62|77|PR
Lakeville|44.65|-93.24|19|US
Rijeka|45.33|14.45|234|HR
Malabo|3.75|8.78|249|GQ
Savannah|32.02|-81.11|25|US
Tarija|-21.52|-64.75|58|BO
Konibodom|40.29|70.43|119|TJ
Chirchiq|41.45|69.56|53|UZ
Gonder|12.61|37.46|35|ET
Majene|-3.53|118.97|87|ID
Kanchipuram|12.83|79.72|0|IN
Sariwon|38.51|125.76|37|KP
Beian|48.24|126.48|28|CN
Xapeco|-27.1|-52.64|9|BR
Guaratingueta|-22.82|-45.19|9|BR
Arua|3.02|30.9|80|UG
Laoag|18.2|120.59|6|PH
Leon|12.44|-86.88|114|NI
San Cristobal|18.42|-70.11|73|DO
Cadiz|36.53|-6.23|111|ES
Moanda|-5.92|12.35|10|CD
El Arish|31.12|33.8|21|EG
Sibiu|45.8|24.14|198|RO
Kimberley|-28.75|24.77|40|ZA
Mahabad|36.77|45.72|4|IR
Norilsk|69.34|88.22|155|RU
Mwene-Ditu|-7.0|23.44|92|CD
Berezniki|59.42|56.76|86|RU
Bertoua|4.58|13.68|65|CM
Kattaqorgon|39.9|66.26|152|UZ
Nakhodka|42.84|132.89|162|RU
Manchester|43.0|-71.46|25|US
Ayacucho|-13.18|-74.22|5|PE
Marbella|36.52|-4.88|111|ES
Kovrov|56.36|41.33|20|RU
Huanuco|-9.92|-76.24|5|PE
Ayodhya|26.75|82.17|0|IN
Dingzhou|38.5|115.0|11|CN
Augusta|33.46|-81.98|25|US
Funchal|32.65|-16.88|250|PT
Myingyan|21.46|95.39|22|MM
Salinas|36.68|-121.64|51|US
Djougou|9.7|1.68|138|BJ
Battambang|13.1|103.2|74|KH
Silchar|24.79|92.79|0|IN
Deyang|31.13|104.4|12|CN
Jayapura|-2.53|140.7|219|ID
Odense|55.4|10.38|217|DK
Almeria|36.83|-2.43|111|ES
Abbotsford|49.05|-122.3|76|CA
York|53.97|-1.08|64|GB
Afyon|38.75|30.55|24|TR
Zenica|44.22|17.92|146|BA
Maragheh|37.42|46.22|4|IR
La Serena|-29.9|-71.25|38|CL
Wurzburg|49.8|9.95|62|DE
Dundee|56.47|-3.0|64|GB
Barrie|44.38|-79.7|110|CA
Hindupur|13.78|77.49|0|IN
Matsue|35.47|133.07|8|JP
Nzerekore|7.76|-8.83|72|GN
Caen|49.18|-0.35|96|FR
Burgos|42.35|-3.68|111|ES`.split('\n').forEach(l=>{const [n,a,b,z,cc]=l.split('|');let k=cc;try{k=DN?DN.of(cc):cc}catch(e){}const lab=n+' ('+k+')';if(have.has(lab)||!okTz(TZ[+z]))return;have.add(lab);CITIES.push({n:lab,lat:+a,lon:+b,tz:TZ[+z],r:''})});
})();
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
 return `<form class="setup pf" id="${id}" data-key="${key}"><div><h3>${title}</h3>
 ${withName?`<label class="l" for="${id}-n">Imię i nazwisko${withName=='req'?'':' (opcjonalnie)'}</label><input id="${id}-n" class="inp" value="${e(p.name||'')}" autocomplete="name" ${withName=='req'?'required':''}>`:''}
 <div class="row" style="margin-top:10px"><div><label class="l" for="${id}-d">Data urodzenia</label><input id="${id}-d" class="inp" type="date" required value="${e(p.date||'')}" min="1900-01-01" max="2099-12-31"></div>
 <div><label class="l" for="${id}-t">Godzina</label><input id="${id}-t" class="inp" type="time" value="${e(p.time||'')}"></div></div>
 <label class="tog"><input type="checkbox" id="${id}-nt" ${p.noTime?'checked':''}> <span>Nie znam godziny urodzenia</span></label></div>
 <div><label class="l" for="${id}-c">Miejsce urodzenia</label><div class="ac"><input id="${id}-c" class="inp" data-ac="1" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-cl" value="${e(p.place||'')}" placeholder="Zacznij pisać, np. Kraków" autocomplete="off" autocapitalize="words" spellcheck="false"><ul class="acl" id="${id}-cl" role="listbox" hidden></ul></div>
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
 const q=fold(place),c=q&&(CITIES.find(c=>fold(c.n)==q)||(q.length>=3&&CITIES.find(c=>fold(c.n).startsWith(q))));
 if(c){lat=c.lat;lon=c.lon;tz=c.tz;place=c.n;['la','lo'].forEach(k=>{const x=$('#'+id+'-'+k);if(x)x.value=''})}
 else if(!isNaN(la)&&!isNaN(lo)&&!q){if(Math.abs(la)>90||Math.abs(lo)>180){W.toast('Sprawdź współrzędne');return null}lat=la;lon=lo;tz=v('tz');manual=true;place=''}
 else if(!isNaN(la)&&!isNaN(lo)){lat=la;lon=lo;tz=v('tz');manual=true}
 else{W.toast(q?'Nie znam miejscowości „'+place+'”. Wybierz z listy albo podaj współrzędne':'Podaj miejsce urodzenia');return null}
 const p={name:v('n').trim(),date,time:noTime?'':v('t'),noTime,place,lat,lon,tz,manual,y,m,d,h,mi};
 S.prof[f.dataset.key]=p;W.save();return p;
}
/* ---- podpowiedzi miejscowości (własna lista, działa tak samo w Safari, Chrome i na telefonie) ---- */
function fold(t){return (t||'').toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function acMatches(t){const q=fold(t);if(!q)return CITIES.slice(0,8);
 const a=[],b=[];CITIES.forEach(c=>{const n=fold(c.n);if(n.startsWith(q))a.push(c);else if(fold(c.n.split(' (')[0]).includes(q))b.push(c)});return a.concat(b).slice(0,8)}
function acShow(inp){const ul=document.getElementById(inp.getAttribute('aria-controls'));if(!ul)return;const m=acMatches(inp.value);
 if(!m.length){ul.innerHTML=`<li class="none">Brak na liście. Podaj współrzędne poniżej.</li>`}
 else ul.innerHTML=m.map((c,i)=>`<li role="option" id="${ul.id}-${i}" data-city="${e(c.n)}" aria-selected="false">${e(c.n)}<span>${c.n.includes('(')?'':e(c.r||'')}</span></li>`).join('');
 ul.hidden=false;inp.setAttribute('aria-expanded','true');inp._ai=-1}
function acHide(inp){const ul=document.getElementById(inp.getAttribute('aria-controls'));if(ul)ul.hidden=true;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant')}
function acPick(inp,name){inp.value=name;acHide(inp);const f=inp.form;if(f){['la','lo'].forEach(k=>{const x=document.getElementById(f.id+'-'+k);if(x)x.value=''})}}
document.addEventListener('focusin',ev=>{const t=ev.target;if(t.dataset&&t.dataset.ac){acShow(t);if(t.value)t.select();if(innerWidth<700)setTimeout(()=>t.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'}),350)}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.dataset&&t.dataset.ac)acShow(t);
 const m=/^(.*)-(la|lo)$/.exec(t.id||'');if(m&&t.value.trim()){const c=document.getElementById(m[1]+'-c');if(c)c.value=''}});
document.addEventListener('focusout',ev=>{const t=ev.target;if(t.dataset&&t.dataset.ac)setTimeout(()=>{if(document.activeElement!==t)acHide(t)},150)});
document.addEventListener('pointerdown',ev=>{const li=ev.target.closest&&ev.target.closest('.acl li[data-city]');if(!li)return;ev.preventDefault();acPick(li.closest('.ac').querySelector('input'),li.dataset.city)});
document.addEventListener('keydown',ev=>{const t=ev.target;if(!t.dataset||!t.dataset.ac)return;const ul=document.getElementById(t.getAttribute('aria-controls'));if(!ul)return;const items=[...ul.querySelectorAll('li[data-city]')];
 if(ev.key=='ArrowDown'||ev.key=='ArrowUp'){ev.preventDefault();if(ul.hidden)acShow(t);if(!items.length)return;t._ai=((t._ai??-1)+(ev.key=='ArrowDown'?1:-1)+items.length)%items.length;items.forEach((li,i)=>li.setAttribute('aria-selected',i==t._ai));t.setAttribute('aria-activedescendant',items[t._ai].id);items[t._ai].scrollIntoView({block:'nearest'})}
 else if(ev.key=='Enter'&&!ul.hidden&&items.length){const i=t._ai>=0?t._ai:(fold(items[0].dataset.city).startsWith(fold(t.value))&&t.value?0:-1);if(i>=0){ev.preventDefault();acPick(t,items[i].dataset.city)}}
 else if(ev.key=='Escape')acHide(t)});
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
 if(htab=='sign'){const now=new Date();b.innerHTML=`<div class="synth" style="margin-top:16px"><h3>Dziś, ${now.toLocaleDateString('pl-PL',{day:'numeric',month:'long'})}</h3><p class="small">Bez danych urodzenia: Księżyc i planety względem znaku Słońca (metoda domów słonecznych).</p>${SIGNS.map((s,i)=>signDaily(i,now)).join('')}</div><p class="small mut">Dokładniejszy jest „Mój dzień”, liczony do twojego własnego horoskopu. Pełny horoskop dzienny dla każdego znaku (miłość, praca, pieniądze, zdrowie, rada dnia) znajdziesz w dziale <a href="../horoskop/dzienny/">Horoskop dzienny</a>.</p>`;return}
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
/* wejście z działu Zgodność w parze: #zgodnosc?a=RRRR-MM-DD,Imię&b=… wypełnia formularz synastrii */
function renderZgodnosc(){
 htab='syn';renderHoro();
 const q=(location.hash.split('?')[1]||'');
 q.split('&').forEach(x=>{const m=x.match(/^([ab])=([^,]*)(?:,(.*))?$/);if(!m)return;const id=m[1]=='a'?'pf1':'pf2';
  let d='',n='';try{d=decodeURIComponent(m[2]);n=m[3]?decodeURIComponent(m[3]):''}catch(e){return}
  if(/^\d{4}-\d{2}-\d{2}$/.test(d)){const el=$('#'+id+'-d');if(el)el.value=d}
  const ne=$('#'+id+'-n');if(ne&&n)ne.value=n.slice(0,40);});
}
W.views={zgodnosc:renderZgodnosc,horoskop:renderHoro,numerologia:renderNum,chinski:renderBazi,iching:renderIching,runy:renderRuny};
})();

if(['horoskop','chinski','numerologia','runy','iching','zgodnosc','milosc'].includes(location.hash.slice(1).split('?')[0]))W.route();
