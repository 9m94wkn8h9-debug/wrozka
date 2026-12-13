// Składa dane.js ze źródeł i generuje osobne strony haseł (sen/*.html) oraz mapę strony.
// Uruchom: node zbuduj.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/sennik/';
const pliki = fs.readdirSync(dir + 'src/dane').filter(f => f.endsWith('.js')).sort();
const war = fs.readdirSync(dir + 'src/warianty').filter(f => f.endsWith('.js')).sort();
const dane = fs.readFileSync(dir + 'src/naglowek.js', 'utf8') + '\n' + pliki.map(f => fs.readFileSync(dir + 'src/dane/' + f, 'utf8')).join('\n')
  + '\n' + war.map(f => fs.readFileSync(dir + 'src/warianty/' + f, 'utf8')).join('\n') + '\ndomknij();\n';
fs.writeFileSync(dir + 'dane.js', dane);
const ctx = { window: {} }; vm.runInNewContext(dane, ctx);
const D = ctx.window.SENNIK, H = D.hasla, KAT = Object.fromEntries(D.kat.map(k => [k[0], k]));
const ids = new Set(); for (const h of H) { if (ids.has(h.id)) throw new Error('Powtórzone hasło: ' + h.id); ids.add(h.id); }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const css = fs.readFileSync(dir + 'src/hasło.css', 'utf8');
fs.mkdirSync(dir + 'sen', { recursive: true });
for (const h of H) {
  const pok = H.filter(x => x.k === h.k && x !== h).slice(0, 12);
  const opis = `${h.n} we śnie: ${h.t.split('. ')[0]}. Znaczenie według tradycji i psychologii snu.`.slice(0, 300);
  const ld = { '@context': 'https://schema.org', '@type': 'DefinedTerm', name: h.n, description: h.t, inDefinedTermSet: SITE };
  const html = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(h.n)}: sennik, znaczenie snu</title>
<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${SITE}sen/${h.id}.html">
<meta property="og:title" content="${esc(h.n)}: co znaczy ten sen?">
<meta property="og:description" content="${esc(opis)}">
<meta name="theme-color" content="#16133a">
<link rel="icon" href="../ikona.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Alegreya+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header><a class="logo" href="../">Sennik</a><a href="../#slownik">Słownik</a><a href="../#start">Opowiedz sen</a></header>
<main>
<p class="mut"><a href="../#slownik">Słownik</a> · ${esc(KAT[h.k][1])}</p>
<h1>${esc(h.n)}</h1>
<p class="lead">${esc(h.t)}</p>
${h.g.map(([g, l]) => `<h2>${g === 'Najczęściej' ? 'Najczęstsze sny o tym' : esc(g)}</h2><ul>${l.map(([a, b]) => `<li><b>${esc(a)}</b>: ${esc(b)}.</li>`).join('')}</ul>`).join('\n')}
<h2>W psychologii snu</h2><p>${esc(h.p)}</p>
<div class="duo"><div><h2>Gdy sen był przyjemny</h2><p>${esc(h.j)}</p></div><div><h2>Gdy sen budził niepokój</h2><p>${esc(h.l)}</p></div></div>
<h2>Zapytaj siebie</h2><p class="pyt">${esc(h.q)}</p>
<p class="cta"><a class="btn" href="../#start">Opisz cały sen i odczytaj wszystkie symbole</a></p>${h.id === 'liczby' ? '<p>Przyśniła ci się konkretna liczba albo godzina? Sprawdź jej znaczenie w dziale <a href="../../liczby/">Godziny lustrzane i liczby anielskie</a>.</p>' : ''}
<h2>Pokrewne symbole</h2><p class="pok">${pok.map(x => `<a href="${x.id}.html">${esc(x.n)}</a>`).join('')}</p>
</main>
<footer>Opisy w tym senniku są autorskie. Sennik służy refleksji i rozrywce, nie jest poradą medyczną. <a href="../../wrozka/">Wróżka: tarot, runy, horoskop</a> · <a href="../../horoskop/">Horoskop 2027</a> · <a href="../../ksiezyc/">Kalendarz księżycowy</a> · <a href="../../liczby/">Godziny lustrzane i liczby anielskie</a> · <a href="../../imiona/">Imiennik</a> · <a href="../../zgodnosc/">Zgodność w parze</a> · <a href="../../taknie/">Tak czy nie</a> · <a href="../../wrozby/">Wróżby na andrzejki i sylwestra</a></footer>
</body>
</html>
`;
  fs.writeFileSync(dir + 'sen/' + h.id + '.html', html);
}
const sm = [SITE, ...H.map(h => SITE + 'sen/' + h.id + '.html')].map(u => `<url><loc>${u}</loc></url>`).join('\n');
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log(`znaczeń szczegółowych: ${H.reduce((a, h) => a + h.w.length, 0)}`);
console.log(`dane.js: ${H.length} haseł, ${D.kat.length} działów; strony: ${H.length}; sitemap.xml gotowa`);
for (const k of D.kat) console.log('  ' + k[1] + ': ' + H.filter(h => h.k === k[0]).length);
