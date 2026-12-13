// Sennik: logika strony. Dane w dane.js (window.SENNIK).
{
const D = window.SENNIK, H = D.hasla;
const byId = Object.fromEntries(H.map(h => [h.id, h]));
const KAT = Object.fromEntries(D.kat.map(k => [k[0], k]));
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

// ---------- rozpoznawanie symboli w opisie snu ----------
// Rdzeń + typowa polska końcówka fleksyjna. Wygrywa najdłuższy pasujący rdzeń.
const END = new Set(('|a|e|i|o|u|y|em|om|ow|ami|ach|ie|iem|owi|owie|ek|ka|ki|ku|ke|kiem|kach|kami|ko|ce|ego|emu|ym|ych|ymi|im|imi|ej|ia|iu|ii|io|owe|owa|owy|owych|owym|owej|ne|na|ny|nym|nej|nych|ni|l|la|lo|li|ly|lem|lam|les|las|lam|c|m|sz|my|cie|ja|je|jac|jacy|nie|nia|niu|niem|ow|eczek|eczka|eczki|aki|ak|iami|iach|ach|eniu|enie|enia|ac|al|ala|alo|ali|aly|alem|alam|eli|ela|elem|elam|ilo|ila|il|ili|ilem|ilam|ac|uje|ujesz|owal|owala|y').split('|'));
const singles = [], phrases = [];
for (const h of H) for (const r of h.r) { const s = norm(r.trim()); if (!s) continue; (s.includes(' ') ? phrases : singles).push([s, h]); }

function lev(a, b, max = 1) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}
function analizuj(txt) {
  const t = norm(txt), toks = t.split(/[^a-z0-9]+/).filter(Boolean), found = new Map();
  const add = (h, pos) => { const f = found.get(h.id); if (f) f.n++; else found.set(h.id, { h, n: 1, pos }); };
  toks.forEach((w, i) => {
    let best = 0, hits = [];
    for (const [s, h] of singles) {
      if (s.length > w.length || !w.startsWith(s) || !END.has(w.slice(s.length))) continue;
      if (s.length > best) { best = s.length; hits = [h]; } else if (s.length === best && !hits.includes(h)) hits.push(h);
    }
    if (!hits.length && w.length >= 4) {
      for (const [s, h] of singles) {
        if (s.length < 4 || s.length > w.length + 1) continue;
        const ok = (END.has(w.slice(s.length)) && lev(w.slice(0, s.length), s) <= 1) || lev(w, s) <= 1;
        if (ok && !hits.includes(h)) hits.push(h);
      }
      hits = hits.slice(0, 2);
    }
    hits.forEach(h => add(h, i));
  });
  const fit = (w, s) => w.startsWith(s) && END.has(w.slice(s.length));
  for (const [s, h] of phrases) {
    const pw = s.split(' ');
    for (let i = 0; i + pw.length <= toks.length; i++) if (pw.every((x, j) => fit(toks[i + j], x))) { add(h, i); break; }
  }
  return { toks, list: [...found.values()].sort((a, b) => a.pos - b.pos) };
}

// Warianty hasła, które pasują do słów ze snu (np. „czarny kot”).
const STOP = new Set(['z','w','we','na','do','od','sie','ktos','cie','ty','twoj','twoja','przed','po','za','i','o','u','nad','pod','bez']);
function warianty(h, toks) {
  return h.w.filter(([nazwa]) => {
    const ws = norm(nazwa).split(/[^a-z0-9]+/).filter(x => x && !STOP.has(x));
    if (!ws.length || ws.some(x => x.length < 3) || (ws.length === 1 && ws[0].length < 5)) return false;
    return ws.every(x => { const p = x.slice(0, Math.max(3, Math.min(5, x.length - 2))); return toks.some(t => t.startsWith(p) || (p.length > 3 && t.includes(p))); });
  }).sort((a, b) => b[0].length - a[0].length).slice(0, 3);
}

