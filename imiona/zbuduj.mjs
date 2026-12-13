// Składa dane.js ze źródeł, generuje index.html, osobną stronę każdego imienia i sitemap.xml.
// Uruchom: node zbuduj.mjs   (przy zmianie .js podbij V)
import fs from 'node:fs'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const V = 1;
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/imiona/';
const src = fs.readdirSync(dir + 'src').filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(dir + 'src/' + f, 'utf8')).join('\n');
fs.writeFileSync(dir + 'dane.js', src + '\nwindow.IMIONA = I;\n');
const ctx = { window: {} }; vm.runInNewContext(src + '\nwindow.IMIONA = I;', ctx);
const S = createRequire(import.meta.url)(dir + 'silnik.js')(ctx.window.IMIONA);
const esc = S.esc;
// kontrola danych
const ids = new Set();
for (const w of S.lista) {
  if (ids.has(w.id)) throw new Error('Powtórzone imię: ' + w.n); ids.add(w.id);
  if (!S.POCH[w.po]) throw new Error('Nieznane pochodzenie: ' + w.n);
  for (const dm of w.im) { const [d, m] = dm.split('.').map(Number); if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) throw new Error('Zła data: ' + w.n + ' ' + dm); }
  for (const k of ['zn', 'et', 'wo', 'ch', 'mi', 'pr']) if (!w[k]) throw new Error('Brak pola ' + k + ': ' + w.n);
  if (!w.im.length) throw new Error('Brak imienin: ' + w.n);
}
const css = fs.readFileSync(dir + 'src/styl.css', 'utf8');
const naglowek = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">`;
const nav = `<nav><a href="../wrozka/">Wróżka</a><a href="../sennik/">Sennik</a><a href="../horoskop/">Horoskop</a><a href="../ksiezyc/">Księżyc</a><a href="../liczby/">Liczby</a><a href="../zgodnosc/">Zgodność</a><a href="../taknie/">Tak czy nie</a><a href="../wrozby/">Wróżby</a></nav>`;
const stopka = `<footer>Pochodzenie i daty imienin: tradycja i językoznawstwo. Opisy autorskie, do refleksji i rozrywki. <a href="../wrozka/">Wróżka: tarot, runy, numerologia</a> · <a href="../sennik/">Sennik</a> · <a href="../horoskop/">Horoskop</a> · <a href="../ksiezyc/">Kalendarz księżycowy</a> · <a href="../liczby/">Godziny lustrzane</a> · <a href="../zgodnosc/">Zgodność w parze</a> · <a href="../taknie/">Tak czy nie</a> · <a href="../wrozby/">Wróżby na andrzejki i sylwestra</a></footer>`;
const alfa = l => l.slice().sort((a, b) => a.n.localeCompare(b.n, 'pl'));
const grupa = (t, l) => `<h3>${t}</h3><p>${alfa(l).map(w => `<a href="${w.id}.html">${esc(w.n)}</a>`).join('')}</p>`;
const zen = S.lista.filter(w => w.p === 'k'), mez = S.lista.filter(w => w.p === 'm');
const wszystkie = `<div class="pod">${grupa('Imiona żeńskie', zen)}${grupa('Imiona męskie', mez)}</div>`;

let index = fs.readFileSync(dir + 'src/index.html', 'utf8').replace('{{CSS}}', css + fs.readFileSync(dir + 'src/strona.css', 'utf8'))
  .replace('{{WSZYSTKIE}}', wszystkie).replace('{{ILE}}', S.lista.length).replace('{{NAV}}', nav).replace('{{STOPKA}}', stopka).replaceAll('{{V}}', V);
const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Imiennik: znaczenie imion i imieniny', url: SITE, applicationCategory: 'LifestyleApplication', inLanguage: 'pl', offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' } };
index = index.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
fs.writeFileSync(dir + 'index.html', index);

