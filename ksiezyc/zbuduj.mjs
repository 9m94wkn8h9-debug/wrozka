// Generuje Kalendarz księżycowy: stronę główną, 4 strony tematyczne, strony miesięcy i lat, sitemap.xml.
// Uruchom: node zbuduj.mjs   (Node 18+). Obliczenia: silnik.js + Astronomy Engine.
import fs from 'node:fs';
import vm from 'node:vm';
import { TEMATY } from './src/teksty.mjs';

const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/ksiezyc/';
const V = 1; // wersja skryptów (podbij przy zmianie silnik.js/app.js – serwer trzyma .js w pamięci podręcznej rok)
const OD = [2026, 12], DO = [2030, 12]; // zakres stron miesięcy (aplikacja na stronie liczy każdy miesiąc)
const TERAZ = Date.UTC(2026, 11, 13, 11); // „dziś” w wersji zapisanej w HTML (przeglądarka i tak liczy na bieżąco)

fs.copyFileSync(dir + '../astronomy.browser.min.js', dir + 'astronomy.browser.min.js');
const ctx = { Intl, Date, Math }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(dir + 'astronomy.browser.min.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync(dir + 'silnik.js', 'utf8'), ctx);
const K = ctx.KS;
const { esc, MN, MG, MSLUG, DK, ZN, FAZY, KAT, TYP } = K;
const css = fs.readFileSync(dir + 'src/styl.css', 'utf8').replace(/\n/g, '');
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ty, tm, td] = K.dzisiaj(TERAZ);

const LOGO = '<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="17" stroke="#e8c877" stroke-width="1.6"/><path d="M24 6.5a14 14 0 1 0 0 27a11 11 0 0 1 0-27Z" fill="#f3ead2"/><circle cx="29" cy="12" r="1.3" fill="#e8c877"/><circle cx="32" cy="20" r="1" fill="#e8c877"/></svg>';
const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b0f22"/><path d="M38 12a21 21 0 1 0 0 40a16 16 0 0 1 0-40Z" fill="#f3ead2"/><circle cx="46" cy="20" r="2" fill="#e8c877"/><circle cx="50" cy="32" r="1.5" fill="#e8c877"/></svg>`;
fs.writeFileSync(dir + 'ikona.svg', ICON);