// ---------- nastrój, noc, księżyc, liczby ----------
const EMO = [
  ['radosc', 'Radość', 1, 'Sen był pogodny, więc symbole czytamy od jasnej strony: coś w tobie dojrzewa do dobrej zmiany.'],
  ['spokoj', 'Spokój', 1, 'Spokój we śnie mówi, że z tą sprawą masz w sobie więcej zgody, niż się wydaje na jawie.'],
  ['zdziwienie', 'Zdziwienie', 0, 'Zaskoczenie we śnie często towarzyszy nowym pomysłom i zmianom, które dopiero się zaczynają.'],
  ['lek', 'Lęk', -1, 'Lęk we śnie nie jest przepowiednią. Pokazuje raczej, co cię dziś niepokoi i czego wolisz nie oglądać z bliska.'],
  ['smutek', 'Smutek', -1, 'Smutek we śnie to często pożegnanie z czymś, co się kończy, i miejsce na to, co przyjdzie.'],
  ['zlosc', 'Złość', -1, 'Złość we śnie bywa energią, której nie wyrażasz na jawie. Warto sprawdzić, na kogo naprawdę się gniewasz.'],
  ['wstyd', 'Wstyd', -1, 'Wstyd we śnie mówi o obawie przed oceną innych, zwykle większej, niż wymaga sytuacja.']
];
const EMOm = Object.fromEntries(EMO.map(e => [e[0], e]));
const TEMAT = {sny:'napięcie ostatnich dni, które umysł przerabia nocą', zwierzeta:'instynkty i ludzi, którzy cię otaczają', ludzie:'relacje z bliskimi', cialo:'poczucie siły, zdrowia i własnego wizerunku', dom:'poczucie bezpieczeństwa i twoje życie wewnętrzne', natura:'siły, na które nie masz pełnego wpływu', woda:'uczucia i to, jak sobie z nimi radzisz', jedzenie:'potrzeby, które domagają się zaspokojenia', miejsca:'etap życia, na którym teraz jesteś', podroze:'kierunek, w którym zmierzasz', wydarzenia:'zmiany i przełomy', pieniadze:'poczucie wartości i bezpieczeństwa', sacrum:'poszukiwanie sensu i spokoju sumienia', ubrania:'rolę, jaką odgrywasz wśród ludzi', kolory:'nastrój i energię tego czasu'};