// mały skrypt stron imion: odliczanie do najbliższych imienin i kopiowanie życzeń
const MIES = JSON.stringify(S.MIES);
const skrypt = `<script>(function(){var M=${MIES},t=new Date(),d0=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());document.querySelectorAll('.za[data-im]').forEach(function(e){var b=null;e.dataset.im.split('|').forEach(function(dm){var p=dm.split('.'),y=t.getFullYear(),x=Date.UTC(y,p[1]-1,+p[0]);if(x<d0)x=Date.UTC(y+1,p[1]-1,+p[0]);var z=Math.round((x-d0)/864e5);if(!b||z<b.z)b={z:z,dm:p};});if(b)e.innerHTML='Najbliższe: <b>'+(+b.dm[0])+' '+M[b.dm[1]-1]+'</b>, '+(b.z===0?'dziś!':b.z===1?'jutro':b.z===2?'pojutrze':'za '+b.z+' dni');});document.addEventListener('click',function(e){var k=e.target.closest('.kopiuj');if(k&&navigator.clipboard)navigator.clipboard.writeText(k.dataset.t).then(function(){k.textContent='✓ Skopiowano';setTimeout(function(){k.textContent='Kopiuj'},2000)});});})();</script>`;

for (const w of S.lista) {
  const k = w.p === 'k';
  const html = S.html({ typ: 'imie', w }, { h1: true, h: 'h2' }).replace(/ data-n="[^"]*"/g, '');
  const tytul = `${w.n}: znaczenie imienia, imieniny, charakter`;
  const opis = `Imię ${w.n} znaczy „${w.zn}”, pochodzenie ${S.POCH[w.po]}. Imieniny: ${w.im.map(S.dataTxt).join(', ')}. ${w.ch}`.slice(0, 158).replace(/\s\S*$/, '…');
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: `Co oznacza imię ${w.n}?`, acceptedAnswer: { '@type': 'Answer', text: `${w.n} znaczy „${w.zn}”. ${w.et}` } },
    { '@type': 'Question', name: `Kiedy ${w.n} obchodzi imieniny?`, acceptedAnswer: { '@type': 'Answer', text: `Imieniny: ${w.im.map(S.dataTxt).join(', ')}.` } },
    { '@type': 'Question', name: `Jakie są zdrobnienia imienia ${w.n}?`, acceptedAnswer: { '@type': 'Answer', text: w.zd.join(', ') + '.' } }] };
  const strona = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${SITE}${w.id}.html">
<meta property="og:title" content="${esc(w.n)}: co znaczy to imię?">
<meta property="og:description" content="${esc(w.n + ' znaczy „' + w.zn + '”. Imieniny: ' + w.im.map(S.dataTxt).join(', ') + '.')}">
<meta name="theme-color" content="#0d1028">
<link rel="icon" href="ikona.svg" type="image/svg+xml">
${naglowek}
<style>${css}.okr{font-size:15px;color:var(--mut);margin:22px 0 0}.okr a{color:var(--mut)}.szukaj.mala{margin:18px 0 0;max-width:none}.szukaj.mala .sbox input{font-size:20px;min-height:44px}.szukaj.mala .sbox button{width:44px;height:44px}</style>
<script type="application/ld+json">${JSON.stringify(faq).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header><div class="hd"><a class="logo" href="./"><img src="ikona.svg" alt="" width="30" height="30">Imiennik</a>
${nav}</div></header>
<main>
<form class="szukaj mala" action="./" role="search"><div class="sbox"><input name="q" type="text" placeholder="Sprawdź inne imię albo datę" aria-label="Imię albo data" maxlength="40"><button type="submit" class="go" aria-label="Pokaż"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></div></form>
<p class="okr"><a href="./">Imiennik</a> · Imię ${esc(w.n)}</p>
${html}
</main>
${stopka}
${skrypt}
</body>
</html>
`;
  fs.writeFileSync(dir + w.id + '.html', strona);
}
const sm = [SITE, ...S.lista.map(w => SITE + w.id + '.html')].map(u => `<url><loc>${u}</loc></url>`).join('\n');
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log(`imion: ${S.lista.length} (żeńskich ${zen.length}, męskich ${mez.length}); strony i sitemap.xml gotowe`);
