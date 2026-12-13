// Generuje Horoskop 2027: stronę główną, 12 stron znaków, 12 stron horoskopu chińskiego, kalendarz i sitemap.xml.
// Uruchom: node zbuduj.mjs   (pozycje planet liczy Astronomy Engine z ../astronomy.browser.min.js)
import fs from 'node:fs';
import { niebo, lon, A, T, D, pl } from './src/niebo.mjs';
import { oceny, dom } from './src/oceny.mjs';
import * as TX from './src/domy.mjs';
import { ZNAKI } from './src/znaki.mjs';
import { ZWIERZETA, ROK as CROK } from './src/chinskie.mjs';

const ROK = 2027;
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/horoskop/';
const css = fs.readFileSync(dir + 'src/styl.css', 'utf8').replace(/\n/g, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MG = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const MN = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
const MS = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
const PN = { Sun: 'Słońce', Moon: 'Księżyc', Mercury: 'Merkury', Venus: 'Wenus', Mars: 'Mars', Jupiter: 'Jowisz', Saturn: 'Saturn', Uranus: 'Uran', Neptune: 'Neptun', Pluto: 'Pluton' };
const SYM = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const zs = i => `<span class="zn" aria-hidden="true">${SYM[i]}&#xFE0E;</span>`;
const DOM = [, 'ty i twoje plany', 'pieniądze', 'rozmowy i nauka', 'dom i rodzina', 'miłość i radość', 'praca i zdrowie', 'związek i współpraca', 'wspólne finanse i bliskość', 'podróże i nauka', 'kariera', 'przyjaźnie i plany', 'odpoczynek i wyciszenie'];
const fd = p => `${p.d} ${MG[p.m - 1]}`;
const fdy = p => `${p.d} ${MG[p.m - 1]} ${p.y}`;
const G = i => ZNAKI[i].gen, L = i => ZNAKI[i].loc;

// ---------- niebo ----------
const { ev, dni } = niebo(ROK);
const OC = oceny(dni);
const w = ev.filter(e => e.pl.y === ROK);
const sunIn = w.filter(e => e.typ === 'wejscie' && e.b === 'Sun');
// zakresy dat znaków w 2027 (wg wejścia Słońca)
// tradycyjne przedziały dat znaków (w poszczególnych latach granica może przesunąć się o dzień)
const zakres = ['21.03–19.04', '20.04–20.05', '21.05–20.06', '21.06–22.07', '23.07–22.08', '23.08–22.09', '23.09–22.10', '23.10–21.11', '22.11–21.12', '22.12–19.01', '20.01–18.02', '19.02–20.03'];
// Księżyc w znakach (co godzinę)
const ksiezyc = [];
{ let prev = null, start = null;
  for (let ms = Date.UTC(ROK - 1, 11, 28); ms < Date.UTC(ROK + 1, 0, 4); ms += 3600e3) {
    const z = Math.floor(lon('Moon', new Date(ms)) / 30);
    if (z !== prev) { if (prev !== null) ksiezyc.push({ z: prev, a: pl(new Date(start)), b: pl(new Date(ms)) }); prev = z; start = ms; }
  } }
// okresy ruchu wstecznego (w obrębie roku)
const rxOkresy = {};
for (const b of ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']) {
  const st = ev.filter(e => e.b === b && (e.typ === 'rx' || e.typ === 'dx'));
  const out = []; let open = null;
  const first = st[0];
  if (first && first.typ === 'dx') open = new Date(Date.UTC(ROK - 1, 11, 1)); // był wsteczny na początku
  for (const e of st) { if (e.typ === 'rx') open = e; else if (open) { out.push([open.d ? open : null, e]); open = null; } }
  if (open) out.push([open, null]);
  rxOkresy[b] = out.filter(([a, z]) => (!z || z.pl.y >= ROK) && (!a || a.pl.y <= ROK));
}
const rxEnd = e => { const p = (rxOkresy[e.b] || []).find(([a]) => a === e); return p && p[1]; };

// ---------- chiński kalendarz ----------
function nowie(od, do_) { const r = []; let t = T(od); for (;;) { const x = A.SearchMoonPhase(0, t, 40); const d = D(x); if (+d > do_) break; r.push(d); t = x.AddDays(5); } return r; }
const bj = d => { const x = new Date(+d + 8 * 3600e3); return Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()); };
const NM = nowie(Date.UTC(1918, 10, 1), Date.UTC(2032, 2, 1)).map(bj);
const CNY = {};
for (let y = 1919; y <= 2031; y++) {
  const sol = bj(D(A.Seasons(y - 1).dec_solstice));
  const i = NM.findLastIndex(n => n <= sol); // nów miesiąca z przesileniem (11. miesiąc)
  CNY[y] = NM[i + 2]; // drugi nów po przesileniu zimowym (wyjątek z miesiącem przestępnym dopiero w 2033)
}
const fdc = ms => { const d = new Date(ms); return `${d.getUTCDate()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`; };
const ELM = [['Drewniany', 'Drewniana'], ['Ognisty', 'Ognista'], ['Ziemny', 'Ziemna'], ['Metalowy', 'Metalowa'], ['Wodny', 'Wodna']];
const FEM = new Set(['koza', 'malpa', 'swinia']);
const lata = a => { const r = []; for (let y = 1924; y <= 2027; y++) if ((y - 4) % 12 === a.gal) r.push({ y, el: ELM[Math.floor(((y - 4) % 10) / 2)][FEM.has(a.id) ? 1 : 0], od: fdc(CNY[y]), do: fdc(CNY[y + 1] - 864e5) }); return r; };
// miesiące chińskie 2027 (od terminów słonecznych): Tygrys od Li Chun
const CMIES = []; for (let k = 0; k < 12; k++) { const L0 = (315 + 30 * k) % 360; const x = A.SearchSunLongitude(L0, T(Date.UTC(ROK, 0, 20) + k * 30.4 * 864e5), 40); CMIES.push({ gal: (2 + k) % 12, od: pl(D(x)) }); }
const LIUHE = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]], SANHE = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]], HAI = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
const para = (P, a, b) => P.some(p => p.includes(a) && p.includes(b) && a !== b);
const ZW = ['Szczura', 'Bawołu', 'Tygrysa', 'Królika', 'Smoka', 'Węża', 'Konia', 'Kozy', 'Małpy', 'Koguta', 'Psa', 'Świni'];
const cMiesiace = a => CMIES.map((m, k) => { const n = CMIES[k + 1]; const ok = para(LIUHE, a, m.gal) || para(SANHE, a, m.gal); const zle = (a - m.gal + 12) % 12 === 6 || para(HAI, a, m.gal); return { ...m, do: n ? n.od : null, ok, zle }; });