function strona({ tytul, opis, sciezka, gleb = 0, tresc, ld, on, skrypt = true, search }) {
  const r = '../'.repeat(gleb);
  const nav = [['', 'Dziś', 'd'], ['strzyzenie-wlosow.html', 'Strzyżenie', 'wlosy'], ['ogrod.html', 'Ogród', 'ogrod'], ['wazne-sprawy.html', 'Ważne sprawy', 'sprawy'], ['uroda-i-dom.html', 'Uroda i dom', 'cialo'], [`${ty + (tm === 12 ? 1 : 0)}/`, 'Fazy ' + (ty + (tm === 12 ? 1 : 0)), 'r']];
  return `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
${search ? `<meta name="claude:search" content="${esc(search)}">\n` : ''}<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${SITE}${sciezka}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(tytul)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:url" content="${SITE}${sciezka}">
<meta property="og:locale" content="pl_PL">
<meta name="theme-color" content="#0b0f22">
<link rel="icon" href="${r}ikona.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">
<style>${css}</style>
${(ld || []).map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body data-r="${r}">
<header><div class="hd"><a class="logo" href="${r || './'}">${LOGO}<span>Księżyc</span></a>
<nav aria-label="Główne">${nav.map(([h, n, k]) => `<a href="${r}${h || './'}"${on === k ? ' class="on"' : ''}>${n}</a>`).join('')}</nav></div></header>
<main>
${tresc}
</main>
<footer><p>Fazy, znaki i godziny liczone na bieżąco z położenia Księżyca (biblioteka Astronomy Engine), w czasie polskim. Zalecenia opisują tradycję ludową i astrologiczną, nie są poradą lekarską ani ogrodniczą gwarancją. Wszystkie teksty są autorskie.</p>
<p><a href="${r || './'}">Kalendarz księżycowy</a> · <a href="${r}../wrozka/">Wróżka: tarot, runy, horoskop urodzeniowy</a> · <a href="${r}../horoskop/">Horoskop 2027</a> · <a href="${r}../sennik/">Sennik</a> · <a href="${r}../liczby/">Godziny lustrzane</a> · <a href="${r}../imiona/">Imiennik</a> · <a href="${r}../zgodnosc/">Zgodność w parze</a> · <a href="${r}../taknie/">Tak czy nie</a> · <a href="${r}../wrozby/">Wróżby na andrzejki i sylwestra</a></p></footer>
${skrypt ? `<script src="${r}astronomy.browser.min.js?v=${V}"></script>\n<script src="${r}silnik.js?v=${V}"></script>\n<script src="${r}app.js?v=${V}"></script>` : ''}
</body>
</html>
`;
}
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const faqHtml = faq => `<h2>Pytania i odpowiedzi</h2><div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const crumbs = (r, ...xs) => `<p class="crumbs"><a href="${r || './'}">Kalendarz księżycowy</a>${xs.map(x => ` › ${x}`).join('')}</p>`;
const select = `<label class="miasto">Wschód i zachód dla <select data-ks="miasto">${K.MIASTA.map(c => `<option>${c[0]}</option>`).join('')}</select></label>`;

// ---------- bloki „na żywo” (zapisane stanem z dnia budowania, przeglądarka odświeża) ----------
function blokNext(ms, r = '') {
  return `<div class="next" data-ks="next">${K.nastepne(ms, 4).map(n => { const p = K.lok(n.ms); const dni = Math.ceil((n.ms - ms) / 864e5); return `<a class="nx" href="${r}${K.urlMies(p.y, p.m)}#d${p.d}" style="text-decoration:none">${K.ikona(K.QK[n.q], 36)}<b>${K.QN[n.q]}</b><span><em>${p.d} ${MG[p.m - 1]}</em>, ${K.hhmm(n.ms)} · za ${dni} ${dni === 1 ? 'dzień' : 'dni'}</span></a>`; }).join('')}</div>`;
}
function blokBest(dni, kat, r = '', ile = 8) {
  const one = k => { const b = K.najlepsze(dni, k, ile); return b.length ? b.map(x => K.chipDzien(x, k)).join('') : '<span class="mut">Brak wyraźnie dobrych dni w tym okresie.</span>'; };
  if (kat) return `<div class="chips" data-ks="best" data-kat="${kat}" data-ile="${ile}">${one(kat)}</div>`;
  return `<div class="best" data-ks="best">${['wlosy', 'ogrod', 'sprawy', 'cialo'].map(k => `<div><h3><a href="${r}${KAT[k].url}">${KAT[k].ik} ${KAT[k].n} →</a></h3><div class="chips">${one(k)}</div></div>`).join('')}</div>`;
}
function blokKal(y, m, filtr) {
  const M = K.miesiac(y, m);
  const fl = [['', 'Fazy'], ['wlosy', '✂ Strzyżenie'], ['ogrod', '🌱 Siew'], ['sprawy', '✦ Sprawy'], ['cialo', '☽ Depilacja']];
  return `<section data-ks="kal" data-y="${y}" data-m="${m}" data-f="${filtr || ''}">
<div class="mh"><button type="button" class="ar" data-k="-1" aria-label="Poprzedni miesiąc">‹</button><h2 data-k="t">${cap(MN[m - 1])} ${y}</h2><button type="button" class="ar" data-k="1" aria-label="Następny miesiąc">›</button></div>
<div class="flt" role="group" aria-label="Zaznacz najlepsze dni">${fl.map(([k, n]) => `<button type="button" data-fl="${k}" aria-pressed="${(filtr || '') === k}">${n}</button>`).join('')}</div>
<div data-k="g">${K.siatka(M, { dzis: [ty, tm, td] })}</div>
<p class="leg"><span><i class="oc o2">★</i>najlepszy</span><span><i class="oc o1">✓</i>dobry</span><span><i class="oc o0">·</i>obojętny</span><span><i class="oc ox">✕</i>unikaj</span><span>Kliknij dzień, aby zobaczyć szczegóły.</span></p>
<div data-k="sel"></div>
</section>`;
}

// ---------- strona główna ----------
const dzisD = K.dzien(ty, tm, td, 'Warszawa');
const okno = K.zakres(ty, tm, td, 45);
const lata = []; for (let y = OD[0]; y <= DO[0]; y++) lata.push(y);
const miesiace = []; for (let y = OD[0], m = OD[1]; y < DO[0] || (y === DO[0] && m <= DO[1]); m === 12 ? (y++, m = 1) : m++) miesiace.push([y, m]);
const rokB = ty + (tm === 12 ? 1 : 0);
{
  const tresc = `<h1>Kalendarz księżycowy</h1>
