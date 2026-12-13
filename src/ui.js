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