// ---------- wspólne kawałki HTML ----------
const LOGO = '<svg viewBox="0 0 40 40" fill="none" stroke="#e2bf6e" stroke-width="2"><circle cx="20" cy="20" r="16"/><path d="M26 8a13 13 0 1 0 0 24a10 10 0 1 1 0-24Z" fill="#e2bf6e"/><path d="M12 13l1 2 2 .5-2 .7-1 2-.7-2-2-.7 2-.5Z" fill="#e2bf6e" stroke="none"/></svg>';
function strona({ tytul, opis, sciezka, gleb, tresc, ld, on }) {
  const r = gleb ? '../'.repeat(gleb) : '';
  return `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
${gleb === 0 ? '<meta name="claude:search" content="Horoskop na 2027 rok po polsku: prognoza roczna dla 12 znaków zodiaku z ocenami miesięcy, horoskop chiński na rok Ognistej Kozy i kalendarz astrologiczny z zaćmieniami i Merkurym wstecznym. Wpisujesz datę urodzenia i od razu widzisz swój znak, zwierzę chińskie i rok osobisty. Ciemnobordowa, złota strona w stylu wróżbiarskim.">\n' : ''}<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${SITE}${sciezka}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(tytul)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:url" content="${SITE}${sciezka}">
<meta property="og:locale" content="pl_PL">
<meta name="theme-color" content="#200810">
<link rel="icon" href="${r}ikona.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">
<style>${css}</style>
${(ld || []).map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<header><div class="hd"><a class="logo" href="${r || './'}">${LOGO}<span>Horoskop ${ROK}</span></a>
<nav aria-label="Główne"><a href="${r}dzienny/">Na dziś</a><a href="${r}#znaki"${on === 'z' ? ' class="on"' : ''}>Znaki</a><a href="${r}#chinski"${on === 'c' ? ' class="on"' : ''}>Chiński</a><a href="${r}${ROK}/kalendarz.html"${on === 'k' ? ' class="on"' : ''}>Kalendarz ${ROK}</a><a href="${r}../wrozka/">Wróżka</a><a href="${r}../sennik/">Sennik</a><a href="${r}../ksiezyc/">Księżyc</a><a href="${r}../zgodnosc/">Zgodność</a><a href="${r}../taknie/">Tak czy nie</a><a href="${r}../wrozby/">Wróżby</a></nav></div></header>
<main>
${tresc}
</main>
<footer><p>Horoskop oparty na rzeczywistych pozycjach planet w ${ROK} roku, policzonych biblioteką Astronomy Engine. Wszystkie opisy są autorskie. Horoskop służy refleksji i rozrywce, nie zastępuje porady lekarza, prawnika ani doradcy finansowego.</p>
<p><a href="${r || './'}">Horoskop ${ROK}</a> · <a href="${r}../wrozka/">Wróżka: tarot, runy, horoskop urodzeniowy</a> · <a href="${r}../sennik/">Sennik</a> · <a href="${r}../ksiezyc/">Kalendarz księżycowy</a> · <a href="${r}../liczby/">Godziny lustrzane</a> · <a href="${r}../imiona/">Imiennik</a> · <a href="${r}../zgodnosc/">Zgodność w parze</a> · <a href="${r}../taknie/">Tak czy nie</a> · <a href="${r}../wrozby/">Wróżby na andrzejki i sylwestra</a></p></footer>
</body>
</html>
`;
}
const IC = {
  milosc: '<svg class="ic" viewBox="0 0 24 24" fill="#ff7a5c"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.3 5 6.6 5c2 0 3.4 1.1 4.4 2.6l1 1.4 1-1.4C14 6.1 15.4 5 17.4 5c3.3 0 5.6 3.3 4.1 6.8C19.5 16.4 12 21 12 21Z"/></svg>',
  praca: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#e2bf6e" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  kasa: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#e2bf6e" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.8 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.2 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2m0 8v2"/></svg>',
  zdrowie: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#9fd39a" stroke-width="2"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
};
const kropki = (v, n) => `<i class="p${v}" title="${n}: ${v} z 5">${v}</i>`;
function tabelaRoku(o) {
  const row = (k, n) => `<tr><th scope="row">${n}</th>${o.map(v => `<td>${kropki(v[k], n)}</td>`).join('')}</tr>`;
  return `<div class="rok"><table><thead><tr><th></th>${MS.map(m => `<th scope="col">${m}</th>`).join('')}</tr></thead><tbody>${row('milosc', 'Miłość')}${row('praca', 'Praca i pieniądze')}${row('energia', 'Energia')}</tbody></table></div>
<p class="leg"><span><i class="p1"></i>trudniej</span><span><i class="p3"></i>spokojnie</span><span><i class="p5"></i>świetnie</span><span>Oceny wyliczone z pozycji Słońca, Merkurego, Wenus, Marsa i Jowisza względem twojego znaku.</span></p>`;
}
const najlepsze = s => OC[s].map((v, i) => [v.suma, i]).sort((a, b) => b[0] - a[0]);