<p class="lead">Faza Księżyca dziś i od razu odpowiedź: czy to dobry dzień na strzyżenie, siew, ważne sprawy i depilację. Wszystko liczone na bieżąco dla Polski, na każdy kolejny miesiąc i rok.</p>
<div class="tools">${select}<a class="small" href="${K.urlMies(ty, tm)}">Cały ${MN[tm - 1]} ${ty} dzień po dniu →</a></div>
<div data-ks="dzis">${K.szczegoly(dzisD, { dzis: true, linki: true })}</div>
<h2>Najbliższe fazy</h2>
${blokNext(TERAZ)}
<h2>Najlepsze dni w najbliższych tygodniach</h2>
${blokBest(okno)}
${blokKal(ty, tm)}
<h2>Kalendarz na każdy miesiąc</h2>
<p class="mut">Strona każdego miesiąca ma listę dni z fazą, znakiem i oceną dla strzyżenia, ogrodu, ważnych spraw i depilacji, a każdy dzień rozwija się w pełny opis.</p>
<div class="ym">${miesiace.filter(([y]) => y <= rokB).map(([y, m]) => `<a href="${K.urlMies(y, m)}"${y === ty && m === tm ? ' class="on"' : ''}>${K.ikona(180, 18)}${cap(MN[m - 1])} ${y}</a>`).join('')}</div>
<p class="small" style="margin-top:10px">Fazy Księżyca na cały rok: ${lata.map(y => `<a href="${y}/">${y}</a>`).join(' · ')}</p>
<div class="cta"><p><b>Pełnia to dobry czas na wróżbę.</b> Zadaj pytanie i wylosuj kartę dnia albo rozłóż tarota w Wróżce. Karta dnia jest za darmo.</p><a class="btn" href="../wrozka/">Wylosuj kartę dnia</a></div>
<h2>Jak czytać kalendarz</h2>
<div class="cards">
<div class="card"><h3>Faza</h3><p>Od nowiu do pełni Księżyc przybywa: czas zaczynania i wzrostu. Od pełni do nowiu ubywa: czas kończenia, porządków i oczyszczania.</p></div>
<div class="card"><h3>Znak</h3><p>Co dwa, trzy dni Księżyc przechodzi do kolejnego znaku zodiaku. Znak nadaje dniu nastrój i decyduje, czy to dzień owocu, korzenia, kwiatu czy liścia.</p></div>
<div class="card"><h3>Oceny</h3><p>Gwiazdka to najlepszy dzień, zielony znak dobry, kropka obojętny, a krzyżyk dzień, którego tradycja każe unikać. Gdy znak zmienia się w ciągu dnia, podajemy godzinę.</p></div>
<div class="card"><h3>Sny przy pełni</h3><p>W pełnię sny bywają wyraźniejsze. Jeśli coś ci się przyśniło, sprawdź znaczenie w <a href="../sennik/">Senniku</a>.</p></div>
</div>`;
  fs.writeFileSync(dir + 'index.html', strona({ tytul: 'Kalendarz księżycowy: faza Księżyca dziś, strzyżenie, ogród, ważne sprawy', opis: 'Faza Księżyca dziś i kalendarz księżycowy na każdy miesiąc: najlepsze dni na strzyżenie włosów, siew i sadzenie, ważne decyzje i depilację. Godziny w czasie polskim, wschód i zachód Księżyca.', sciezka: '', tresc, on: 'd', search: 'Kalendarz księżycowy po polsku: na górze faza Księżyca dziś z dużym obrazem tarczy, znak zodiaku, oświetlenie, wschód i zachód dla wybranego miasta oraz ocena dnia dla strzyżenia włosów, siewu i sadzenia, ważnych spraw oraz depilacji i porządków. Niżej najbliższe pełnie i nowie, najlepsze dni w najbliższych tygodniach i kalendarz miesiąca z filtrem dobrych dni, na każdy miesiąc i rok. Granatowa, nocna oprawa ze złotymi akcentami.', ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Kalendarz księżycowy', url: SITE, inLanguage: 'pl' }] }));
}

// ---------- strony tematyczne ----------
for (const [kat, T] of Object.entries(TEMATY)) {
  const x = dzisD;
  const opisy = { wlosy: K.opisWlosy, ogrod: (f, z) => K.opisOgrod(f, z, x.ev), sprawy: (f, z) => K.opisSprawy(f, z, x.ev), cialo: K.opisCialo };
  const tresc = `${crumbs('', esc(KAT[kat].n))}