const DNI = ['niedzieli', 'poniedziałku', 'wtorku', 'środy', 'czwartku', 'piątku', 'soboty'];
const DNI_NA = ['niedzielę', 'poniedziałek', 'wtorek', 'środę', 'czwartek', 'piątek', 'sobotę'];
const PLANETA = [
  ['Słońce', 'Sny o uznaniu, sukcesie i rodzinie. Dobre sny z tej nocy tradycja uważała za pomyślne.'],
  ['Księżyc', 'Sny uczuciowe, o domu i matce. Szybko się zacierają, warto je zapisać od razu.'],
  ['Mars', 'Sny o sporach, ambicjach i odwadze. Pokazują, gdzie zbiera się w tobie energia lub złość.'],
  ['Merkury', 'Sny o wiadomościach, rozmowach i podróżach. Często dotyczą spraw bieżących.'],
  ['Jowisz', 'Sny o rozwoju, pieniądzach i nadziei. Dobry znak dla planów.'],
  ['Wenus', 'Sny o miłości i przyjemności. Noc z czwartku na piątek to w polskiej tradycji noc snów, które się spełniają.'],
  ['Saturn', 'Sny o obowiązkach, przeszłości i lękach. Mówią, co cię dziś obciąża.']
];
const FAZY = [
  ['Nów', 'Sny z nowiu bywają ciche i trudne do zapamiętania. Tradycja widzi w nich zasiew spraw, które dopiero się zaczną.'],
  ['Przybywający sierp', 'Przy rosnącym księżycu sny mówią o tym, co rośnie: planach, uczuciach i nadziejach.'],
  ['Pierwsza kwadra', 'Kwadra to czas decyzji. Sny mogą pokazywać przeszkody, które trzeba pokonać.'],
  ['Przed pełnią', 'Księżyc prawie pełny wyostrza sny. Wiele osób pamięta je wtedy lepiej.'],
  ['Pełnia', 'Pełnia to w tradycji noc snów najżywszych i najbardziej wieszczych. Warto je zapisać.'],
  ['Po pełni', 'Po pełni sny porządkują to, co się wydarzyło. To dobry czas na wnioski.'],
  ['Ostatnia kwadra', 'Ostatnia kwadra sprzyja snom o pożegnaniach i porządkach.'],
  ['Ubywający sierp', 'Ubywający księżyc zabiera ze sobą to, co niepotrzebne. Złe sny z tych nocy tradycja uznawała za mniej ważne.']
];
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 3); };
const fmtD = d => d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
const isoLocal = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function wiekKsiezyca(d) { const jd = d.getTime() / 864e5 + 2440587.5; let a = ((jd - 2451550.1) / 29.530588853) % 1; return a < 0 ? a + 1 : a; }
const fazaIdx = a => Math.floor((a * 8 + .5)) % 8;
function moonSvg(a) {
  const k = Math.abs(Math.cos(2 * Math.PI * a)) * 20, wax = a < .5, cres = wax ? a < .25 : a > .75;
  let lit;
  if (a < .02 || a > .98) lit = '';
  else if (Math.abs(a - .5) < .02) lit = '<circle cx="22" cy="22" r="20" fill="#fff4d6"/>';
  else lit = `<path d="M22 2A20 20 0 0 ${wax ? 1 : 0} 22 42A${k.toFixed(2)} 20 0 0 ${wax ? (cres ? 0 : 1) : (cres ? 1 : 0)} 22 2Z" fill="#fff4d6"/>`;
  return `<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#2e2a66"/>${lit}</svg>`;
}
function liczby(seed) {
  let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const out = new Set(); while (out.size < 6) { h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909); out.add(((h >>> 0) % 49) + 1); }
  return [...out].sort((a, b) => a - b);
}

// ---------- wyszukiwarka i odczyt ----------
let emo = store.get('sennik.emo2', '');
let dataSnu = isoLocal(new Date());
const sen = $('#sen'), podp = $('#podp');
const POP = ['wypadajace-zeby', 'waz', 'ciaza', 'pajak', 'byly-partner', 'zmarly', 'pies', 'slub', 'spadanie', 'pieniadze'];
$('#pop').innerHTML = '<span class="mut small" style="align-self:center">Często szukane:</span>' + POP.filter(id => byId[id]).map(id => `<button type="button" class="chip" data-q="${esc(byId[id].n)}">${esc(byId[id].n)}</button>`).join('');
$('#pop').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; sen.value = b.dataset.q; update(); pokazWyniki(); });

