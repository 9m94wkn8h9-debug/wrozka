// Składa dane.js (znaki, pary, imiona z Imiennika), generuje index.html, 78 stron par, 12 stron znaków i sitemap.xml.
// Uruchom: node zbuduj.mjs   (przy zmianie .js podbij V)
import fs from 'node:fs'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const V = 1;
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/zgodnosc/';
const require = createRequire(import.meta.url);

// --- dane ---
const src = fs.readdirSync(dir + 'src').filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(dir + 'src/' + f, 'utf8')).join('\n');
const ctx = {}; vm.runInNewContext(src + '\nthis.Z = Z;', ctx);
const Z = ctx.Z;
if (Object.keys(Z.pary).length !== 78) throw new Error('Par powinno być 78, jest ' + Object.keys(Z.pary).length);
for (const p of Object.values(Z.pary)) { if (p.plus.length !== 3 || p.minus.length !== 3 || p.sc.length !== 5) throw new Error('Niepełna para ' + p.a + '-' + p.b); }

// imiona z Imiennika: norm(imię lub zdrobnienie) → [id strony, imię, znaczenie]
const norm = s => String(s || '').toLowerCase().replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e').replace(/ł/g, 'l').replace(/ń/g, 'n')
  .replace(/ó/g, 'o').replace(/ś/g, 's').replace(/[źż]/g, 'z').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
const isrc = fs.readdirSync(dir + '../imiona/src').filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(dir + '../imiona/src/' + f, 'utf8')).join('\n');
const ictx = {}; vm.runInNewContext(isrc + '\nthis.I = I;', ictx);
const IMI = {};
for (const w of ictx.I.imiona) IMI[norm(w.n)] = [norm(w.n), w.n, w.zn];
for (const w of ictx.I.imiona) for (const z of w.zd) { const k = norm(z); if (!IMI[k]) IMI[k] = [norm(w.n), w.n, w.zn]; }
fs.writeFileSync(dir + 'dane.js', '// Wygenerowane przez zbuduj.mjs ze źródeł w src/. Nie edytuj ręcznie.\n' + src + '\nvar IMI = ' + JSON.stringify(IMI) + ';\n');
fs.copyFileSync(dir + '../astronomy.browser.min.js', dir + 'astronomy.browser.min.js');

const S = require(dir + 'silnik.js')(Z, null, IMI);
const { esc } = S; const ZN = Z.znaki;

// --- wspólne elementy ---
const css = fs.readFileSync(dir + 'src/styl.css', 'utf8') + fs.readFileSync(dir + 'src/strona.css', 'utf8');
const naglowek = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">`;
const menu = `<header><div class="hd"><a class="logo" href="./"><img src="ikona.svg" alt="" width="30" height="30">Zgodność w parze</a>
<nav><a href="../wrozka/">Wróżka</a><a href="../horoskop/">Horoskop</a><a href="../sennik/">Sennik</a><a href="../ksiezyc/">Księżyc</a><a href="../liczby/">Liczby</a><a href="../imiona/">Imiona</a><a href="../taknie/">Tak czy nie</a><a href="../wrozby/">Wróżby</a></nav></div></header>`;
const stopka = `<footer>Teksty autorskie, do refleksji i rozrywki. <a href="../wrozka/">Wróżka: tarot, runy, numerologia</a> · <a href="../horoskop/">Horoskop</a> · <a href="../sennik/">Sennik</a> · <a href="../ksiezyc/">Kalendarz księżycowy</a> · <a href="../liczby/">Godziny lustrzane</a> · <a href="../imiona/">Imiennik</a> · <a href="../taknie/">Tak czy nie</a> · <a href="../wrozby/">Wróżby na andrzejki i sylwestra</a></footer>`;
const kolor = v => { const a = Math.max(0.06, Math.min(0.9, (v - 42) / 56 * 0.9)); return `background:rgba(255,159,180,${a.toFixed(2)})${a > 0.5 ? ';color:#2a1438' : ''}`; };

function strona({ tytul, opis, url, og, ld, tresc, skrypt }) {
  return `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(og || tytul)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:image" content="${SITE}og.png">
<meta name="theme-color" content="#170d22">
<link rel="icon" href="ikona.svg" type="image/svg+xml">
${naglowek}
<style>${css}</style>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
${menu}
<main>
${tresc}
</main>
${stopka}
${skrypt || ''}
</body>
</html>
`;
}
const skroc = (t, n) => t.length <= n ? t : t.slice(0, n).replace(/\s\S*$/, '') + '…';
const zdania = (t, n) => t.split(/(?<=\.)\s+/).slice(0, n).join(' ');
const ctaWrozka = `<section class="cta"><h3>Chcesz wiedzieć więcej o was?</h3><p>Wpisz wasze daty urodzenia wyżej, a policzymy Księżyc, Wenus, Marsa, numerologię i zodiak chiński. Pełną synastrię z godziną i miejscem urodzenia zrobisz we Wróżce.</p><a class="btn2" href="../wrozka/#zgodnosc">Pełna synastria we Wróżce</a><a class="btn2" href="../wrozka/#milosc">Rozkład tarota na miłość</a></section>`;