// ---------- miesiąc dla znaku ----------
function miesiac(s, m) {
  const E = w.filter(e => e.pl.m === m + 1);
  const pts = [];
  const sun = E.find(e => e.typ === 'wejscie' && e.b === 'Sun');
  const h1 = dom((sun.z + 11) % 12, s), h2 = dom(sun.z, s);
  const dPrzed = new Date(Date.UTC(ROK, m, sun.pl.d - 1));
  const motyw = `Do ${dPrzed.getUTCDate()} ${MG[m]} w centrum są ${TX.SLONCE[h1]}. Od ${fd(sun.pl)}, gdy Słońce wchodzi do znaku ${G(sun.z)}, ważniejsze stają się ${TX.SLONCE[h2]}.`;
  for (const e of E) {
    const h = dom(e.z, s), D0 = `<b>${fd(e.pl)}</b>`;
    if (e.typ === 'wejscie' && e.b === 'Venus') pts.push(`${D0}: Wenus wchodzi do znaku ${G(e.z)}, w twój obszar „${DOM[h]}”. ${cap(TX.WENUS[h])}`);
    else if (e.typ === 'wejscie' && e.b === 'Mars') pts.push(e.rx ? `${D0}: cofający się Mars wraca do znaku ${G(e.z)} (${DOM[h]}); stare sprawy wymagają dokończenia, a nie nowego startu.` : `${D0}: Mars wchodzi do znaku ${G(e.z)} (${DOM[h]}): ${TX.MARS[h]}`);
    else if (e.typ === 'wejscie' && e.b === 'Jupiter') pts.push(`${D0}: Jowisz wchodzi do znaku ${G(e.z)} na mniej więcej rok. Szczęście przenosi się w obszar „${DOM[h]}”.`);
    else if (e.typ === 'rx' && e.b === 'Mercury') { const k = rxEnd(e); pts.push(`<b>${fd(e.pl)}${k ? '–' + fd(k.pl) : ''}</b>: Merkury wsteczny w znaku ${G(e.z)} (${DOM[h]}): ${TX.MERKURY_RX[h]}.`); }
    else if (e.typ === 'dx' && e.b === 'Mercury') pts.push(`${D0}: Merkury rusza naprzód; opóźnione sprawy i wiadomości wracają na właściwe tory.`);
    else if (e.typ === 'rx' && e.b === 'Mars') { const k = rxEnd(e); pts.push(`<b>${fd(e.pl)}${k ? '–' + fd(k.pl) : ''}</b>: Mars wsteczny w znaku ${G(e.z)} (${DOM[h]}). Sprawy w tym obszarze zwalniają; poprawiaj zamiast forsować.`); }
    else if (e.typ === 'dx' && e.b === 'Mars') pts.push(`${D0}: Mars rusza naprzód. Odblokowuje się obszar „${DOM[h]}”, a energia wraca.`);
    else if (e.typ === 'dx' && e.b === 'Jupiter') pts.push(`${D0}: Jowisz rusza naprzód w znaku ${G(e.z)}; obszar „${DOM[h]}” znów się rozwija.`);
    else if ((e.typ === 'rx' || e.typ === 'dx') && e.b === 'Saturn') pts.push(e.typ === 'rx' ? `${D0}: Saturn zaczyna ruch wsteczny (do 24 grudnia). Czas, by poprawić to, co budujesz w obszarze „${DOM[h]}”.` : `${D0}: Saturn rusza naprzód; obszar „${DOM[h]}” wraca na stabilny kurs.`);
    else if (e.typ === 'zacmienieS') pts.push(`${D0}: ${e.rodzaj === 'total' ? 'całkowite' : e.rodzaj === 'annular' ? 'obrączkowe' : 'częściowe'} zaćmienie Słońca w znaku ${G(e.z)} ${TX.ZACM_S[h]}.`);
    else if (e.typ === 'zacmienieK') pts.push(`${D0}: zaćmienie Księżyca w znaku ${G(e.z)} ${TX.ZACM_K[h]}.`);
    else if (e.typ === 'now' && !E.some(x => x.typ === 'zacmienieS' && Math.abs(x.d - e.d) < 864e5)) pts.push(`${D0}: nów w znaku ${G(e.z)}: ${TX.NOW[h]}.`);
    else if (e.typ === 'pelnia' && !E.some(x => x.typ === 'zacmienieK' && Math.abs(x.d - e.d) < 864e5)) pts.push(`${D0}: pełnia w znaku ${G(e.z)}: ${TX.PELNIA[h]}.`);
  }
  const k = ksiezyc.filter(x => x.z === s && x.a.m === m + 1 && x.a.y === ROK).map(x => x.a.m === x.b.m ? `${x.a.d}–${x.b.d}` : `${x.a.d} ${MG[x.a.m - 1]}–${x.b.d} ${MG[x.b.m - 1]}`);
  return { motyw, pts, k };
}
const cap = s => s[0].toUpperCase() + s.slice(1);

