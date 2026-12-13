// Składa dane.js ze źródeł, generuje index.html, osobne strony godzin i liczb oraz sitemap.xml.
// Uruchom: node zbuduj.mjs   (przy zmianie .js podbij V)
import fs from 'node:fs'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const V = 1;
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/liczby/';
const src = fs.readdirSync(dir + 'src').filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(dir + 'src/' + f, 'utf8')).join('\n');
fs.writeFileSync(dir + 'dane.js', src + '\nwindow.LICZBY = L;\n');
const ctx = { window: {} }; vm.runInNewContext(src + '\nwindow.LICZBY = L;', ctx);
const L = ctx.window.LICZBY;
const S = createRequire(import.meta.url)(dir + 'silnik.js')(L);
const ids = new Set(); for (const w of L.wpisy) { if (ids.has(w.k)) throw new Error('Powtórzony wpis: ' + w.k); ids.add(w.k); if (w.zr.length !== 3) throw new Error('Co zrobić ≠ 3: ' + w.k); }
const esc = S.esc;
const css = fs.readFileSync(dir + 'src/styl.css', 'utf8');
const naglowek = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">`;
const stopka = `<footer>Teksty autorskie, do refleksji i rozrywki. <a href="../wrozka/">Wróżka: tarot, runy, numerologia</a> · <a href="../sennik/">Sennik</a> · <a href="../horoskop/">Horoskop</a> · <a href="../ksiezyc/">Kalendarz księżycowy</a> · <a href="../imiona/">Imiennik</a> · <a href="../zgodnosc/">Zgodność w parze</a> · <a href="../taknie/">Tak czy nie</a> · <a href="../wrozby/">Wróżby na andrzejki i sylwestra</a></footer>`;
const godz = L.wpisy.filter(w => w.godz), licz = L.wpisy.filter(w => !w.godz);
const grupa = (t, l) => `<h3>${t}</h3><p>${l.map(w => `<a href="${w.id}.html">${w.k}</a>`).join('')}</p>`;
const podw = godz.filter(w => w.d.slice(0, 2) === w.d.slice(2)), odw = godz.filter(w => !podw.includes(w));
const wszystkie = grupa('Godziny podwójne', podw) + grupa('Godziny odwrócone i inne', odw) + grupa('Liczby anielskie', licz.sort((a, b) => a.d.length - b.d.length || a.d.localeCompare(b.d)));

// strona główna
let index = fs.readFileSync(dir + 'src/index.html', 'utf8').replace('{{CSS}}', css + fs.readFileSync(dir + 'src/strona.css', 'utf8'))
  .replace('{{WSZYSTKIE}}', wszystkie).replaceAll('{{V}}', V);
const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Godziny lustrzane i liczby anielskie', url: SITE, applicationCategory: 'LifestyleApplication', inLanguage: 'pl', offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' } };
index = index.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
fs.writeFileSync(dir + 'index.html', index);

// strony stałe
for (const w of L.wpisy) {
  const o = S.odczyt(w.k);
  const tytul = w.godz ? `${w.k}: znaczenie godziny lustrzanej. Miłość, praca, pieniądze` : `${w.k}: liczba anielska, znaczenie w miłości, pracy i finansach`;
  const opis = `${w.godz ? 'Godzina ' : 'Liczba '}${w.k}${w.godz && /^(\d\d)\1$|^(\d)(\d)\3\2$/.test(w.d) ? ' (' + w.d + ')' : ''}: ${w.kr} ${w.pz}`.slice(0, 158).replace(/\s\S*$/, '…');
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: `Co oznacza ${w.godz ? 'godzina' : 'liczba'} ${w.k}?`, acceptedAnswer: { '@type': 'Answer', text: w.kr + ' ' + w.pz } },
    { '@type': 'Question', name: `Co oznacza ${w.k} w miłości?`, acceptedAnswer: { '@type': 'Answer', text: w.mi } },
    { '@type': 'Question', name: `Co zrobić, gdy widzisz ${w.k}?`, acceptedAnswer: { '@type': 'Answer', text: w.zr.join(' ') } }] };
  const html = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${SITE}${w.id}.html">
<meta property="og:title" content="${esc(w.k)}: co to znaczy?">
<meta property="og:description" content="${esc(w.kr)}">
<meta name="theme-color" content="#0d1028">
<link rel="icon" href="ikona.svg" type="image/svg+xml">
${naglowek}
<style>${css}.okr{font-size:15px;color:var(--mut);margin:22px 0 0}.okr a{color:var(--mut)}.szukaj.mala{margin:18px 0 0;max-width:none}.szukaj.mala .sbox input{font-size:20px;min-height:44px}.szukaj.mala .sbox button{width:44px;height:44px}</style>
<script type="application/ld+json">${JSON.stringify(faq).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header><div class="hd"><a class="logo" href="./"><img src="ikona.svg" alt="" width="30" height="30">Godziny lustrzane</a>
<nav><a href="../wrozka/">Wróżka</a><a href="../sennik/">Sennik</a><a href="../horoskop/">Horoskop</a><a href="../ksiezyc/">Księżyc</a><a href="../imiona/">Imiona</a><a href="../zgodnosc/">Zgodność</a><a href="../taknie/">Tak czy nie</a><a href="../wrozby/">Wróżby</a></nav></div></header>
<main>
<form class="szukaj mala" action="./" role="search"><div class="sbox"><input name="q" type="text" inputmode="decimal" placeholder="Sprawdź inną godzinę lub liczbę" aria-label="Godzina lub liczba" maxlength="20"><button type="submit" class="go" aria-label="Pokaż znaczenie"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></div></form>
<p class="okr"><a href="./">Godziny lustrzane i liczby anielskie</a> · ${w.godz ? 'Godzina ' : 'Liczba '}${w.k}</p>
${S.html(o, { h1: true, h: 'h2' })}
</main>
${stopka}
</body>
</html>
`;
  fs.writeFileSync(dir + w.id + '.html', html);
}
const sm = [SITE, ...L.wpisy.map(w => SITE + w.id + '.html')].map(u => `<url><loc>${u}</loc></url>`).join('\n');
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log(`wpisów: ${L.wpisy.length} (godzin ${godz.length}, liczb ${licz.length}); strony i sitemap.xml gotowe`);