// --- strony par ---
const pary = [];
for (let i = 0; i < 12; i++) for (let j = i; j < 12; j++) {
  const A = ZN[i], B = ZN[j], p = S.para(i, j), id = S.klucz(i, j);
  pary.push(id);
  const nazwa = `${A.n} i ${B.n}`;
  const glowa = `<div class="osoby"><div class="os"><span class="gl">${A.g}</span><b>${A.n}</b><span>${A.d}</span></div><div class="serce" aria-hidden="true">♥&#xFE0E;</div><div class="os"><span class="gl">${B.g}</span><b>${B.n}</b><span>${B.d}</span></div></div>
<div class="ocena"><div class="pr">${S.pierscien(p.sc[0])}<div class="proc"><b>${p.sc[0]}%</b><span>zgodności</span></div></div><div class="ocena-t"><p class="typ">${S.etykieta(p.sc[0])}</p><p class="kr">${esc(p.kr)}</p>${S.paski([['Uczucia', p.sc[1]], ['Namiętność', p.sc[2]], ['Rozmowa', p.sc[3]], ['Zaufanie', p.sc[4]]])}</div></div>`;
  const naj = `<div class="naj"><div><b>Najmocniejsze</b><span>${esc(p.plus[0][0].toUpperCase() + p.plus[0].slice(1))}</span></div><div><b>Uważajcie na</b><span>${esc(p.minus[0][0].toUpperCase() + p.minus[0].slice(1))}</span></div><div><b>Pasują do siebie?</b><span>${S.etykieta(p.sc[0])}: ${p.sc[0]}% w skali 100.</span></div></div>`;
  const inne = (z, bez) => `<div class="karta"><h3>${z.g} ${z.n} z innymi znakami</h3><div class="mini-ranking">${S.ranking(z.i).filter(x => x.z.i !== bez).slice(0, 11).map(x => `<a href="${S.urlPary(z.i, x.z.i)}"><span class="g">${x.z.g}</span>${x.z.n}<em>${x.p.sc[0]}%</em></a>`).join('')}</div><p class="small"><a href="${z.s}.html">${z.n} w miłości: pełny opis</a> · <a href="../horoskop/2027/${z.s}.html">Horoskop 2027</a></p></div>`;
  const tresc = `<p class="okr"><a href="./">Zgodność w parze</a> · ${nazwa}</p>
<h1 class="ph1">${nazwa}: zgodność w miłości</h1>
<article class="wynik">${glowa}${naj}
<div class="sprawdz"><a class="btn" href="./#a=~${A.s}&amp;b=~${B.s}&amp;wpisz">Policz dokładnie dla was dwojga</a><span class="mut small">Wpiszesz daty urodzenia, a wynik uwzględni Księżyc, Wenus i Marsa.</span></div>
<h2>Jak dogadują się ${A.n} i ${B.n}?</h2>
${S.opisPary(i, j, 'h3')}
</article>
<section class="dwie">${i === j ? `<div class="karta"><h3>${A.g} ${A.n} w miłości</h3><p>${esc(A.mi)}</p><p class="small"><b>Daje:</b> ${A.daje}. <b>Potrzebuje:</b> ${A.potrz}.</p></div>` + inne(A, i) : inne(A, j) + inne(B, i)}</section>
${ctaWrozka}`;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: `Czy ${A.n} i ${B.n} pasują do siebie?`, acceptedAnswer: { '@type': 'Answer', text: `${p.kr} Zgodność: ${p.sc[0]}%. ${zdania(p.op, 2)}` } },
    { '@type': 'Question', name: `Jak ${A.n} i ${B.n} dogadują się w miłości i w łóżku?`, acceptedAnswer: { '@type': 'Answer', text: p.mi } },
    { '@type': 'Question', name: `Co zrobić, żeby związek ${A.dop} i ${B.dop} był udany?`, acceptedAnswer: { '@type': 'Answer', text: p.rada } }] };
  fs.writeFileSync(dir + id + '.html', strona({
    tytul: `${nazwa}: zgodność w miłości, łóżku i przyjaźni (${p.sc[0]}%)`,
    opis: skroc(`${nazwa}: ${p.sc[0]}% zgodności. ${p.kr} ${p.op}`, 158),
    og: `${nazwa}: ${p.sc[0]}% zgodności`, url: SITE + id + '.html', ld, tresc }));
}