// ---------- strona znaku ----------
const opisPlanet = s => {
  const J = w.find(e => e.typ === 'wejscie' && e.b === 'Jupiter');
  const it = [
    ['Jowisz', `w znaku Lwa do ${fd(J.pl)}`, TX.JOWISZ[dom(4, s)], DOM[dom(4, s)]],
    ['Jowisz', `w znaku Panny od ${fd(J.pl)}`, TX.JOWISZ[dom(5, s)], DOM[dom(5, s)]],
    ['Saturn', 'w znaku Barana przez cały rok', TX.SATURN[dom(0, s)], DOM[dom(0, s)]],
    ['Uran', 'w znaku Bliźniąt przez cały rok', TX.URAN[dom(2, s)], DOM[dom(2, s)]],
    ['Neptun', 'w znaku Barana przez cały rok', TX.NEPTUN[dom(0, s)], DOM[dom(0, s)]],
    ['Pluton', 'w znaku Wodnika przez cały rok', TX.PLUTON[dom(10, s)], DOM[dom(10, s)]],
  ];
  return it;
};
function stronaZnaku(s) {
  const Z = ZNAKI[s], o = OC[s], b = najlepsze(s);
  const top = b.slice(0, 3).map(x => x[1]), low = b.slice(-2).map(x => x[1]);
  const ml = o.map((v, i) => [v.milosc, i]).sort((a, c) => c[0] - a[0])[0][1];
  const pr = o.map((v, i) => [v.praca, i]).sort((a, c) => c[0] - a[0])[0][1];
  const zac = w.filter(e => e.typ.startsWith('zacmienie'));
  const mies = MN.map((n, m) => { const x = miesiac(s, m), v = o[m];
    return `<article class="mc${top.includes(m) ? ' top' : ''}" id="m${m + 1}"><h3>${n}${top.includes(m) ? ' <small>★ jeden z najlepszych</small>' : ''}<small>miłość ${v.milosc}/5 · praca ${v.praca}/5 · energia ${v.energia}/5</small></h3>
<p>${x.motyw}</p><ul>${x.pts.map(p => `<li>${p}</li>`).join('')}</ul>${x.k.length ? `<p class="ks">Księżyc w znaku ${G(s)} (dni twojej większej siły i intuicji): ${x.k.join(', ')} ${MG[m]}.</p>` : ''}</article>`; }).join('\n');
  const opis = `Horoskop na 2027 rok dla znaku ${Z.gen}: miłość, praca, pieniądze i zdrowie, miesiąc po miesiącu, z prawdziwymi datami zaćmień i retrogradacji. Najlepsze miesiące: ${top.map(i => MN[i].toLowerCase()).join(', ')}.`;
  const t = `
<p class="crumbs"><a href="../">Horoskop ${ROK}</a> › Znaki zodiaku › ${Z.n}</p>
<div class="hero"><div>
<h1>Horoskop na ${ROK} rok: ${Z.n}</h1>
<ul class="facts"><li>Daty: <b>${zakres[s]}</b></li><li>Żywioł: <b>${Z.el}</b></li><li>Władca: <b>${Z.wl}</b></li></ul>
<p class="lead"><b>${Z.haslo}.</b> ${Z.intro}</p>
</div><div class="badge" aria-hidden="true">${zs(s)}</div></div>

<h2>Twój rok w skrócie</h2>
<div class="chips"><span class="chip g">Najlepsze miesiące: ${top.map(i => MN[i].toLowerCase()).join(', ')}</span><span class="chip g">Miłość: ${MN[ml].toLowerCase()}</span><span class="chip g">Praca: ${MN[pr].toLowerCase()}</span><span class="chip r">Trudniej: ${low.map(i => MN[i].toLowerCase()).join(', ')}</span></div>
${tabelaRoku(o)}

<h2>Miłość, praca, pieniądze i zdrowie w ${ROK} roku</h2>
<div class="cards c2">
<section class="card"><h3>${IC.milosc}Miłość</h3><p>${Z.milosc}</p><p><a href="../../zgodnosc/${Z.id}.html">Z kim pasujesz? ${Z.n} w parze z innymi znakami</a></p></section>
<section class="card"><h3>${IC.praca}Praca i kariera</h3><p>${Z.praca}</p></section>
<section class="card"><h3>${IC.kasa}Pieniądze</h3><p>${Z.kasa}</p></section>
<section class="card"><h3>${IC.zdrowie}Zdrowie i energia</h3><p>${Z.zdrowie}</p></section>
</div>
<p class="rada">${Z.rada}</p>

<h2>Planety, które kształtują twój rok</h2>
<div class="pl">${opisPlanet(s).map(([p, gdzie, txt, d]) => `<section class="card"><h3>${p} <small>${gdzie}</small></h3><p class="mut small">Twój obszar: ${d}</p><p>${txt}</p></section>`).join('')}
<section class="card full"><h3>Zaćmienia ${ROK}</h3><ul class="small" style="padding-left:1.1em;margin:0">${zac.map(e => `<li><b>${fd(e.pl)}</b>, ${e.typ === 'zacmienieS' ? 'Słońca' : 'Księżyca'} w znaku ${G(e.z)}: ${(e.typ === 'zacmienieS' ? TX.ZACM_S : TX.ZACM_K)[dom(e.z, s)]}.</li>`).join('')}</ul></section>
</div>

<div class="cta"><p><b>Ten horoskop opisuje wszystkie osoby spod znaku ${Z.gen}.</b> Twój osobisty rok zależy od dokładnej daty, godziny i miejsca urodzenia. Wróżka policzy twój horoskop urodzeniowy i pokaże tranzyty na każdy dzień.</p><a class="btn" href="../../wrozka/#horoskop">Mój osobisty horoskop</a></div>

<h2>${Z.n} ${ROK}: miesiąc po miesiącu</h2>
<p class="mut">Daty podajemy według czasu polskiego. Gwiazdką oznaczone są trzy najlepsze miesiące roku dla ${Z.gen}.</p>
<div class="mies">${mies}</div>

<h2>Horoskop ${ROK} dla innych znaków</h2>
<p class="pok">${ZNAKI.map((x, i) => i === s ? '' : `<a href="${x.id}.html">${x.n}</a>`).join('')}</p>
<p class="pok"><a href="../dzienny/${Z.id}/">Horoskop dzienny: ${Z.n}</a><a href="kalendarz.html">Kalendarz astrologiczny ${ROK}</a><a href="../#chinski">Horoskop chiński ${ROK}</a></p>`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: `Horoskop na ${ROK} rok: ${Z.n}`, description: opis, inLanguage: 'pl', datePublished: '2026-12-13', dateModified: '2026-12-13', mainEntityOfPage: `${SITE}${ROK}/${Z.id}.html`, author: { '@type': 'Organization', name: 'Wróżka platform.expert' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: `Horoskop ${ROK}`, item: SITE }, { '@type': 'ListItem', position: 2, name: Z.n, item: `${SITE}${ROK}/${Z.id}.html` }] }];
  return strona({ tytul: `Horoskop na ${ROK} rok ${Z.n}: miłość, praca, pieniądze, miesiące`, opis, sciezka: `${ROK}/${Z.id}.html`, gleb: 1, tresc: t, ld, on: 'z' });
}

