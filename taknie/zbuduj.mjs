// Generuje index.html, strony najczęstszych pytań i sitemap.xml.
// Uruchom: node zbuduj.mjs   (przy zmianie silnik.js lub app.js podbij V)
import fs from 'node:fs'; import { createRequire } from 'node:module';
import PYTANIA from './src/pytania.mjs';
const V = 1;
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/taknie/';
const T = createRequire(import.meta.url)(dir + 'silnik.js');
const esc = T.esc;
const css = fs.readFileSync(dir + 'src/styl.css', 'utf8') + fs.readFileSync(dir + 'src/strona.css', 'utf8');
const szablon = fs.readFileSync(dir + 'src/index.html', 'utf8');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const faq = l => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const PRZYKLADY = ['Czy on mnie kocha?', 'Czy dostanę tę pracę?', 'Czy to dobry moment na zmianę?', 'Czy zdam egzamin?'];
const chips = l => l.map(p => `<button type="button">${esc(p)}</button>`).join('');
const linki = bez => PYTANIA.filter(p => p.id !== bez).map(p => `<a href="${p.id}.html">${esc(p.h1)}</a>`).join('');

// kontrola: każde pytanie ze stron musi przejść przez silnik jako pytanie zamknięte
for (const p of PYTANIA) { const o = T.ocen(p.p); if (o.rodzaj !== 'ok') throw new Error('Pytanie nie przechodzi: ' + p.p + ' → ' + o.rodzaj); }
for (const p of PRZYKLADY) if (T.ocen(p).rodzaj !== 'ok') throw new Error('Przykład nie przechodzi: ' + p);

function strona(o) {
  let h = szablon;
  const r = { TITLE: o.title, DESC: o.desc, URL: o.url, OGT: o.ogt, H1: o.h1, LEAD: o.lead, PYTANIE: esc(o.pytanie || ''), CHIPS: chips(o.chips),
    TRESC: o.tresc || '', PYTANIA: linki(o.id), LD: o.ld, CSS: css, V };
  for (const [k, v] of Object.entries(r)) h = h.replaceAll('{{' + k + '}}', () => String(v));
  return h;
}

const FAQ_GL = [
  ['Jak działa wróżba tak czy nie z wahadełka?', 'Wpisujesz pytanie zaczynające się od „Czy”, a wahadło odpowiada ruchem: w przód i w tył znaczy „tak”, na boki „nie”, a krążenie „może”. Do odpowiedzi dostajesz wyjaśnienie i radę.'],
  ['Czy to samo pytanie da inną odpowiedź?', 'Nie tego samego dnia. To samo pytanie zadane dziś dostaje tę samą odpowiedź, więc nie ma sensu losować do skutku. Jutro możesz zapytać znowu.'],
  ['Czy moje pytania są gdzieś zapisywane?', 'Nie są wysyłane na żaden serwer. Historia pytań zostaje tylko w twojej przeglądarce i możesz ją wyczyścić jednym przyciskiem.'],
  ['Czy wróżba zastąpi lekarza albo prawnika?', 'Nie. Wróżba jest rozrywką i chwilą refleksji. W sprawach zdrowia, prawa i pieniędzy decyduj na podstawie porady specjalisty.']
];
const app = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Wróżba tak czy nie: wahadełko online', url: SITE, applicationCategory: 'LifestyleApplication', inLanguage: 'pl', offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' } };

fs.writeFileSync(dir + 'index.html', strona({
  id: '', url: SITE,
  title: 'Wróżba tak czy nie: wahadełko online, odpowiedź od razu',
  desc: 'Zadaj pytanie, a wahadło od razu odpowie: tak, nie albo może. Z wyjaśnieniem, radą i podpowiedzią, jak zapytać lepiej. Za darmo, bez rejestracji.',
  ogt: 'Wróżba tak czy nie: zapytaj wahadło',
  h1: 'Wróżba tak czy nie', lead: 'Zadaj pytanie, na które da się odpowiedzieć „tak” albo „nie”. Wahadło odpowie od razu.',
  chips: PRZYKLADY, ld: ld(app) + '\n' + ld(faq(FAQ_GL))
}));

for (const p of PYTANIA) {
  const tresc = `<section class="tresc">${p.a.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}<p><a href="./">Zadaj własne pytanie wahadłu</a></p></section>`;
  const okr = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Wróżba tak czy nie', item: SITE }, { '@type': 'ListItem', position: 2, name: p.h1, item: SITE + p.id + '.html' }] };
  fs.writeFileSync(dir + p.id + '.html', strona({
    id: p.id, url: SITE + p.id + '.html', title: p.t, desc: p.d, ogt: p.h1 + ' Zapytaj wahadło',
    h1: p.h1, lead: 'Pytanie już czeka w polu. Zmień je po swojemu albo od razu naciśnij „Zapytaj”.', pytanie: p.p,
    chips: PRZYKLADY.filter(x => x !== p.p).slice(0, 3), tresc, ld: ld(faq(p.f.concat(FAQ_GL.slice(0, 2)))) + '\n' + ld(okr)
  }).replace('<section class="hero">', `<section class="hero"><p class="okr"><a href="./">Wróżba tak czy nie</a> · ${esc(p.h1)}</p>`));
}

const sm = [SITE, ...PYTANIA.map(p => SITE + p.id + '.html')].map(u => `<url><loc>${u}</loc></url>`).join('\n');
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log(`index.html + ${PYTANIA.length} stron pytań + sitemap.xml gotowe`);