<h1>${esc(T.h1)}</h1>
<p class="lead">${T.lead}</p>
<div data-ks="werdykt" data-kat="${kat}">${werdykt(kat, x, opisy)}</div>
<h2>Najlepsze dni w najbliższych 6 tygodniach</h2>
${blokBest(okno, kat, '', 12)}
${blokKal(ty, tm, kat)}
${T.zasady}
${faqHtml(T.faq)}
<h2>Kalendarz na każdy miesiąc</h2>
<div class="ym">${miesiace.filter(([y]) => y <= rokB).map(([y, m]) => `<a href="${K.urlMies(y, m)}">${cap(MN[m - 1])} ${y}</a>`).join('')}</div>
<div class="cta"><p>Chcesz wiedzieć więcej o swoim dniu? Wróżka liczy twój horoskop dnia z prawdziwych pozycji planet i podpowiada kartą tarota.</p><a class="btn" href="../wrozka/">Otwórz Wróżkę</a></div>`;
  fs.writeFileSync(dir + T.plik, strona({ tytul: T.tytul, opis: T.opis, sciezka: T.plik, tresc, on: kat, ld: [faqLd(T.faq)] }));
}
function werdykt(kat, x, opisy) {
  const o = K.OC[x.o[kat]];
  const t = K.dzien(...K.plus(x.y, x.m, x.d, 1));
  const o2 = K.OC[t.o[kat]];
  const txt = { wlosy: K.opisWlosy(x.f, x.z, x.o), ogrod: K.opisOgrod(x.f, x.z, x.ev), sprawy: K.opisSprawy(x.f, x.z, x.ev), cialo: K.opisCialo(x.f, x.z) }[kat];
  return `<div class="dz"><div class="dzh">${K.duzy(x.kat, FAZY[x.f].n)}<div>
<p class="kiedy">Dziś, ${K.fdw(x)} · ${FAZY[x.f].n} · Księżyc <span class="zn">${K.SYM(x.z)}</span> ${ZN[x.z].w}</p>
<h2 class="faza">${KAT[kat].n}: ${o.n}</h2>
<ul class="facts"><li><i class="oc ${o.c}">${o.s}</i> dziś <b>${o.n}</b></li><li><i class="oc ${o2.c}">${o2.s}</i> jutro <b>${o2.n}</b></li>${kat === 'ogrod' ? `<li>${TYP[ZN[x.z].el].ik} <b>${TYP[ZN[x.z].el].n.toLowerCase()}</b></li><li>${x.ev.wzn ? 'wznoszący' : 'opadający'}</li>` : ''}</ul>
<p class="kr">${txt}</p></div></div></div>`;
}

// ---------- strony miesięcy ----------
const urls = ['', ...Object.values(TEMATY).map(t => t.plik)];
for (let i = 0; i < miesiace.length; i++) {
  const [y, m] = miesiace[i];
  const M = K.miesiac(y, m, 'Warszawa');
  fs.mkdirSync(dir + y, { recursive: true });
  const prev = miesiace[i - 1], next = miesiace[i + 1];
  const href = ([a, b]) => (a === y ? '' : `../${a}/`) + MSLUG[b - 1] + '.html';
  const fazy = M.dni.filter(x => x.q).map(x => `<a class="nx" href="#d${x.d}" style="text-decoration:none">${K.ikona(K.QK[x.q.q], 36)}<b>${K.QN[x.q.q]}</b><span><em>${x.d} ${MG[m - 1]}</em>, ${DK[x.wd]}, ${K.hhmm(x.q.ms)}</span></a>`).join('');
  const zdarz = M.dni.flatMap(x => [x.zc ? `${x.d} ${MG[m - 1]}: ${x.zc.typ === 'K' ? 'zaćmienie Księżyca' : 'zaćmienie Słońca'} ${K.ZACN[x.zc.kind]}${x.zc.typ === 'K' ? (x.zc.pl ? ', widoczne w Polsce' : ', w Polsce niewidoczne') : (x.zc.proc ? `, w Polsce zakryte ok. ${x.zc.proc}% tarczy` : ', w Polsce niewidoczne')}` : null, x.f === 'pelnia' && x.km < 362000 ? `${x.d} ${MG[m - 1]}: superpełnia` : null]).filter(Boolean);
  const best = ['wlosy', 'ogrod', 'sprawy', 'cialo'].map(k => { const b = K.najlepsze(M.dni, k, 10); return `<div><h3><a href="../${KAT[k].url}">${KAT[k].ik} ${KAT[k].n}</a></h3><div class="chips">${b.map(x => K.chipDzien(x, k, '#d' + x.d)).join('') || '<span class="mut">brak wyraźnie dobrych dni</span>'}</div></div>`; }).join('');
  const typy = [0, 1, 2, 3].map(e => { const d = M.dni.filter(x => ZN[x.z].el === e && x.o.ogrod >= 1).map(x => x.d); return d.length ? `<li>${TYP[e].ik} <b>${TYP[e].n}</b> (siew): ${d.join(', ')} ${MG[m - 1]}</li>` : ''; }).join('');
  const nm = MN[m - 1];
  const tresc = `${crumbs('../', `<a href="./">${y}</a>`, cap(nm))}