// ---------- strona chińska ----------
const gw = n => '★'.repeat(n) + '☆'.repeat(5 - n);
function stronaChin(a) {
  const L1 = lata(a), M = cMiesiace(a.gal);
  const ok = M.filter(m => m.ok), zle = M.filter(m => m.zle);
  const fdr = p => p.y === ROK ? fd(p) : fdy(p);
  const okres = m => m.do ? `${fdr(m.od)}–${fdr(pl(new Date(Date.UTC(m.do.y, m.do.m - 1, m.do.d - 1, 12))))}` : `od ${fdr(m.od)}`;
  const opis = `Horoskop chiński na 2027 rok, rok Ognistej Kozy, dla osób urodzonych w roku ${a.gen}: miłość, praca, pieniądze, zdrowie, najlepsze miesiące i lata urodzenia.`;
  const t = `
<p class="crumbs"><a href="../../">Horoskop ${ROK}</a> › <a href="../../#chinski">Horoskop chiński</a> › ${a.n}</p>
<div class="hero"><div>
<h1>Horoskop chiński ${ROK}: ${a.n}</h1>
<ul class="facts"><li>Ocena roku: <b aria-label="${a.ocena} z 5">${gw(a.ocena)}</b></li><li>Żywioł ${a.gen}: <b>${a.el}</b></li><li>Rok ${CROK.n}: <b>6.02.2027–25.01.2028</b></li></ul>
<p class="lead">${a.intro}</p>
</div><div class="badge hz" aria-hidden="true"><span>${a.hanzi}</span></div></div>
<section class="card"><h3>${a.n} i rok Kozy</h3><p>${a.relacja}</p></section>

<h2>Miłość, praca, pieniądze i zdrowie</h2>
<div class="cards c2">
<section class="card"><h3>${IC.milosc}Miłość</h3><p>${a.milosc}</p></section>
<section class="card"><h3>${IC.praca}Praca</h3><p>${a.praca}</p></section>
<section class="card"><h3>${IC.kasa}Pieniądze</h3><p>${a.kasa}</p></section>
<section class="card"><h3>${IC.zdrowie}Zdrowie</h3><p>${a.zdrowie}</p></section>
</div>
<p class="rada">${a.rada}</p>

<h2>Najlepsze i trudniejsze miesiące</h2>
<p class="mut">Miesiące chińskie zaczynają się w dniach tradycyjnych terminów słonecznych, a nie pierwszego dnia miesiąca. Ocena wynika z relacji ${a.gen} ze zwierzęciem miesiąca.</p>
<div class="cards">
<section class="card"><h3>Sprzyjające</h3><ul style="padding-left:1.1em;margin:0">${ok.map(m => `<li><b>${okres(m)}</b>: miesiąc ${ZW[m.gal]}</li>`).join('') || '<li>Rok bez wyraźnie wyróżnionych miesięcy.</li>'}</ul></section>
<section class="card"><h3>Wymagające ostrożności</h3><ul style="padding-left:1.1em;margin:0">${zle.map(m => `<li><b>${okres(m)}</b>: miesiąc ${ZW[m.gal]}</li>`).join('') || '<li>Brak.</li>'}</ul></section>
</div>

<h2>Lata urodzenia: ${a.n}</h2>
<p>Rok chiński zaczyna się w dniu chińskiego Nowego Roku, a nie 1 stycznia. Jeśli twoje urodziny wypadają w styczniu lub lutym, sprawdź dokładne daty:</p>
<table class="ev"><tbody>${L1.map(x => `<tr><td>${x.y}</td><td>${x.el} ${a.n}</td><td class="t">${x.od} – ${x.do}</td></tr>`).join('')}</tbody></table>

<div class="cta"><p><b>Znak roku to dopiero początek.</b> Pełny horoskop chiński Cztery Filary bierze pod uwagę rok, miesiąc, dzień i godzinę urodzenia. Wróżka policzy go za ciebie.</p><a class="btn" href="../../../wrozka/#chinski">Policz moje Cztery Filary</a></div>

<h2>Horoskop chiński ${ROK} dla innych znaków</h2>
<p class="pok">${ZWIERZETA.map(x => x === a ? '' : `<a href="${x.id}.html">${x.n}</a>`).join('')}</p>
<p class="pok"><a href="../../#znaki">Horoskop ${ROK} dla znaków zodiaku</a></p>`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: `Horoskop chiński ${ROK}: ${a.n}`, description: opis, inLanguage: 'pl', datePublished: '2026-12-13', mainEntityOfPage: `${SITE}${ROK}/chinski/${a.id}.html`, author: { '@type': 'Organization', name: 'Wróżka platform.expert' } }];
  return strona({ tytul: `Horoskop chiński 2027 ${a.n}: rok Ognistej Kozy`, opis, sciezka: `${ROK}/chinski/${a.id}.html`, gleb: 2, tresc: t, ld, on: 'c' });
}

