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
