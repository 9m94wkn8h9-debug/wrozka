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

function analizuj(txt) {
  const t = norm(txt), toks = t.split(/[^a-z0-9]+/).filter(Boolean), found = new Map();
  const add = (h, pos) => { const f = found.get(h.id); if (f) f.n++; else found.set(h.id, { h, n: 1, pos }); };
  toks.forEach((w, i) => {
    let best = 0, hits = [];
    for (const [s, h] of singles) {
      if (s.length > w.length || !w.startsWith(s) || !END.has(w.slice(s.length))) continue;
      if (s.length > best) { best = s.length; hits = [h]; } else if (s.length === best && !hits.includes(h)) hits.push(h);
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

// ---------- formularz i odczyt ----------
let emo = store.get('sennik.emo', 'lek');
const emoBox = $('#emo');
emoBox.innerHTML = EMO.map(e => `<button type="button" class="chip" data-e="${e[0]}" aria-pressed="${e[0] === emo}">${e[1]}</button>`).join('');
emoBox.addEventListener('click', ev => { const b = ev.target.closest('[data-e]'); if (!b) return; emo = b.dataset.e; store.set('sennik.emo', emo); emoBox.querySelectorAll('[data-e]').forEach(x => x.setAttribute('aria-pressed', x.dataset.e === emo)); });
const dzis = new Date(); $('#data').value = isoLocal(dzis); $('#data').max = isoLocal(dzis);
const PRZYKLAD = 'Śniło mi się, że byłam w starym domu babci. Nagle z piwnicy wyszedł czarny kot, a potem zaczęła lecieć woda i zalała kuchnię. Uciekałam po schodach, a na górze wypadł mi ząb.';
const szkic = store.get('sennik.szkic', '');
$('#sen').value = szkic || PRZYKLAD;
$('#sen').addEventListener('input', e => store.set('sennik.szkic', e.target.value));
let ostatni = null;

function odczytaj(przyklad) {
  const txt = $('#sen').value.trim(), data = parseD($('#data').value || isoLocal(new Date()));
  const W = $('#wynik');
  if (!txt) { W.innerHTML = '<div class="brak">Opisz sen choćby kilkoma słowami, np. „goniły mnie psy w lesie”.</div>'; renderNoc(data); return; }
  const { toks, list } = analizuj(txt), e = EMOm[emo], ton = e[2];
  const katCount = {}; list.forEach(x => katCount[x.h.k] = (katCount[x.h.k] || 0) + x.n);
  const topKat = Object.entries(katCount).sort((a, b) => b[1] - a[1])[0];
  const poprz = new Date(data); poprz.setDate(poprz.getDate() - 1);
  const wd = data.getDay(), faza = fazaIdx(wiekKsiezyca(data));
  const nums = liczby(list.map(x => x.h.id).join() + isoLocal(data) + emo);
  ostatni = { d: isoLocal(data), t: txt, e: emo, s: list.map(x => x.h.id) };
  const karty = list.map(({ h }) => {
    const w = warianty(h, toks);
    const [lab, tekst] = ton > 0 ? ['Przy pogodnym śnie', h.j] : ton < 0 ? ['Przy niepokojącym śnie', h.l] : ['Psychologia snu', h.p];
    return `<article class="card"><div class="k">${esc(KAT[h.k][1])}</div><h3>${esc(h.n)}</h3>
      <p class="kto">W tradycji</p><p>${esc(h.t)}</p>
      <p class="kto">${lab}</p><p>${esc(tekst)}</p>
      ${w.map(([a, b, g]) => `<p class="kto">Szczegół z twojego snu: ${esc(a.toLowerCase())}</p><p>${esc(b)}.</p>`).join('')}
      <p class="zn">${esc(h.q)}</p><a href="#${h.id}">Całe hasło</a></article>`;
  }).join('');
  W.innerHTML = `
    <div class="odh"><div><h2>Sen z nocy ${esc(DNI[poprz.getDay()])} na ${esc(DNI_NA[wd])}${przyklad ? '<span class="tag">Przykład</span>' : ''}</h2>
      <div class="mut">${esc(fmtD(data))} · nastrój: ${esc(e[1].toLowerCase())} · ${list.length ? 'znalezione symbole: ' + list.length : 'brak znanych symboli'}</div></div>
      <div class="row"><button class="btn2" type="button" id="zapisz">Zapisz w dzienniku</button><button class="btn2" type="button" id="kopiuj">Kopiuj odczyt</button></div></div>
    <p class="mysl">${esc(e[3])}${topKat ? ' Ten sen dotyczy przede wszystkim: ' + esc(TEMAT[topKat[0]]) + '.' : ''}</p>
    ${list.length ? `<div class="grid">${karty}</div>` : `<div class="brak">Nie rozpoznaliśmy w opisie symboli ze słownika. Spróbuj nazwać najważniejsze rzeczy prostymi słowami, np. „pies”, „woda”, „dom”, albo poszukaj w <a href="#slownik">słowniku</a>.</div>`}
    <div class="side">
      <div class="card"><p class="kto">Noc</p><h3>${esc(PLANETA[wd][0])}</h3><p>${esc(PLANETA[wd][1])}</p>${wd === 5 ? '<p><b>To noc z czwartku na piątek.</b></p>' : ''}<a href="#noc">Wszystkie noce</a></div>
      <div class="card"><p class="kto">Księżyc</p><div class="row">${moonSvg(wiekKsiezyca(data))}<h3 style="margin:0">${esc(FAZY[faza][0])}</h3></div><p style="margin-top:8px">${esc(FAZY[faza][1])}</p></div>
      <div class="card"><p class="kto">Liczby ze snu</p><div class="liczby">${nums.map(n => `<span>${n}</span>`).join('')}</div><p class="small mut">Jak w dawnych sennikach: dla zabawy, nie jako typ do gry.</p>
        <a href="../wrozka/">Zapytaj karty o ten sen</a></div>
    </div>`;
  $('#zapisz').onclick = () => zapiszWpis();
  $('#kopiuj').onclick = () => kopiuj(tekstOdczytu(list, e, data, nums));
  renderNoc(data);
}
function tekstOdczytu(list, e, data, nums) {
  return [`Mój sen z ${fmtD(data)} (nastrój: ${e[1].toLowerCase()})`, '', ...list.map(({ h }) => `${h.n}: ${e[2] > 0 ? h.j : e[2] < 0 ? h.l : h.p}`), '', 'Liczby ze snu: ' + nums.join(', '), location.href.split('#')[0]].join('\n');
}
$('#f').addEventListener('submit', ev => { ev.preventDefault(); odczytaj(false); $('#odczyt').scrollIntoView({ behavior: 'smooth' }); });

// ---------- słownik ----------
const POP = ['wypadajace-zeby', 'waz', 'ciaza', 'pajak', 'smierc', 'byly-partner', 'pies', 'kot', 'slub', 'spadanie', 'pieniadze', 'woda', 'zmarly', 'zdrada', 'odchody'];
$('#pop').innerHTML = '<span class="mut" style="align-self:center">Najczęściej szukane:</span>' + POP.filter(id => byId[id]).map(id => `<a href="#${id}">${esc(byId[id].n)}</a>`).join('');
const st = { kat: '', lit: '', q: '' };
const lit0 = h => h.n[0].toUpperCase();
const ALFA = 'AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ'.split('');
const sorted = [...H].sort((a, b) => a.n.localeCompare(b.n, 'pl'));
function renderSlownik() {
  const q = norm(st.q.trim());
  let hitIds = null;
  if (q) { hitIds = new Set(analizuj(st.q).list.map(x => x.h.id)); sorted.forEach(h => { if (norm(h.n).includes(q) || h.r.some(r => norm(r).startsWith(q))) hitIds.add(h.id); }); }
  const base = sorted.filter(h => (!st.kat || h.k === st.kat) && (!hitIds || hitIds.has(h.id)));
  const lits = new Set(base.map(lit0));
  $('#az').innerHTML = `<button type="button" data-l="" aria-pressed="${!st.lit}" style="width:auto;padding:0 12px">Wszystkie</button>` + ALFA.map(l => `<button type="button" data-l="${l}" aria-pressed="${st.lit === l}" ${lits.has(l) ? '' : 'disabled'}>${l}</button>`).join('');
  $('#kats').innerHTML = D.kat.map(k => `<button type="button" class="kat" data-k="${k[0]}" aria-pressed="${st.kat === k[0]}"><strong>${esc(k[1])} <b class="mut" style="font-weight:400">${H.filter(h => h.k === k[0]).length}</b></strong><span>${esc(k[2])}</span></button>`).join('');
  const list = base.filter(h => !st.lit || lit0(h) === st.lit);
  let out = '', cur = '';
  for (const h of list) { const l = lit0(h); if (l !== cur) { out += `<h4>${l}</h4>`; cur = l; } out += `<a href="#${h.id}">${esc(h.n)} <small>· ${esc(KAT[h.k][1])}</small></a>`; }
  $('#lista').innerHTML = out || '<p class="mut">Nic nie znaleźliśmy. Spróbuj innego słowa albo opisz cały sen u góry strony.</p>';
}
$('#q').addEventListener('input', e => { st.q = e.target.value; st.lit = ''; renderSlownik(); });
$('#az').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b || b.disabled) return; st.lit = b.dataset.l; renderSlownik(); });
$('#kats').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; st.kat = st.kat === b.dataset.k ? '' : b.dataset.k; st.lit = ''; renderSlownik(); });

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
    <section class="row"><button class="btn" type="button" id="wstaw">Opisz swój sen z tym symbolem</button>${/platform\.expert$|^localhost$|^$/.test(location.hostname) ? `<a class="btn2" href="sen/${h.id}.html" style="text-decoration:none">Strona hasła</a>` : ''}</section>`;
  $('#ov').classList.remove('hidden'); document.body.style.overflow = 'hidden';
  $('#pan').scrollTop = 0; $('#zamknij').focus();
  $('#zamknij').onclick = zamknij;
  $('#wstaw').onclick = () => { const s = $('#sen'); if (!norm(s.value).includes(norm(h.n.split(' ')[0]))) s.value = (s.value === PRZYKLAD ? '' : s.value + ' ') + 'Śnił mi się ' + h.n.toLowerCase() + '. '; history.replaceState(null, '', '#start'); ukryj(); s.focus(); s.setSelectionRange(s.value.length, s.value.length); store.set('sennik.szkic', s.value); };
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
$('#data').addEventListener('change', () => renderNoc(parseD($('#data').value || isoLocal(new Date()))));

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

renderSlownik(); renderDz(); odczytaj(!szkic); route();
}