// ---------- kalendarz ----------
function stronaKalendarz() {
  const typy = ['wejscie', 'rx', 'dx', 'now', 'pelnia', 'zacmienieS', 'zacmienieK', 'rownonoc', 'przesilenie'];
  const opisEv = e => {
    if (e.typ === 'wejscie') return `${PN[e.b]} wchodzi do znaku ${G(e.z)}${e.rx ? ' (ruchem wstecznym)' : ''}`;
    if (e.typ === 'rx') return `${PN[e.b]} zaczyna ruch wsteczny w znaku ${G(e.z)} (${Math.floor(e.st)}°)`;
    if (e.typ === 'dx') return `${PN[e.b]} rusza naprzód w znaku ${G(e.z)} (${Math.floor(e.st)}°)`;
    if (e.typ === 'now') return `Nów w znaku ${G(e.z)}`;
    if (e.typ === 'pelnia') return `Pełnia w znaku ${G(e.z)}`;
    if (e.typ === 'zacmienieS') return `<b>${e.rodzaj === 'total' ? 'Całkowite' : e.rodzaj === 'annular' ? 'Obrączkowe' : 'Częściowe'} zaćmienie Słońca</b> w znaku ${G(e.z)}${e.polska ? `; w Polsce widoczne jako częściowe (w Warszawie Księżyc zakryje ok. ${e.polska}% tarczy Słońca)` : '; niewidoczne w Polsce'}`;
    if (e.typ === 'zacmienieK') return `<b>Półcieniowe zaćmienie Księżyca</b> w znaku ${G(e.z)}${e.polska ? '; Księżyc jest wtedy nad horyzontem w Polsce, ale zaćmienie półcieniowe jest ledwie dostrzegalne' : '; niewidoczne w Polsce'}`;
    if (e.typ === 'rownonoc') return e.pl.m === 3 ? 'Równonoc wiosenna: początek astronomicznej wiosny' : 'Równonoc jesienna: początek astronomicznej jesieni';
    if (e.typ === 'przesilenie') return e.pl.m === 6 ? 'Przesilenie letnie: najdłuższy dzień roku' : 'Przesilenie zimowe: najkrótszy dzień roku';
  };
  const E = w.filter(e => typy.includes(e.typ) && !(e.typ === 'wejscie' && e.b === 'Sun' && w.some(x => (x.typ === 'rownonoc' || x.typ === 'przesilenie') && Math.abs(x.d - e.d) < 60e3)) && !((e.typ === 'now' || e.typ === 'pelnia') && w.some(x => x.typ.startsWith('zacmienie') && Math.abs(x.d - e.d) < 864e5)));
  const tab = MN.map((n, m) => `<h2 id="m${m + 1}">${n} ${ROK}</h2><table class="ev"><tbody>${E.filter(e => e.pl.m === m + 1).map(e => `<tr class="${e.typ.startsWith('zac') || e.typ === 'rx' || e.typ === 'dx' ? 'wa' : ''}"><td>${fd(e.pl)} <span class="t">${e.pl.h}</span></td><td>${opisEv(e)}</td></tr>`).join('')}${m === 1 ? `<tr class="wa"><td>6 lutego</td><td><b>Chiński Nowy Rok</b>: zaczyna się rok Ognistej Kozy</td></tr>` : ''}</tbody></table>`).join('\n');
  // oś czasu ruchu wstecznego
  const y0 = Date.UTC(ROK, 0, 1), y1 = Date.UTC(ROK + 1, 0, 1), W = 1000, X0 = 110, rowH = 34;
  const x = d => X0 + (Math.min(Math.max(+d, y0), y1) - y0) / (y1 - y0) * (W - X0 - 10);
  const rows = ['Mercury', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  const H = 40 + rows.length * rowH;
  const svg = `<svg class="tl" viewBox="0 0 ${W} ${H}" role="img" aria-label="Okresy ruchu wstecznego planet w ${ROK} roku">
${MS.map((m, i) => { const xx = x(Date.UTC(ROK, i, 1)); return `<line x1="${xx}" y1="22" x2="${xx}" y2="${H - 6}" stroke="#5c2434"/><text x="${xx + 4}" y="16" fill="#cdb69a" font-size="13">${m}</text>`; }).join('')}
${rows.map((b, r) => { const yy = 30 + r * rowH; return `<text x="0" y="${yy + 19}" fill="#f2e4c4" font-size="15">${PN[b]}</text><rect x="${X0}" y="${yy + 8}" width="${W - X0 - 10}" height="14" rx="7" fill="#2e0d18"/>` + (rxOkresy[b] || []).map(([a, z]) => { const a0 = a && a.d ? a.d : y0, z0 = z ? z.d : y1; return `<rect x="${x(a0)}" y="${yy + 6}" width="${Math.max(4, x(z0) - x(a0))}" height="18" rx="9" fill="#e2bf6e"><title>${PN[b]} wsteczny: ${a && a.pl ? fdy(a.pl) : 'od 2026'} – ${z ? fdy(z.pl) : 'do 2028'}</title></rect>`; }).join(''); }).join('')}
</svg>`;
  const rxList = rows.map(b => `<li><b>${PN[b]}</b>: ${(rxOkresy[b] || []).map(([a, z]) => `${a && a.pl ? (a.pl.y < ROK ? fdy(a.pl) : fd(a.pl)) : 'od 2026'} – ${z ? (z.pl.y > ROK ? fdy(z.pl) : fd(z.pl)) : 'do 2028'}`).join('; ')}</li>`).join('');
  const t = `
<p class="crumbs"><a href="../">Horoskop ${ROK}</a> › Kalendarz astrologiczny</p>
<h1>Kalendarz astrologiczny ${ROK}</h1>
<p class="lead txt">Wszystkie ważne zjawiska na niebie w ${ROK} roku: zaćmienia, ruch wsteczny planet, wejścia planet w znaki, nowie i pełnie. Daty i godziny według czasu polskiego, policzone z pozycji planet.</p>
<h2>Ruch wsteczny planet w ${ROK} roku</h2>
<p class="mut txt">Złote paski pokazują, kiedy planeta pozornie cofa się na niebie. W astrologii to czas powrotów, poprawek i opóźnień w sprawach, którymi rządzi dana planeta. Wenus w ${ROK} roku nie cofa się ani razu.</p>
${svg}
<ul>${rxList}</ul>
${tab}
<div class="cta"><p><b>Jak te zjawiska wpływają na ciebie?</b> Wybierz swój znak i przeczytaj horoskop na ${ROK} rok miesiąc po miesiącu.</p><a class="btn" href="../#znaki">Wybierz znak</a></div>`;
  return strona({ tytul: `Kalendarz astrologiczny ${ROK}: zaćmienia, Merkury wsteczny, nowie i pełnie`, opis: `Kalendarz astrologiczny na ${ROK} rok: daty zaćmień (2 sierpnia całkowite zaćmienie Słońca), Merkury wsteczny, Mars wsteczny, wejścia planet w znaki, nowie i pełnie Księżyca, według czasu polskiego.`, sciezka: `${ROK}/kalendarz.html`, gleb: 1, tresc: t, on: 'k' });
}

// ---------- strona główna ----------
const ROK_OS = [, 'Rok nowego początku. Zaczynasz dziewięcioletni cykl: to czas, by odważnie siać nowe plany.', 'Rok cierpliwości i relacji. Lepiej współpracować niż pędzić; uczucia się pogłębiają.', 'Rok radości i ekspresji. Sprzyja kontaktom, twórczości i pokazywaniu się światu.', 'Rok pracy i fundamentów. To, co zbudujesz teraz, będzie cię długo wspierać.', 'Rok zmian i wolności. Podróże, nowe znajomości i niespodziewane okazje.', 'Rok domu i odpowiedzialności. Rodzina, związek i troska o bliskich są w centrum.', 'Rok refleksji. Nauka, odpoczynek i szukanie sensu dają więcej niż pośpiech.', 'Rok sukcesu i pieniędzy. Ambicje mogą się spełnić, jeśli działasz konsekwentnie.', 'Rok zakończeń. Domykasz cykl, porządkujesz i robisz miejsce na nowe.'];
function stronaGlowna() {
  const J = w.find(e => e.typ === 'wejscie' && e.b === 'Jupiter');
  const ZS = w.filter(e => e.typ === 'zacmienieS'), MR = rxOkresy.Mercury.filter(([a]) => a && a.pl && a.pl.y === ROK), MA = rxOkresy.Mars[0];
  const tot = ZS.find(e => e.rodzaj === 'total');
  const zn = ZNAKI.map((Z, i) => `<a class="zc" href="${ROK}/${Z.id}.html" data-z="${i}">${zs(i)}<b>${Z.n}</b><span>${zakres[i]} · ${Z.haslo}<br>Najlepiej: ${najlepsze(i).slice(0, 3).map(x => MS[x[1]]).join(', ')}</span></a>`).join('');
  const cz = ZWIERZETA.map(a => `<a class="zc" href="${ROK}/chinski/${a.id}.html" data-c="${a.gal}"><span class="hz" aria-hidden="true">${a.hanzi}</span><b>${a.n}</b><span><span aria-label="ocena ${a.ocena} z 5">${gw(a.ocena)}</span><br>${lata(a).slice(-4).map(x => x.y).join(', ')}</span></a>`).join('');
  const cnyJS = JSON.stringify(Object.fromEntries(Object.entries(CNY).map(([y, ms]) => { const d = new Date(ms); return [y, (d.getUTCMonth() + 1) * 100 + d.getUTCDate()]; })));
  const faq = [
    ['Kiedy jest Merkury wsteczny w 2027 roku?', `W ${ROK} roku Merkury cofa się trzy razy: ${MR.map(([a, z]) => `od ${fd(a.pl)} do ${fd(z.pl)}`).join(', ')}.`],
    ['Kiedy są zaćmienia w 2027 roku?', `Zaćmienia Słońca: ${ZS.map(e => fd(e.pl)).join(' i ')}; zaćmienia Księżyca: ${w.filter(e => e.typ === 'zacmienieK').map(e => fd(e.pl)).join(', ')}. Najważniejsze jest całkowite zaćmienie Słońca ${fd(tot.pl)} w znaku Lwa; w Polsce będzie widoczne jako częściowe.`],
    ['Jaki znak chiński ma rok 2027?', `Rok 2027 to rok Ognistej Kozy (丁未). Zaczyna się wraz z chińskim Nowym Rokiem 6 lutego 2027 i trwa do 25 stycznia 2028.`],
    ['Który znak zodiaku ma najlepszy rok 2027?', `Najwięcej szczęścia mają Lew (Jowisz w jego znaku do ${fd(J.pl)} i zaćmienie Słońca w Lwie) oraz Panna (Jowisz w jej znaku od ${fd(J.pl)}). Bardzo dobry rok czeka też Barana i Wodnika w miłości oraz Skorpiona i Strzelca w karierze.`],
    ['Kiedy jest Mars wsteczny w 2027 roku?', `Mars cofa się od ${fd(MA[0].pl)} do ${fd(MA[1].pl)}, najpierw w znaku Panny, a od 21 lutego w znaku Lwa.`],
  ];
  const t = `
<section class="sky"><svg class="st" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 200}" r="${(i % 3) * .35 + .3}" fill="#f2e4c4" opacity="${.25 + (i % 5) * .12}"/>`).join('')}</svg>
<div class="wrap"><div>
<h1>Horoskop na ${ROK} rok</h1>
<p class="lead">Horoskop roczny dla każdego znaku zodiaku i horoskop chiński na rok Ognistej Kozy. Miłość, praca, pieniądze i zdrowie, miesiąc po miesiącu, oparte na prawdziwych pozycjach planet: zaćmieniach, retrogradacjach i wędrówce Jowisza.</p>
<div class="chips"><a class="chip g" href="#znaki">12 znaków zodiaku</a><a class="chip g" href="#chinski">Horoskop chiński</a><a class="chip g" href="${ROK}/kalendarz.html">Kalendarz ${ROK}</a></div>
</div>
<form class="calc" id="calc" onsubmit="return false"><label for="ur">Podaj datę urodzenia, a pokażemy twój horoskop</label>
<div class="row"><input id="ur" type="date" min="1920-01-01" max="2026-12-31" required><button class="btn" id="pokaz" type="submit">Pokaż</button></div>
<div id="wynik" class="wyn" aria-live="polite"></div></form>
</div></section>