// Podpowiedzi: nazwy haseł i ich szczegółowe znaczenia.
const SUG = [];
H.forEach(h => { SUG.push({ t: h.n, h, w: null, ws: norm(h.n).split(/[^a-z0-9]+/) }); h.w.forEach(w => SUG.push({ t: w[0], h, w, ws: norm(w[0]).split(/[^a-z0-9]+/) })); });
const pasuje = (q, x) => x.startsWith(q) || (q.length >= 4 && x.startsWith(q.slice(0, Math.max(3, q.length - 2))));
function podpowiedzi(txt) {
  const qs = norm(txt).split(/[^a-z0-9]+/).filter(x => x && !STOP.has(x));
  if (!qs.length || qs.length > 4) return [];
  const full = norm(txt).trim();
  const r = SUG.filter(s => norm(s.t) !== full && qs.every(q => s.ws.some(x => pasuje(q, x))));
  r.sort((a, b) => (!!a.w - !!b.w) || a.ws.length - b.ws.length || a.t.length - b.t.length);
  return r.slice(0, 7);
}
function zaznacz(t, txt) {
  const qs = norm(txt).split(/[^a-z0-9]+/).filter(Boolean);
  return t.split(/(\s+)/).map(w => qs.some(q => pasuje(q, norm(w))) ? `<mark>${esc(w)}</mark>` : esc(w)).join('');
}
let sugs = [];
function renderPodp() {
  sugs = document.activeElement === sen ? podpowiedzi(sen.value) : [];
  podp.classList.toggle('hidden', !sugs.length);
  podp.innerHTML = sugs.map((s, i) => `<button type="button" role="option" data-i="${i}"><span>${zaznacz(s.t, sen.value)}</span><small>${s.w ? esc(s.h.n) : esc(KAT[s.h.k][1])}</small></button>`).join('');
}
function wybierz(i) { const s = sugs[i]; if (!s) return; sen.value = s.t; update(); podp.classList.add('hidden'); pokazWyniki(); }
podp.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) wybierz(+b.dataset.i); });
podp.addEventListener('keydown', e => {
  const bs = [...podp.querySelectorAll('button')], i = bs.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); (bs[i + 1] || bs[0]).focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? sen.focus() : bs[i - 1].focus(); }
  else if (e.key === 'Escape') { podp.classList.add('hidden'); sen.focus(); }
});
sen.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' && sugs.length && !sen.value.includes('\n')) { e.preventDefault(); podp.querySelector('button').focus(); }
  else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); podp.classList.add('hidden'); pokazWyniki(); }
  else if (e.key === 'Escape') podp.classList.add('hidden');
});
document.addEventListener('click', e => { if (!e.target.closest('#f,#podp')) podp.classList.add('hidden'); });
sen.addEventListener('focus', renderPodp);
$('#f').addEventListener('submit', e => { e.preventDefault(); pokazWyniki(); });
$('#czysc').onclick = () => { sen.value = ''; update(); sen.focus(); };
function pokazWyniki() { if (sen.value.trim()) $('#odczyt').scrollIntoView({ behavior: 'smooth' }); }
let tmr;
function update() {
  sen.style.height = 'auto'; sen.style.height = Math.min(sen.scrollHeight, 240) + 'px';
  $('#czysc').classList.toggle('hidden', !sen.value);
  store.set('sennik.szkic', sen.value);
  renderPodp();
  clearTimeout(tmr); tmr = setTimeout(odczytaj, 120);
}
sen.addEventListener('input', update);

// Mówienie snu (gdzie przeglądarka to umożliwia).
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
if (SR) {
  $('#mik').classList.remove('hidden');
  $('#mik').onclick = () => {
    if (rec) { rec.stop(); return; }
    try {
      rec = new SR(); rec.lang = 'pl-PL'; rec.continuous = true; rec.interimResults = true;
      const base = sen.value.trim() ? sen.value.trim() + ' ' : '';
      rec.onresult = ev => { let t = ''; for (const r of ev.results) t += r[0].transcript; sen.value = base + t; update(); };
      rec.onerror = () => toast('Nie udało się użyć mikrofonu');
      rec.onend = () => { rec = null; $('#mik').classList.remove('on'); $('#mik').setAttribute('aria-label', 'Opowiedz sen głosem'); };
      rec.start(); $('#mik').classList.add('on'); $('#mik').setAttribute('aria-label', 'Zatrzymaj nagrywanie'); toast('Mów, słucham…');
    } catch (e) { rec = null; toast('Ta przeglądarka nie pozwala użyć mikrofonu'); }
  };
}