<h1>Kalendarz księżycowy: ${nm} ${y}</h1>
<p class="lead">Fazy Księżyca, znaki zodiaku i najlepsze dni ${MG[m - 1].replace(/a$/, 'a')} ${y} na strzyżenie, siew i sadzenie, ważne sprawy i depilację. Godziny w czasie polskim.</p>
<div class="next">${fazy}</div>
${zdarz.length ? `<ul class="zd">${zdarz.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
<h2>Najlepsze dni w miesiącu</h2>
<div class="best">${best}</div>
${typy ? `<ul class="zd" style="margin-top:12px">${typy}</ul>` : ''}
<h2>Dzień po dniu</h2>
<p class="mut small">Kliknij dzień, aby zobaczyć pełny opis. ✂ strzyżenie · 🌱 siew i sadzenie · ✦ nowe sprawy · ☽ depilacja i porządki. Wschód i zachód Księżyca podajemy na stronie głównej dla wybranego miasta.</p>
${K.lista(M)}
<p class="leg"><span><i class="oc o2">★</i>najlepszy</span><span><i class="oc o1">✓</i>dobry</span><span><i class="oc o0">·</i>obojętny</span><span><i class="oc ox">✕</i>unikaj</span></p>
<div class="mh">${prev ? `<a class="ar" href="${href(prev)}" aria-label="${MN[prev[1] - 1]} ${prev[0]}">‹</a>` : ''}<h2 style="font-size:20px;text-align:center">${prev ? cap(MN[prev[1] - 1]) + ' ' + prev[0] : ''}${prev && next ? ' · ' : ''}${next ? cap(MN[next[1] - 1]) + ' ' + next[0] : ''}</h2>${next ? `<a class="ar" href="${href(next)}" aria-label="${MN[next[1] - 1]} ${next[0]}">›</a>` : ''}</div>
<div class="cta"><p>Faza Księżyca na dziś, wschód i zachód dla twojego miasta i kalendarz każdego kolejnego miesiąca znajdziesz na stronie głównej.</p><a class="btn" href="../">Księżyc dziś</a></div>`;
  const opis = `Kalendarz księżycowy na ${nm} ${y}: ${M.dni.filter(x => x.q).map(x => `${K.QN[x.q.q].toLowerCase()} ${x.d} ${MG[m - 1]}`).join(', ')}. Najlepsze dni na strzyżenie włosów, siew, ważne sprawy i depilację, dzień po dniu.`;
  const html = strona({ tytul: `Kalendarz księżycowy ${nm} ${y}: fazy, strzyżenie, ogród`, opis, sciezka: `${y}/${MSLUG[m - 1]}.html`, gleb: 1, tresc, on: '', ld: [] });
  fs.writeFileSync(dir + `${y}/${MSLUG[m - 1]}.html`, html);
  urls.push(`${y}/${MSLUG[m - 1]}.html`);
}