<div class="cta"><p><b>Horoskop dzienny:</b> co przyniesie dziś miłość, praca, pieniądze i zdrowie dla twojego znaku. Liczony codziennie z prawdziwego ruchu Księżyca i planet.</p><a class="btn" href="dzienny/" id="nadzis">Horoskop na dziś</a></div>
<script>try{var z=localStorage.getItem('horoskop.znak');if(z)document.getElementById('nadzis').href='dzienny/'+z+'/'}catch(e){}</script>

<h2 id="znaki">Horoskop ${ROK} dla znaków zodiaku</h2>
<p class="mut txt">Wybierz swój znak. Każdy horoskop zawiera prognozę na cały rok, oceny miesięcy i ważne daty.</p>
<div class="grid12">${zn}</div>

<h2>Najważniejsze wydarzenia na niebie w ${ROK}</h2>
<div class="cards">
<section class="card"><h3>Jowisz zmienia znak ${fd(J.pl)}</h3><p>Planeta szczęścia jest w Lwie do ${fd(J.pl)}, a potem przechodzi do Panny na prawie rok. Lew ma pierwszą połowę roku, Panna drugą.</p></section>
<section class="card"><h3>Zaćmienie stulecia ${fd(tot.pl)}</h3><p>Całkowite zaćmienie Słońca w znaku Lwa, z jedną z najdłuższych faz całkowitych w XXI wieku, widoczne w Hiszpanii, północnej Afryce i na Bliskim Wschodzie. W Polsce zobaczymy zaćmienie częściowe (w Warszawie ok. ${tot.polska}% tarczy).</p></section>
<section class="card"><h3>Merkury wsteczny trzy razy</h3><p>${MR.map(([a, z]) => `${fd(a.pl)}–${fd(z.pl)}`).join(', ')}. Wtedy sprawdzaj umowy, bilety i wiadomości dwa razy.</p></section>
<section class="card"><h3>Mars wsteczny na początku roku</h3><p>Od ${fd(MA[0].pl)} do ${fd(MA[1].pl)} Mars cofa się przez Pannę i Lwa. Zima to czas poprawek, a nie wielkich startów.</p></section>
<section class="card"><h3>Saturn i Neptun w Baranie</h3><p>Przez cały rok obie planety stoją na początku zodiaku. To czas nowych fundamentów, szczególnie dla Barana, Raka, Wagi i Koziorożca.</p></section>
<section class="card"><h3>Rok Ognistej Kozy od 6 lutego</h3><p>Chiński Nowy Rok przypada w dniu obrączkowego zaćmienia Słońca. Rok Kozy sprzyja łagodności, sztuce i współpracy.</p></section>
</div>
<p><a class="btn o" href="${ROK}/kalendarz.html">Pełny kalendarz astrologiczny ${ROK}</a></p>