let ostatni = null;
function odczytaj() {
  const txt = sen.value.trim(), O = $('#odczyt'), W = $('#wynik');
  O.classList.toggle('hidden', !txt);
  if (!txt) { ostatni = null; return; }
  const data = parseD(dataSnu);
  let { toks, list } = analizuj(txt);
  const e = emo ? EMOm[emo] : null, ton = e ? e[2] : 0;
  const dlugi = toks.filter(t => !STOP.has(t)).length >= 5;
  if (!dlugi && list.some(x => x.h.k !== 'kolory')) list = list.filter(x => x.h.k !== 'kolory');
  const odp = [];
  list.forEach(({ h }) => warianty(h, toks).forEach(w => odp.push([h, w])));
  odp.sort((a, b) => b[1][0].split(' ').length - a[1][0].split(' ').length);
  const pokazOdp = odp.slice(0, dlugi ? 4 : 3);
  const nastroj = `<div class="nastroj"><span class="mut small">Jak było we śnie?</span>${EMO.map(x => `<button type="button" class="chip" data-e="${x[0]}" aria-pressed="${x[0] === emo}">${x[1]}</button>`).join('')}</div>`;
  if (!list.length) {
    let prop = podpowiedzi(txt.split(/\s+/).slice(-2).join(' ')).slice(0, 5);
    if (!prop.length) { const q = norm(txt.split(/\s+/).pop()); prop = q.length > 3 ? SUG.filter(x => !x.w && x.ws.some(y => lev(y, q, 2) <= 2)).slice(0, 5) : []; }
    W.innerHTML = `<div class="brak"><p>Nie znaleźliśmy tego w senniku.</p>${prop.length ? `<p>Może chodzi o: ${prop.map(s => `<a href="#${s.h.id}">${esc(s.t)}</a>`).join(', ')}?</p>` : ''}<p class="mut" style="margin:0">Spróbuj prostszego słowa, np. „pies”, „woda”, „dom”, albo zajrzyj do <a href="#slownik">działów</a>.</p></div>`;
    ostatni = null; return;
  }
  const katCount = {}; list.forEach(x => katCount[x.h.k] = (katCount[x.h.k] || 0) + x.n);
  const topKat = Object.entries(katCount).sort((a, b) => b[1] - a[1])[0];
  const poprz = new Date(data); poprz.setDate(poprz.getDate() - 1);
  const wd = data.getDay(), faza = fazaIdx(wiekKsiezyca(data));
  const nums = liczby(list.map(x => x.h.id).join() + isoLocal(data) + emo);
  ostatni = { d: isoLocal(data), t: txt, e: emo || 'zdziwienie', s: list.map(x => x.h.id) };
  const odpHtml = pokazOdp.length ? `<div class="odps">${pokazOdp.map(([h, [a, b]]) => `<div class="odp"><div class="k">${esc(h.n)}</div><h3>${esc(a)}</h3><p>${esc(b)}.</p></div>`).join('')}</div>` : '';
  // Krótkie pytanie o jeden symbol: duża karta hasła z najczęstszymi znaczeniami.
  const glowna = !dlugi && list.length <= 2 ? list.map(({ h }) => {
    const top = (h.g[0] ? h.g[0][1] : []).slice(0, 5);
    return `<div class="odp"><div class="k">${esc(KAT[h.k][1])}</div><h3>${esc(h.n)}</h3><p>${esc(h.t)}</p>
      ${top.length ? `<ul class="war" style="margin-top:12px">${top.map(([a, b]) => `<li style="border-color:#1b174022"><b style="color:#1b1740;font-weight:700">${esc(a)}</b>: ${esc(b)}</li>`).join('')}</ul>` : ''}
      <p style="margin-top:12px"><a href="#${h.id}">Wszystkie znaczenia: ${h.w.length}</a></p></div>`;
  }).join('') : '';
  const karty = list.map(({ h }) => {
    const [lab, tekst] = ton > 0 ? ['Przy pogodnym śnie', h.j] : ton < 0 ? ['Przy niepokojącym śnie', h.l] : ['Psychologia snu', h.p];
    return `<article class="card"><div class="k">${esc(KAT[h.k][1])}</div><h3>${esc(h.n)}</h3>
      <p class="kto">W tradycji</p><p>${esc(h.t)}</p><p class="kto">${lab}</p><p>${esc(tekst)}</p>
      <p class="zn">${esc(h.q)}</p><a href="#${h.id}">Wszystkie znaczenia: ${h.w.length}</a></article>`;
  }).join('');
  const nastrojTekst = (h) => ton > 0 ? h.j : ton < 0 ? h.l : '';
  if (!dlugi) {
    W.innerHTML = `${odpHtml}${glowna || `<div class="grid">${karty}</div>`}
      ${glowna && e ? list.map(({ h }) => `<div class="card"><p class="kto">${ton > 0 ? 'Przy pogodnym śnie' : 'Przy niepokojącym śnie'}</p><p>${esc(nastrojTekst(h))}</p></div>`).join('') : ''}
      <div style="margin-top:18px">${nastroj}</div>
      <p class="small mut">Masz więcej szczegółów? Opowiedz cały sen w polu u góry, a odczytamy wszystkie symbole naraz.</p>`;
  } else {
    W.innerHTML = `<div class="odh"><div><h2>Sen z nocy ${esc(DNI[poprz.getDay()])} na ${esc(DNI_NA[wd])}</h2>
      <div class="mut row small"><label for="data">Noc przed</label><input type="date" id="data" value="${dataSnu}" max="${isoLocal(new Date())}" style="width:auto;min-height:40px;padding:6px 10px">· znalezione symbole: ${list.length}</div></div>
      <div class="row"><button class="btn2" type="button" id="zapisz">Zapisz w dzienniku</button><button class="btn2" type="button" id="kopiuj">Kopiuj odczyt</button></div></div>
      ${nastroj}
      <p class="mysl">${e ? esc(e[3]) + ' ' : ''}${topKat ? 'Ten sen dotyczy przede wszystkim: ' + esc(TEMAT[topKat[0]]) + '.' : ''}</p>
      ${odpHtml}<div class="grid">${karty}</div>
      <div class="side">
        <div class="card"><p class="kto">Noc</p><h3>${esc(PLANETA[wd][0])}</h3><p>${esc(PLANETA[wd][1])}</p>${wd === 5 ? '<p><b>To noc z czwartku na piątek.</b></p>' : ''}<a href="#noc">Wszystkie noce</a></div>
        <div class="card"><p class="kto">Księżyc</p><div class="row">${moonSvg(wiekKsiezyca(data))}<h3 style="margin:0">${esc(FAZY[faza][0])}</h3></div><p style="margin-top:8px">${esc(FAZY[faza][1])}</p></div>
        <div class="card"><p class="kto">Liczby ze snu</p><div class="liczby">${nums.map(n => `<span>${n}</span>`).join('')}</div><p class="small mut">Jak w dawnych sennikach: dla zabawy, nie jako typ do gry.</p><a href="../wrozka/">Zapytaj karty o ten sen</a></div>
      </div>`;
    $('#zapisz').onclick = () => zapiszWpis();
    $('#kopiuj').onclick = () => kopiuj(tekstOdczytu(list, e || EMOm.zdziwienie, data, nums));
    $('#data').onchange = ev => { dataSnu = ev.target.value || isoLocal(new Date()); odczytaj(); renderNoc(parseD(dataSnu)); };
  }
}
$('#wynik').addEventListener('click', ev => { const b = ev.target.closest('[data-e]'); if (!b) return; emo = emo === b.dataset.e ? '' : b.dataset.e; store.set('sennik.emo2', emo); odczytaj(); });
function tekstOdczytu(list, e, data, nums) {
  return [`Mój sen z ${fmtD(data)} (nastrój: ${e[1].toLowerCase()})`, '', ...list.map(({ h }) => `${h.n}: ${e[2] > 0 ? h.j : e[2] < 0 ? h.l : h.p}`), '', 'Liczby ze snu: ' + nums.join(', '), location.href.split('#')[0]].join('\n');
}