// ---------- strony lat ----------
for (const y of lata) {
  const rows = [], zac = [];
  for (let m = 1; m <= 12; m++) {
    const M = K.miesiac(y, m);
    for (const x of M.dni) {
      if (x.q) rows.push({ x, q: x.q.q });
      if (x.zc) zac.push(x);
    }
  }
  const pelnie = rows.filter(r => r.q === 2), nowie = rows.filter(r => r.q === 0);
  const wiersz = r => `<tr${r.x.f === 'pelnia' && r.x.km < 362000 ? ' class="wa"' : ''}><td>${K.ikona(K.QK[r.q], 20)} ${r.x.d} ${MG[r.x.m - 1]}</td><td>${DK[r.x.wd]}</td><td>${K.hhmm(r.x.q.ms)}</td><td><span class="zn">${K.SYM(Math.floor(((K.A.SunPosition(K.T(r.x.q.ms)).elon + (r.q === 2 ? 180 : 0)) % 360) / 30))}</span> ${ZN[Math.floor(((K.A.SunPosition(K.T(r.x.q.ms)).elon + (r.q === 2 ? 180 : 0)) % 360) / 30)].w}${r.x.f === 'pelnia' && r.x.km < 362000 ? ' · superpełnia' : ''}${r.x.zc ? ' · zaćmienie' : ''}</td><td><a href="${MSLUG[r.x.m - 1]}.html#d${r.x.d}">dzień →</a></td></tr>`;
  const tabela = (arr, t) => `<div class="tw"><table class="ev"><thead><tr><th>${t}</th><th></th><th>Godzina</th><th>Znak</th><th></th></tr></thead><tbody>${arr.map(wiersz).join('')}</tbody></table></div>`;
  const ms = miesiace.filter(([a]) => a === y);
  const tresc = `${crumbs('../', String(y))}
<h1>Fazy Księżyca ${y}</h1>
<p class="lead">Wszystkie pełnie, nowie i kwadry w ${y} roku z dokładną godziną w czasie polskim, znakiem zodiaku i zaćmieniami. W ${y} roku jest ${pelnie.length} pełni i ${nowie.length} nowi.</p>
${ms.length ? `<div class="ym">${ms.map(([a, m]) => `<a href="${MSLUG[m - 1]}.html">${cap(MN[m - 1])} ${a}</a>`).join('')}</div>` : ''}
<h2>Pełnia ${y}</h2>${tabela(pelnie, 'Pełnia')}
<h2>Nów ${y}</h2>${tabela(nowie, 'Nów')}
${zac.length ? `<h2>Zaćmienia ${y}</h2><ul class="zd">${zac.map(x => `<li>${x.d} ${MG[x.m - 1]}, ${K.hhmm(x.zc.ms)}: <b>${x.zc.typ === 'K' ? 'zaćmienie Księżyca' : 'zaćmienie Słońca'} ${K.ZACN[x.zc.kind]}</b>${x.zc.typ === 'K' ? (x.zc.pl ? ', widoczne w Polsce' : ', w Polsce niewidoczne') : (x.zc.proc ? `, w Polsce zakryte ok. ${x.zc.proc}% tarczy` : ', w Polsce niewidoczne')}</li>`).join('')}</ul>` : ''}
<h2>Kwadry ${y}</h2>${tabela(rows.filter(r => r.q === 1 || r.q === 3), 'Kwadra')}
<p class="small mut">Superpełnia: pełnia, gdy Księżyc jest bliżej niż 362 tys. km od Ziemi; wygląda wtedy na większy i jaśniejszy. Lata: ${lata.map(a => a === y ? `<b>${a}</b>` : `<a href="../${a}/">${a}</a>`).join(' · ')}</p>
${y === 2027 ? '<div class="cta"><p>Co przyniesie ci 2027 rok? Horoskop roczny dla twojego znaku, miesiąc po miesiącu.</p><a class="btn" href="../../horoskop/">Horoskop 2027</a></div>' : ''}`;
  fs.mkdirSync(dir + y, { recursive: true });
  fs.writeFileSync(dir + `${y}/index.html`, strona({ tytul: `Fazy Księżyca ${y}: pełnia i nów, kalendarz z godzinami`, opis: `Pełnia Księżyca ${y}: ${pelnie.slice(0, 4).map(r => `${r.x.d} ${MG[r.x.m - 1]}`).join(', ')} i kolejne. Wszystkie pełnie, nowie, kwadry i zaćmienia ${y} roku z godziną w czasie polskim.`, sciezka: `${y}/`, gleb: 1, tresc, on: y === rokB ? 'r' : '' }));
  urls.push(`${y}/`);
}

fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc>${u === '' || u.endsWith('.html') && !u.includes('/') ? '<changefreq>daily</changefreq>' : ''}</url>`).join('\n')}\n</urlset>\n`);
console.log('Gotowe:', urls.length, 'adresów');