<h2 id="chinski">Horoskop chiński ${ROK}: rok Ognistej Kozy</h2>
<p class="mut txt">Rok chiński zaczyna się 6 lutego 2027. Gwiazdki pokazują, jak rok Kozy układa się dla każdego zwierzęcia według tradycyjnych relacji zodiaku chińskiego. Pod nazwą widać ostatnie lata urodzenia.</p>
<div class="grid12">${cz}</div>

<div class="cta"><p><b>Chcesz horoskopu tylko dla siebie?</b> Wróżka policzy twój horoskop urodzeniowy z dokładną godziną i miejscem urodzenia, pokaże, co niebo szykuje każdego dnia, i odpowie na pytania kartami tarota.</p><a class="btn" href="../wrozka/">Otwórz Wróżkę</a></div>

<h2>Najczęstsze pytania o rok ${ROK}</h2>
<div class="txt">${faq.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')}</div>

<script>
(function(){
var Z=${JSON.stringify(ZNAKI.map(z => [z.id, z.n, z.gen]))},C=${JSON.stringify(ZWIERZETA.map(a => [a.id, a.n, a.hanzi, a.ocena]))},N=${cnyJS},R=${JSON.stringify(ROK_OS)};
var GR=[[120,10],[219,11],[321,0],[420,1],[521,2],[621,3],[723,4],[823,5],[923,6],[1023,7],[1122,8],[1222,9]];
function znak(md){var z=9;for(var i=0;i<GR.length;i++)if(md>=GR[i][0])z=GR[i][1];return z;}
function suma(n){while(n>9){n=String(n).split('').reduce(function(a,b){return a+ +b},0)}return n;}
var f=document.getElementById('calc'),w=document.getElementById('wynik');
f.addEventListener('submit',function(){var v=document.getElementById('ur').value;if(!v)return;var p=v.split('-').map(Number),y=p[0],md=p[1]*100+p[2];
var z=znak(md),cy=md<N[y]?y-1:y,a=((cy-4)%12+12)%12,c=C[a],ro=suma(suma(p[1])+suma(p[2])+suma(2027));
var gr=GR.some(function(g){return Math.abs(g[0]-md)<=1;});
w.innerHTML='<a class="zc" href="${ROK}/'+Z[z][0]+'.html"><span class="zn">'+'${SYM.join('')}'.charAt(z)+'\\uFE0E</span><b>'+Z[z][1]+'</b><span>Twój znak zodiaku'+(gr?' (urodziny na granicy znaków; dokładnie sprawdzi Wróżka)':'')+'. Kliknij, by przeczytać horoskop na 2027.</span></a>'
+'<a class="zc" href="${ROK}/chinski/'+c[0]+'.html"><span class="hz">'+c[2]+'</span><b>'+c[1]+'</b><span>Twój znak chiński (rok '+cy+'). Ocena roku Kozy: '+'★★★★★'.slice(0,c[3])+'☆☆☆☆☆'.slice(c[3])+'</span></a>'
+'<div class="num"><b>Rok osobisty '+ro+'</b> w numerologii: '+R[ro]+'</div>';
document.querySelectorAll('.zc[data-z]').forEach(function(e){e.classList.toggle('on',+e.dataset.z===z)});
document.querySelectorAll('.zc[data-c]').forEach(function(e){e.classList.toggle('on',+e.dataset.c===a)});
try{localStorage.setItem('horoskop.ur',v)}catch(e){}});
try{var s=localStorage.getItem('horoskop.ur');if(s){document.getElementById('ur').value=s;f.dispatchEvent(new Event('submit'))}}catch(e){}
})();
</script>`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'WebPage', name: `Horoskop na ${ROK} rok`, inLanguage: 'pl', url: SITE }];
  return strona({ tytul: `Horoskop na ${ROK} rok dla wszystkich znaków i horoskop chiński`, opis: `Horoskop roczny ${ROK} dla 12 znaków zodiaku: miłość, praca, pieniądze, zdrowie i każdy miesiąc. Horoskop chiński na rok Ognistej Kozy, kalendarz zaćmień i Merkurego wstecznego.`, sciezka: '', gleb: 0, tresc: t, ld });
}

// ---------- zapis ----------
fs.mkdirSync(dir + `${ROK}/chinski`, { recursive: true });
fs.writeFileSync(dir + 'index.html', stronaGlowna());
ZNAKI.forEach((_, s) => fs.writeFileSync(dir + `${ROK}/${ZNAKI[s].id}.html`, stronaZnaku(s)));
ZWIERZETA.forEach(a => fs.writeFileSync(dir + `${ROK}/chinski/${a.id}.html`, stronaChin(a)));
fs.writeFileSync(dir + `${ROK}/kalendarz.html`, stronaKalendarz());
const urls = ['', `${ROK}/kalendarz.html`, ...ZNAKI.map(z => `${ROK}/${z.id}.html`), ...ZWIERZETA.map(a => `${ROK}/chinski/${a.id}.html`)];
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>2026-12-13</lastmod></url>`).join('\n')}\n${['', ...ZNAKI.map(z => z.id + '/')].map(u => `<url><loc>${SITE}dzienny/${u}</loc><changefreq>daily</changefreq></url>`).join('\n')}\n</urlset>\n`);
console.log(`Gotowe: ${urls.length} stron. Chiński Nowy Rok: ${[1985, 2023, 2024, 2025, 2026, 2027, 2028].map(y => y + ' ' + fdc(CNY[y])).join(', ')}`);