// ---------- działy ----------
const st = { kat: '' };
const sorted = [...H].sort((a, b) => a.n.localeCompare(b.n, 'pl'));
function renderSlownik() {
  $('#kats').innerHTML = D.kat.map(k => `<button type="button" class="kat" data-k="${k[0]}" aria-pressed="${st.kat === k[0]}" aria-controls="lista"><strong>${esc(k[1])} <b class="mut" style="font-weight:400">${H.filter(h => h.k === k[0]).length}</b></strong><span>${esc(k[2])}</span></button>`).join('');
  $('#lista').innerHTML = st.kat ? sorted.filter(h => h.k === st.kat).map(h => `<a href="#${h.id}">${esc(h.n)} <small>· ${h.w.length} znaczeń</small></a>`).join('') : '';
}
$('#kats').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; st.kat = st.kat === b.dataset.k ? '' : b.dataset.k; renderSlownik(); if (st.kat) $('#lista').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });

// ---------- hasło ----------
let lastFocus = null;
function pokazHaslo(h) {
  const pok = H.filter(x => x.k === h.k && x !== h).slice(0, 10);
  const nums = liczby(h.id);
  $('#pan').innerHTML = `<button class="x" type="button" aria-label="Zamknij" id="zamknij">×</button>
    <div class="mut">${esc(KAT[h.k][1])}</div><h2 id="h-n">${esc(h.n)}</h2>
    <section><h3>W tradycji ludowej</h3><p>${esc(h.t)}</p></section>
    ${h.g.map(([g, l]) => `<section><h3>${g === 'Najczęściej' ? 'Najczęstsze sny o tym' : esc(g)}</h3><ul class="war">${l.map(([a, b]) => `<li><b>${esc(a)}</b>: ${esc(b)}</li>`).join('')}</ul></section>`).join('')}
    <section><h3>W psychologii snu</h3><p>${esc(h.p)}</p></section>
    <section class="duo"><div><h3>Gdy sen był przyjemny</h3><p>${esc(h.j)}</p></div><div><h3>Gdy sen budził niepokój</h3><p>${esc(h.l)}</p></div></section>
    <section><h3>Zapytaj siebie</h3><p class="pyt">${esc(h.q)}</p></section>
    <section><h3>Liczby</h3><div class="liczby">${nums.map(n => `<span>${n}</span>`).join('')}</div></section>
    <section><h3>Pokrewne symbole</h3><div class="pok">${pok.map(x => `<a href="#${x.id}">${esc(x.n)}</a>`).join('')}</div></section>
    <section class="row"><button class="btn" type="button" id="wstaw">Szukaj z tym symbolem</button>${/platform\.expert$|^localhost$|^$/.test(location.hostname) ? `<a class="btn2" href="sen/${h.id}.html" style="text-decoration:none">Strona hasła</a>` : ''}</section>`;
  $('#ov').classList.remove('hidden'); document.body.style.overflow = 'hidden';
  $('#pan').scrollTop = 0; $('#zamknij').focus();
  $('#zamknij').onclick = zamknij;
  $('#wstaw').onclick = () => { history.replaceState(null, '', '#start'); ukryj(); sen.value = (sen.value.trim() ? sen.value.trim() + ' ' : '') + h.n.toLowerCase() + ' '; update(); sen.focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.title = `${h.n}: znaczenie snu · Sennik`;
}
function ukryj() { $('#ov').classList.add('hidden'); document.body.style.overflow = ''; document.title = 'Sennik'; if (lastFocus) lastFocus.focus({ preventScroll: true }); }
function zamknij() { if (byId[location.hash.slice(1)]) history.replaceState(null, '', '#slownik'); ukryj(); }
$('#ov').addEventListener('click', e => { if (e.target.id === 'ov') zamknij(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#ov').classList.contains('hidden')) zamknij(); });
function route() {
  const id = decodeURIComponent(location.hash.slice(1)), h = byId[id];
  if (h) { if ($('#ov').classList.contains('hidden')) lastFocus = document.activeElement; pokazHaslo(h); }
  else if (!$('#ov').classList.contains('hidden')) ukryj();
}
window.addEventListener('hashchange', route);

// ---------- noc i księżyc ----------
function renderNoc(data) {
  const wd = data.getDay();
  $('#dni').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<li class="${i === wd ? 'on' : ''}"><b>z ${DNI[(i + 6) % 7]} na ${DNI_NA[i]}</b><span><b style="color:var(--acc2)">${PLANETA[i][0]}.</b> ${esc(PLANETA[i][1])}</span></li>`).join('');
  const a = wiekKsiezyca(data), f = fazaIdx(a);
  $('#ksiezyc').innerHTML = `Noc przed ${esc(fmtD(data))}: <b style="color:var(--moon)">${esc(FAZY[f][0].toLowerCase())}</b>. ${esc(FAZY[f][1])}`;
  $('#fazy').innerHTML = FAZY.map((x, i) => `<div class="faza ${i === f ? 'on' : ''}">${moonSvg(i / 8)}${esc(x[0])}</div>`).join('');
}

// ---------- dziennik ----------
const KEY = 'sennik.dziennik.v1';
let dz = store.get(KEY, []);
function zapiszWpis() {
  if (!ostatni) return;
  dz.unshift({ ...ostatni, id: Date.now().toString(36), at: new Date().toISOString() });
  store.set(KEY, dz); renderDz(); toast('Zapisano w dzienniku');
}
function renderDz() {
  $('#wpisy').innerHTML = dz.length ? dz.map(w => `<div class="wpis"><div class="d">${esc(fmtD(parseD(w.d)))} · ${esc((EMOm[w.e] || EMO[2])[1].toLowerCase())}</div><p>${esc(w.t)}</p>
    <div class="pok">${w.s.filter(id => byId[id]).map(id => `<a href="#${id}">${esc(byId[id].n)}</a>`).join('')}<button class="btn2" type="button" data-del="${esc(w.id)}" style="margin-left:auto">Usuń</button></div></div>`).join('')
    : '<div class="brak">Dziennik jest pusty. Po odczytaniu snu kliknij „Zapisz w dzienniku”. Po kilku zapisach zobaczysz tu, które symbole wracają.</div>';
  const c = {}; dz.forEach(w => w.s.forEach(id => c[id] = (c[id] || 0) + 1));
  const top = Object.entries(c).filter(([id]) => byId[id]).sort((a, b) => b[1] - a[1]).slice(0, 8), mx = top.length ? top[0][1] : 1;
  $('#bars').innerHTML = top.length ? top.map(([id, n]) => `<div><a href="#${id}">${esc(byId[id].n)}</a><i style="width:${Math.max(6, n / mx * 100)}%"></i><span>${n}</span></div>`).join('') : '<p class="mut">Tu pojawi się wykres, gdy zapiszesz pierwsze sny.</p>';
}
$('#wpisy').addEventListener('click', e => {
  const b = e.target.closest('[data-del]'); if (!b) return;
  const i = dz.findIndex(w => w.id === b.dataset.del); if (i < 0) return;
  const [usun] = dz.splice(i, 1); store.set(KEY, dz); renderDz();
  toast('Usunięto wpis', 'Cofnij', () => { dz.splice(i, 0, usun); store.set(KEY, dz); renderDz(); });
});
$('#kopiujDz').onclick = () => kopiuj(dz.map(w => `${w.d} (${(EMOm[w.e] || EMO[2])[1].toLowerCase()})\n${w.t}\nSymbole: ${w.s.map(id => byId[id] ? byId[id].n : id).join(', ')}`).join('\n\n') || 'Dziennik snów jest pusty.');

// ---------- drobne ----------
let tt;
function toast(msg, akcja, fn) {
  let t = $('.toast'); if (t) t.remove();
  t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.textContent = msg + ' ';
  if (akcja) { const b = document.createElement('button'); b.type = 'button'; b.textContent = akcja; b.style.cssText = 'background:none;border:0;text-decoration:underline;font-weight:700;color:inherit;min-height:32px'; b.onclick = () => { fn(); t.remove(); }; t.append(b); }
  document.body.append(t); clearTimeout(tt); tt = setTimeout(() => t.remove(), 5000);
}
function kopiuj(txt) { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Skopiowano'), () => toast('Nie udało się skopiować')); }
const nav = [...document.querySelectorAll('nav a[data-n]')];
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) nav.forEach(a => a.classList.toggle('on', a.dataset.n === x.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
['start', 'slownik', 'noc', 'dziennik'].forEach(id => io.observe(document.getElementById(id)));

sen.value = store.get('sennik.szkic', ''); renderSlownik(); renderDz(); renderNoc(parseD(dataSnu)); update(); route();
}