// --- strony znaków ---
for (const z of ZN) {
  const r = S.ranking(z.i);
  const tresc = `<p class="okr"><a href="./">Zgodność w parze</a> · ${z.n} w miłości</p>
<h1 class="ph1">${z.g} ${z.n} w miłości: z kim pasuje?</h1>
<article class="wynik">
<p class="lead2">${esc(z.mi)}</p>
<div class="naj"><div><b>Najlepiej pasuje</b><span>${r.filter(x => x.z.i !== z.i).slice(0, 3).map(x => `<a href="${S.urlPary(z.i, x.z.i)}">${x.z.n}</a>`).join(', ')}</span></div><div><b>Najtrudniej z</b><span>${r.slice(-2).map(x => `<a href="${S.urlPary(z.i, x.z.i)}">${x.z.n}</a>`).join(', ')}</span></div><div><b>W związku daje</b><span>${z.daje}</span></div></div>
<p><b>Czego potrzebuje:</b> ${z.potrz}. <span class="mut">${z.d} · żywioł: ${z.el} · znak ${z.tr} · władca: ${z.wl}</span></p>
<div class="sprawdz"><a class="btn" href="./#a=~${z.s}&amp;wpisz">Sprawdź ${z.dop} z konkretną osobą</a></div>
<h2>Zgodność ${z.dop} ze wszystkimi znakami</h2>
<div class="paski ranking">${r.map(x => `<a class="pasek" href="${S.urlPary(z.i, x.z.i)}"><span>${x.z.g} ${x.z.n}</span><i><b style="width:${x.p.sc[0]}%"></b></i><em>${x.p.sc[0]}%</em></a>`).join('')}</div>
<h2>Pary z ${z.nar}: w skrócie</h2>
<div class="pola">${r.map(x => `<div class="pole"><h3><a href="${S.urlPary(z.i, x.z.i)}">${z.n} i ${x.z.n}</a><em class="kl">${x.p.sc[0]}%</em></h3><p>${esc(x.p.kr)}</p></div>`).join('')}</div>
</article>
${ctaWrozka.replace('Wpisz wasze daty urodzenia wyżej', 'Wpisz wasze daty urodzenia na stronie głównej działu')}`;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: `Z kim najlepiej pasuje ${z.n}?`, acceptedAnswer: { '@type': 'Answer', text: `Najlepiej: ${r.filter(x => x.z.i !== z.i).slice(0, 3).map(x => `${x.z.n} (${x.p.sc[0]}%)`).join(', ')}. Najtrudniej: ${r.slice(-2).map(x => `${x.z.n} (${x.p.sc[0]}%)`).join(', ')}.` } },
    { '@type': 'Question', name: `Jaki jest ${z.n} w miłości?`, acceptedAnswer: { '@type': 'Answer', text: z.mi } }] };
  fs.writeFileSync(dir + z.s + '.html', strona({
    tytul: `${z.n} w miłości: z kim pasuje? Zgodność ${z.dop} ze wszystkimi znakami`,
    opis: skroc(`${z.n} najlepiej pasuje do: ${r.filter(x => x.z.i !== z.i).slice(0, 3).map(x => x.z.n).join(', ')}. ${z.mi}`, 158),
    url: SITE + z.s + '.html', ld, tresc }));
}

// --- strona główna ---
const tabela = `<div class="tabela"><table><thead><tr><th></th>${ZN.map(z => `<th scope="col" title="${z.n}">${z.g}<span>${z.n}</span></th>`).join('')}</tr></thead><tbody>${ZN.map(a => `<tr><th scope="row" title="${a.n}">${a.g}<span>${a.n}</span></th>${ZN.map(b => { const v = S.para(a.i, b.i).sc[0]; return `<td style="${kolor(v)}"><a href="${S.urlPary(a.i, b.i)}" title="${a.n} i ${b.n}: ${v}%">${v}</a></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;
const znaki = ZN.map(z => `<a href="${z.s}.html"><span class="g">${z.g}</span><span>${z.n}<small>${z.d}</small></span></a>`).join('');
let index = fs.readFileSync(dir + 'src/index.html', 'utf8').replace('{{CSS}}', css).replace('{{NAGLOWEK}}', naglowek).replace('{{MENU}}', menu).replace('{{STOPKA}}', stopka)
  .replace('{{TABELA}}', tabela).replace('{{ZNAKI}}', znaki).replaceAll('{{V}}', V);
const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Zgodność w parze', url: SITE, applicationCategory: 'LifestyleApplication', inLanguage: 'pl', offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' } };
index = index.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
fs.writeFileSync(dir + 'index.html', index);

const sm = [SITE, ...ZN.map(z => SITE + z.s + '.html'), ...pary.map(p => SITE + p + '.html')].map(u => `<url><loc>${u}</loc></url>`).join('\n');
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log(`par: ${pary.length}, znaków: ${ZN.length}, imion w słowniku: ${Object.keys(IMI).length}; strony i sitemap.xml gotowe`);
