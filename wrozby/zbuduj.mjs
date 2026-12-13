// Generuje strony działu „Wróżby andrzejkowe i sylwestrowe” i sitemap.xml.
// Uruchom: node zbuduj.mjs   (przy zmianie któregokolwiek pliku .js podbij V)
import fs from 'node:fs'; import { createRequire } from 'node:module';
const V = 1;
const dir = new URL('.', import.meta.url).pathname;
const SITE = 'https://platform.expert/wrozby/';
const WR = createRequire(import.meta.url)(dir + 'dane.js');
const { esc } = WR;
const css = ['styl.css', 'wspolne.css', 'wrozby.css'].map(f => fs.readFileSync(dir + 'src/' + f, 'utf8')).join('\n');
const szablon = fs.readFileSync(dir + 'src/szablon.html', 'utf8');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const faqLD = l => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const okrLD = (n, u) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Wróżby andrzejkowe i sylwestrowe', item: SITE }, { '@type': 'ListItem', position: 2, name: n, item: SITE + u }] });
const faqHTML = l => `<section class="faq"><h2>Pytania i odpowiedzi</h2>${l.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;

// ---------- ilustracje ----------
const IK = {
  wosk: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="24" y="30" width="16" height="30" rx="2" fill="#f1e6cc"/><path d="M32 8c5 7 6 12 3 16-1 2-5 2-6 0-3-4-2-9 3-16z" fill="#ffb867"/><circle cx="32" cy="20" r="12" fill="#ffb86722"/><path d="M40 34c3 0 3 5 1 8" stroke="#f1e6cc" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="41" cy="45" r="2.5" fill="#f1e6cc"/></svg>',
  buty: '<svg viewBox="0 0 78 44" aria-hidden="true"><path d="M4 34C2 26 6 22 12 22L30 22L34 8L46 8L48 22C60 22 70 25 74 31L74 36L4 36Z" fill="#ff9f8a"/><path d="M4 36L74 36L74 40L4 40Z" fill="#7a3b2e"/></svg>',
  kubki: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 12h32l7 44H9z" fill="#e9765a"/><ellipse cx="32" cy="56" rx="23" ry="4" fill="#8e2f20"/><circle cx="32" cy="32" r="4" fill="#f4cf7a"/></svg>',
  winogrona: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c2 4 6 6 10 5" stroke="#7fae4a" stroke-width="3" fill="none" stroke-linecap="round"/>' + [[22, 18], [32, 18], [42, 18], [27, 28], [37, 28], [47, 28], [17, 28], [22, 38], [32, 38], [42, 38], [27, 48], [37, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#9cc760"/>`).join('') + '</svg>',
  zyczenie: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 14h40v28l-6 6-4-4-6 8-5-6-6 6-4-6-5 4-4-6z" fill="#fbf3df"/><path d="M18 22h28M18 29h22" stroke="#c9b38a" stroke-width="2"/><path d="M26 58c-4-6 0-10 6-14 2 4 8 6 6 12" fill="#ffb867"/></svg>',
  los: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="29" y="2" width="6" height="26" rx="2" fill="#f6e2b6"/><rect x="16" y="20" width="32" height="40" rx="5" fill="#a8672f"/><rect x="22" y="30" width="20" height="18" rx="2" fill="#fbf3df"/><text x="32" y="43" font-size="9" font-weight="700" fill="#b3242f" text-anchor="middle" font-family="serif">LOS</text></svg>',
  slownik: '<svg viewBox="0 0 100 100" aria-hidden="true">' + WR.svg(WR.KSZTALTY[2].f, '#f4cf7a') + '</svg>',
  andrzejki: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54C14 42 8 32 9 23c1-9 13-12 23 0 10-12 22-9 23 0 1 9-5 19-23 31z" fill="#ff9f8a"/><path d="M14 12l36 36" stroke="#f4cf7a" stroke-width="3" stroke-linecap="round"/></svg>',
  sylwester: '<svg viewBox="0 0 64 64" aria-hidden="true">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="32" y1="30" x2="${(32 + Math.cos(a * Math.PI / 180) * 22).toFixed(1)}" y2="${(30 + Math.sin(a * Math.PI / 180) * 22).toFixed(1)}" stroke="#f4cf7a" stroke-width="3" stroke-linecap="round"/>`).join('') + '<circle cx="32" cy="30" r="5" fill="#ffe7ae"/></svg>'
};
const WROZBY = [
  { id: 'wosk', u: 'lanie-wosku.html', n: 'Lanie wosku', o: 'Wylej wosk przez oczko klucza, obróć go przy świecy i odczytaj cień na ścianie. 40 kształtów i ich znaczenia.', tag: 'Andrzejki i sylwester' },
  { id: 'buty', u: 'wrozba-z-butami.html', n: 'Wróżba z butami', o: 'Każdy stawia but, ostatni idzie na przód. Czyj pierwszy przekroczy próg?', tag: 'Andrzejki · w kilka osób' },
  { id: 'kubki', u: 'wrozba-z-kubkow.html', n: 'Wróżba z kubków', o: 'Pod kubkami obrączka, moneta, klucz i listek. Kubki się tasują, a ty wybierasz.', tag: 'Andrzejki' },
  { id: 'winogrona', u: '12-winogron.html', n: '12 winogron o północy', o: 'Hiszpański zwyczaj: z każdym uderzeniem dzwonu jedno winogrono i wróżba na jeden miesiąc.', tag: 'Sylwester' },
  { id: 'zyczenie', u: 'spalone-zyczenie.html', n: 'Spalone życzenie', o: 'Napisz życzenie na kartce i spal je na ekranie. Tekst nie wychodzi poza twój telefon.', tag: 'Sylwester' },
  { id: 'los', u: 'noworoczny-los.html', n: 'Noworoczny los', o: 'Potrząśnij pudełkiem jak w japońskiej świątyni i wylosuj kartkę z wróżbą na cały rok.', tag: 'Nowy Rok' }
];
const ARTYKULY = [
  { id: 'andrzejki', u: 'wrozby-andrzejkowe.html', n: 'Wróżby andrzejkowe', o: 'Wszystkie tradycyjne wróżby na wieczór 29 listopada i jak je przygotować w domu.', tag: 'Poradnik' },
  { id: 'sylwester', u: 'wrozby-sylwestrowe.html', n: 'Wróżby sylwestrowe', o: 'Polskie i światowe zwyczaje na północ: od winogron po walizkę wokół bloku.', tag: 'Poradnik' },
  { id: 'slownik', u: 'znaczenie-ksztaltow-z-wosku.html', n: 'Znaczenie kształtów z wosku', o: 'Słownik 40 kształtów: serce, obrączka, łódź, ptak, klucz i inne.', tag: 'Słownik' }
];
const kafel = (w, duzy) => `<a class="kafel${duzy ? ' duzy' : ''}" href="${w.u}">${IK[w.id]}<div><h3>${esc(w.n)}</h3><p>${esc(w.o)}</p><span class="tag">${esc(w.tag)}</span></div></a>`;
const kafle = bez => WROZBY.concat(ARTYKULY).filter(w => w.id !== bez).map(w => kafel(w)).join('');

function strona(o) {
  let h = szablon;
  const skrypty = o.modul ? ['dane.js', 'wspolne.js', o.modul + '.js'].map(s => `<script src="${s}?v=${V}"></script>`).join('\n') : '';
  const r = { TITLE: o.title, DESC: o.desc, URL: SITE + (o.u === 'index.html' ? '' : o.u), OGT: o.ogt || o.h1, H1: o.h1, LEAD: o.lead,
    OKR: o.u === 'index.html' ? '' : `<p class="okr"><a href="./">Wróżby andrzejkowe i sylwestrowe</a> · ${esc(o.krotko || o.h1)}</p>`,
    APP: o.app || '', TRESC: o.tresc || '', INNE_H: o.inneH || 'Inne wróżby na andrzejki i sylwestra', KAFLE: o.kafle || kafle(o.id),
    LD: [o.faq ? ld(faqLD(o.faq)) : '', o.u === 'index.html' ? '' : ld(okrLD(o.krotko || o.h1, o.u)), o.ld ? ld(o.ld) : ''].filter(Boolean).join('\n'),
    CSS: css, MODUL: o.modul || '', SKRYPTY: skrypty };
  for (const [k, v] of Object.entries(r)) h = h.replaceAll('{{' + k + '}}', () => String(v));
  fs.writeFileSync(dir + o.u, h);
  return o.u;
}
const app = (n, u) => ({ '@context': 'https://schema.org', '@type': 'WebApplication', name: n, url: SITE + u, applicationCategory: 'GameApplication', inLanguage: 'pl', offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' } });
const dalejCTA = `<div class="cta-w"><p><b>Chcesz zajrzeć głębiej w nadchodzący rok?</b> Rozkład „Rok przed tobą” to dwanaście kart tarota, po jednej na każdy miesiąc, z pełnym odczytem.</p><a class="btn" href="../wrozka/#rok">Rok przed tobą we Wróżce</a><a class="btn2" href="../horoskop/">Horoskop na 2027</a></div>`;
const gracze = '<div class="gracze" id="gracze"></div>';
const strony = [];

// ---------- strona główna ----------
const FAQ_GL = [
  ['Kiedy są andrzejki?', 'Andrzejki to wieczór 29 listopada, w wigilię dnia świętego Andrzeja (30 listopada). Właśnie wtedy tradycyjnie leje się wosk i wróży o miłości.'],
  ['Czy można lać wosk w sylwestra?', 'Tak. W Polsce lanie wosku kojarzy się głównie z andrzejkami, ale w wielu domach wróży się tak również w sylwestra, a w Niemczech i Austrii lanie metalu lub wosku to jeden z najważniejszych sylwestrowych zwyczajów.'],
  ['Czy wróżby działają w kilka osób na jednym telefonie?', 'Tak. Dopiszcie imiona na stronie głównej albo nad wybraną wróżbą. Wróżby same zmieniają osobę po kolei, a na końcu wieczoru zobaczycie listę „Wróżby wieczoru”, którą można wysłać znajomym.'],
  ['Czy imiona i życzenia są gdzieś zapisywane?', 'Imiona i wyniki zostają tylko w pamięci twojej przeglądarki. Treść spalonego życzenia nie jest zapisywana nawet tam. Nic nie jest wysyłane na serwer.'],
  ['Czy to prawdziwe wróżby?', 'To tradycyjne zabawy, które ludzie powtarzają od pokoleń, przeniesione na ekran. Traktuj je jako rozrywkę i dobry pretekst do rozmowy o planach na nowy rok.']
];
strony.push(strona({
  u: 'index.html', id: '',
  title: 'Wróżby andrzejkowe i sylwestrowe online: lanie wosku i inne',
  desc: 'Lanie wosku z cieniem na ścianie, wróżba z butami i kubkami, 12 winogron o północy, spalone życzenie i noworoczny los. Za darmo, także w kilka osób na jednym telefonie.',
  ogt: 'Wróżby na andrzejki i sylwestra: lanie wosku online',
  h1: 'Wróżby na andrzejki i sylwestra',
  lead: 'Wylej wosk i odczytaj cień na ścianie, ustaw buty do drzwi, zjedz 12 winogron o północy. Wróżcie razem przy jednym telefonie albo każdy na swoim.',
  modul: 'start',
  app: `<div style="text-align:center"><div class="odliczanie" id="odliczanie"><b>&nbsp;</b><span>&nbsp;</span></div></div>
<section class="wieczor hidden" id="wieczor"><h2>Wróżby wieczoru</h2><ol id="wLista"></ol><div class="akcje"><button type="button" class="btn" id="wWyslij">Wyślij znajomym</button><button type="button" class="btn2" id="wCzysc">Wyczyść</button></div></section>
<section class="wszystkie-wr" style="margin-top:26px"><h2>Wybierz wróżbę</h2><div class="kafle">${kafel(WROZBY[0], true)}${WROZBY.slice(1).map(w => kafel(w)).join('')}</div></section>
<section class="razem"><h2>Wróżycie w kilka osób?</h2>${gracze}<p class="mut small" style="text-align:center;margin:8px 0 0">Imiona przejdą z wami do każdej wróżby i będą się zmieniać po kolei. Zostają tylko w tym telefonie.</p></section>`,
  tresc: `<section class="tresc">
<h2>Andrzejki czy sylwester?</h2>
<p>Najważniejsze polskie wróżby przypadają na wieczór 29 listopada. Andrzejki były kiedyś wieczorem panien, które chciały się dowiedzieć, czy w nadchodzącym roku wyjdą za mąż. Chłopcy wróżyli sobie wcześniej, w katarzynki, 24 listopada. Dziś bawią się wszyscy razem i pytają nie tylko o ślub, ale o miłość, pracę i podróże.</p>
<p>Sylwester ma swoje własne zwyczaje, a wiele z nich przyszło z innych krajów: dwanaście winogron z Hiszpanii, spalone życzenie z Rosji, losowanie wróżby w japońskiej świątyni. Lanie wosku pasuje do obu wieczorów, bo w Niemczech, Austrii i Finlandii to typowa zabawa sylwestrowa.</p>
<h2>Jak to działa na jednym telefonie</h2>
<p>Dopiszcie imiona osób przy stole. Każda wróżba pokaże, czyja jest kolej, a po wyniku przycisk „Następna osoba” przekaże telefon dalej. Wróżba z butami potrzebuje co najmniej dwóch imion, bo to wyścig. Na końcu wieczoru lista „Wróżby wieczoru” zbierze wszystkie wyniki w jednym miejscu.</p>
${dalejCTA}
${faqHTML(FAQ_GL)}
</section>`,
  inneH: 'Poradniki i słownik', kafle: ARTYKULY.map(w => kafel(w)).join(''),
  faq: FAQ_GL, ld: app('Wróżby andrzejkowe i sylwestrowe online', '')
}));

// ---------- lanie wosku ----------
const FAQ_WOSK = [
  ['Jak lać wosk online?', 'Dotknij wody w misce i przytrzymaj palec: wosk leje się przez oczko klucza tam, gdzie trzymasz. Gdy zastygnie, wyjmij go i zapal świecę. Obracaj wosk palcem w bok, a na ścianie zobaczysz trzy różne cienie. Wybierz ten, w którym coś widzisz.'],
  ['Dlaczego wosk leje się przez klucz?', 'Dawniej wierzono, że klucz otwiera drogę do przyszłości, a przy okazji wąskie oczko klucza sprawia, że wosk leci cienką strugą i tworzy ciekawsze, bardziej rozgałęzione kształty.'],
  ['Czy liczy się kształt wosku, czy jego cień?', 'Według tradycji cień. Wosk obraca się przy świecy albo lampie, a z cienia na ścianie odczytuje się przyszłość. Ten sam kawałek z różnych stron może przypominać zupełnie różne rzeczy, i to jest część zabawy.'],
  ['Co jeśli widzę coś, czego nie ma na liście?', 'Wybierz „Widzę coś innego” i przejrzyj 40 kształtów. Jeśli nic nie pasuje, najważniejsze jest pierwsze skojarzenie: tradycja mówi, że wróżba należy do tego, kto ją widzi.'],
  ['Ile razy można lać wosk?', 'Zwyczajowo raz na wieczór, bo pierwsza wróżba jest ta prawdziwa. Każda kolejna osoba przy stole leje swój własny wosk.']
];
strony.push(strona({
  u: 'lanie-wosku.html', id: 'wosk', krotko: 'Lanie wosku',
  title: 'Lanie wosku online: wylej wosk i odczytaj cień na ścianie',
  desc: 'Lanie wosku przez klucz, jak w andrzejki: wosk stygnie w wodzie, a potem obracasz go przy świecy i czytasz cień. 40 kształtów ze znaczeniem dla miłości, pracy i nowego roku.',
  ogt: 'Lanie wosku online: co pokaże twój cień?',
  h1: 'Lanie wosku', lead: 'Lej wosk przez oczko klucza, a gdy zastygnie, obróć go przy świecy. Co zobaczysz w cieniu na ścianie?',
  modul: 'wosk',
  app: `${gracze}<section class="w-scena"><canvas id="cw" width="720" height="720" tabindex="0" aria-label="Miska z wodą. Przytrzymaj, żeby lać wosk. Później strzałki obracają wosk."></canvas><div class="w-podp" id="podp" aria-live="polite"></div></section>
<div class="panel" id="panel" aria-live="polite"><noscript>Lanie wosku działa po włączeniu JavaScriptu. Znaczenia kształtów znajdziesz w <a href="znaczenie-ksztaltow-z-wosku.html">słowniku</a>.</noscript></div><div id="wynik" aria-live="polite"></div>`,
  tresc: `<section class="tresc">
<h2>Jak wróżyć z wosku w domu</h2>
<ol>
<li><b>Przygotuj wosk.</b> Najlepiej świece bez zapachu albo gotowy wosk do wróżb. Pokrusz go do starej łyżki, metalowego kubka albo małego garnuszka.</li>
<li><b>Roztop go powoli</b> nad małym płomieniem albo w kąpieli wodnej. Wosk ma być płynny, ale nie dymiący.</li>
<li><b>Nalej zimnej wody</b> do miski. Im zimniejsza, tym szybciej wosk zastygnie i tym więcej będzie miał wypustek.</li>
<li><b>Lej przez oczko klucza</b> trzymanego nad wodą, cienką strugą i jednym ruchem.</li>
<li><b>Wyjmij zastygły wosk</b>, zgaś światło i obracaj go przy świecy, aż cień na ścianie coś ci przypomni.</li>
</ol>
<p class="uwaga"><b>Bezpiecznie:</b> gorący wosk parzy jak wrzątek. Nie zostawiaj go na ogniu bez opieki, nie wlewaj wody do gorącego wosku i nie pozwalaj dzieciom lać samym. Jeśli wosk się zapali, przykryj naczynie pokrywką, nigdy nie gaś go wodą.</p>
<h2>Skąd się wziął ten zwyczaj</h2>
<p>Ludzie od wieków próbowali czytać przyszłość z przypadkowych kształtów: z dymu, z fusów, z chmur. Lanie roztopionego wosku lub metalu do wody było popularne w całej Europie. W Polsce zadomowiło się w andrzejki, w Niemczech, Austrii i Szwajcarii stało się zabawą sylwestrową. Tam dawniej lano ołów, ale zestawy z ołowiem są w Unii Europejskiej zakazane, więc i tam wrócono do wosku.</p>
<p>Wszystkie znaczenia kształtów, także tych, które możesz zobaczyć we własnym wosku, znajdziesz w <a href="znaczenie-ksztaltow-z-wosku.html">słowniku kształtów z wosku</a>.</p>
${dalejCTA}
${faqHTML(FAQ_WOSK)}
</section>`,
  faq: FAQ_WOSK, ld: app('Lanie wosku online', 'lanie-wosku.html')
}));

// ---------- słownik kształtów ----------
const posort = WR.KSZTALTY.slice().sort((a, b) => a.n.localeCompare(b.n, 'pl'));
const FAQ_SL = [
  ['Co oznacza serce z wosku?', WR.KSZTALTY[0].k + ' ' + WR.KSZTALTY[0].m],
  ['Co oznacza obrączka lub pierścień z wosku?', WR.KSZTALTY[1].k + ' ' + WR.KSZTALTY[1].m],
  ['Co oznacza łódź lub statek z wosku?', WR.KSZTALTY[2].k + ' ' + WR.KSZTALTY[2].p],
  ['Co jeśli wosk nie przypomina niczego?', 'Obracaj go dalej: wróżbę czyta się z cienia, a nie z samego wosku. Jeśli i cień nic nie przypomina, przyjmij pierwsze skojarzenie, nawet zabawne. Wróżba należy do tego, kto ją widzi.']
];
strony.push(strona({
  u: 'znaczenie-ksztaltow-z-wosku.html', id: 'slownik', krotko: 'Znaczenie kształtów z wosku',
  title: 'Lanie wosku: znaczenie kształtów od A do Z (40 figur)',
  desc: 'Co oznacza serce, obrączka, łódź, ptak, klucz albo pająk z wosku? Słownik 40 kształtów z andrzejkowego lania wosku: miłość, praca, pieniądze i rada na nowy rok.',
  h1: 'Znaczenie kształtów z wosku', lead: 'Czterdzieści kształtów, które najczęściej widać w cieniu wosku. Każdy z wróżbą na miłość, pracę i pieniądze oraz radą na nowy rok.',
  app: `<div class="cta-w" style="max-width:820px;margin:10px auto 0"><p>Nie masz świec pod ręką? Wylej wosk na ekranie i obejrzyj jego cień.</p><a class="btn" href="lanie-wosku.html">Lanie wosku online</a></div>`,
  tresc: `<section class="tresc"><h2>Kształty od A do Z</h2><p class="spis">${posort.map(k => `<a href="#${k.id}">${esc(k.n)}</a>`).join('')}</p>
<div class="slownik">${posort.map(k => `<article class="haslo" id="${k.id}"><svg viewBox="0 0 100 100" aria-hidden="true">${WR.svg(k.f)}</svg><div><h3>${esc(k.n)}</h3><p class="k">${esc(k.k)}</p><p><b>Miłość:</b> ${esc(k.m)}</p><p><b>Praca i pieniądze:</b> ${esc(k.p)}</p><p><b>Rada:</b> ${esc(k.r)}</p></div></article>`).join('')}</div>
<h2>Jak czytać wosk</h2>
<p>Najpierw patrz na całość, a dopiero potem na szczegóły. Duży, zwarty kształt to sprawa, która będzie najważniejsza w nadchodzącym roku. Drobne kapki dookoła to mniejsze wydarzenia. Gładki wosk zapowiada spokojniejszy rok, postrzępiony i rozgałęziony rok pełen zmian. Dziury i pęcherzyki to przerwy i niedopowiedzenia, które warto wyjaśnić.</p>
<p>Gdy w jednym wosku widzisz kilka kształtów, czytaj je razem. Serce obok łodzi to miłość w podróży albo ktoś z daleka. Klucz obok domu to przeprowadzka. Sakiewka przy drabinie to podwyżka po awansie.</p>
${faqHTML(FAQ_SL)}</section>`,
  faq: FAQ_SL, ld: { '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Znaczenie kształtów z wosku', inLanguage: 'pl', hasDefinedTerm: posort.map(k => ({ '@type': 'DefinedTerm', name: k.n, description: k.k, url: SITE + 'znaczenie-ksztaltow-z-wosku.html#' + k.id })) }
}));

// ---------- buty ----------
const FAQ_BUTY = [
  ['Na czym polega wróżba z butami?', 'Każda osoba zdejmuje lewy but i ustawia go w rzędzie od ściany w stronę drzwi. Potem ostatni but przestawia się na początek rzędu, i tak w kółko. Czyj but pierwszy przekroczy próg, ta osoba pierwsza wyjdzie za mąż albo się ożeni.'],
  ['Ile osób potrzeba?', 'Co najmniej dwie, ale najzabawniej jest w pięć i więcej. Na ekranie zmieści się do dziesięciu osób.'],
  ['O co jeszcze można wróżyć z butów?', 'Oprócz ślubu możecie zapytać, kto pierwszy spotka wielką miłość, wyjedzie w podróż albo spełni noworoczne postanowienie.']
];
strony.push(strona({
  u: 'wrozba-z-butami.html', id: 'buty', krotko: 'Wróżba z butami',
  title: 'Wróżba z butami na andrzejki: czyj but pierwszy przekroczy próg?',
  desc: 'Andrzejkowa wróżba z butami online: wpisz imiona, a buty same przestawiają się w stronę drzwi. Kto pierwszy przekroczy próg, ten pierwszy stanie na ślubnym kobiercu.',
  h1: 'Wróżba z butami', lead: 'Każdy stawia jeden but, ostatni przechodzi na przód. Czyj pierwszy przekroczy próg?',
  modul: 'buty',
  app: `${gracze}<div class="cele" id="cele" role="radiogroup" aria-label="O co wróżymy"></div><div class="korytarz" id="korytarz"></div><div class="panel" id="panel" aria-live="polite"></div><div id="wynik" aria-live="polite"></div>`,
  tresc: `<section class="tresc"><h2>Jak bawić się w buty w domu</h2>
<p>Każdy zdejmuje lewy but. Ustawiacie je jeden za drugim, od najdalszej ściany pokoju w stronę drzwi, w losowej kolejności. Potem przestawiacie zawsze ostatni but na sam przód, tuż przed pierwszy. Rząd powoli „idzie” do drzwi. Osoba, której but pierwszy przekroczy próg, według wróżby pierwsza stanie na ślubnym kobiercu.</p>
<p>Dawniej bawiły się tak tylko panny, a chłopcy próbowali swoich sił w katarzynki. Dziś bierze udział całe towarzystwo, a pytanie można zmienić na dowolne.</p>
${faqHTML(FAQ_BUTY)}</section>`,
  faq: FAQ_BUTY, ld: app('Wróżba z butami online', 'wrozba-z-butami.html')
}));

// ---------- kubki ----------
const FAQ_KUBKI = [
  ['Jakie przedmioty kładzie się pod kubki?', 'Najczęściej obrączkę lub pierścionek (ślub), monetę (pieniądze), listek (jeszcze rok wolności), klucz (własny dom) i serce (miłość). Często dokłada się też bilet na podróż albo pusty kubek, który znaczy, że wszystko jest w twoich rękach.'],
  ['Czy można wybrać kubek drugi raz?', 'Tradycja mówi, że liczy się pierwszy wybór. Następna osoba dostaje nowe tasowanie.']
];
strony.push(strona({
  u: 'wrozba-z-kubkow.html', id: 'kubki', krotko: 'Wróżba z kubków',
  title: 'Wróżba z kubków na andrzejki: obrączka, moneta czy listek?',
  desc: 'Andrzejkowa wróżba z kubków online: zobacz, co leży pod kubkami, potasuj je i wybierz jeden. Obrączka, moneta, klucz, listek, serce i inne znaczenia.',
  h1: 'Wróżba z kubków', lead: 'Pod kubkami leżą obrączka, moneta, klucz i inne drobiazgi. Kubki się tasują, a ty wybierasz jeden.',
  modul: 'kubki',
  app: `${gracze}<div class="stol" id="stol"></div><div class="panel" id="panel" aria-live="polite"></div><div id="wynik" aria-live="polite"></div>`,
  tresc: `<section class="tresc"><h2>Co znaczą przedmioty pod kubkami</h2><ul>${WR.KUBKI.map(k => `<li><b>${esc(k.n)}</b>: ${esc(k.t)}</li>`).join('')}</ul>
<h2>Jak przygotować wróżbę w domu</h2><p>Postaw na stole kilka jednakowych kubków lub filiżanek dnem do góry. Ktoś, kto nie wróży, chowa pod nimi przedmioty i przestawia kubki, gdy osoba wróżąca ma zasłonięte oczy. Potem wróżący odkrywa jeden kubek. Po każdej osobie kubki tasuje się na nowo.</p>
${faqHTML(FAQ_KUBKI)}</section>`,
  faq: FAQ_KUBKI, ld: app('Wróżba z kubków online', 'wrozba-z-kubkow.html')
}));

// ---------- winogrona ----------
const FAQ_WIN = [
  ['Skąd się wziął zwyczaj 12 winogron?', 'Z Hiszpanii. O północy w sylwestra zegar na placu Puerta del Sol w Madrycie wybija dwanaście uderzeń, a ludzie w całym kraju zjadają przy każdym jedno winogrono. Kto zdąży ze wszystkimi, ma mieć szczęście przez cały rok.'],
  ['Ile czasu jest na jedno winogrono?', 'W Hiszpanii około trzech sekund. Na ekranie dzwon bije co nieco ponad dwie sekundy, żeby było trochę trudniej, ale bez przesady.'],
  ['Jak uruchomić winogrona dokładnie o północy?', 'Otwórz tę stronę w sylwestra po 23:00. Pojawi się przycisk „Uruchom samo o północy”. Zostaw telefon z włączonym ekranem, a dzwon zacznie bić punktualnie o 0:00.'],
  ['Czy trzeba mieć prawdziwe winogrona?', 'Najlepiej tak, małe i bez pestek. Ale gra działa też bez nich: dotknięcie ekranu przy każdym uderzeniu liczy się jako zjedzone winogrono.']
];
strony.push(strona({
  u: '12-winogron.html', id: 'winogrona', krotko: '12 winogron',
  title: '12 winogron o północy: hiszpańska wróżba sylwestrowa online',
  desc: 'Dwanaście uderzeń dzwonu, dwanaście winogron, dwanaście miesięcy. Zjedz każde na czas i zobacz wróżbę na każdy miesiąc nowego roku. Można uruchomić samo o północy.',
  h1: '12 winogron o północy', lead: 'Z każdym uderzeniem dzwonu jedno winogrono, a każde winogrono to jeden miesiąc. Zdążysz ze wszystkimi?',
  modul: 'winogrona',
  app: `${gracze}<div class="zegar-w"><div class="tarcza" id="tarcza"></div><button type="button" class="srodek" id="srodek">Start</button></div><button type="button" class="dz" id="dzwiek" aria-pressed="true">Dźwięk</button><div class="panel" id="panel" aria-live="polite"></div><div id="wynik" aria-live="polite"></div>`,
  tresc: `<section class="tresc"><h2>Hiszpańskie „uvas de la suerte”</h2>
<p>Winogrona szczęścia jada się w Hiszpanii od ponad stu lat. Według popularnej historii zwyczaj rozpowszechnił się na początku XX wieku, gdy winogrona obrodziły i trzeba było je sprzedać. Dziś w sylwestra sklepy sprzedają gotowe porcje po dwanaście sztuk, a telewizja transmituje bicie zegara z Madrytu.</p>
<p>Każde winogrono to jeden miesiąc. Kto zje je wszystkie przed ostatnim uderzeniem, może liczyć na rok pełen szczęścia. Na ekranie każde winogrono zjedzone na czas daje słodki miesiąc, a każde spóźnione podpowiada, gdzie uważać.</p>
${dalejCTA}
${faqHTML(FAQ_WIN)}</section>`,
  faq: FAQ_WIN, ld: app('12 winogron o północy', '12-winogron.html')
}));

// ---------- spalone życzenie ----------
const FAQ_ZYCZ = [
  ['Skąd wziął się zwyczaj palenia życzeń?', 'Najbardziej znany jest z Rosji: w sylwestra, gdy biją kurantowe zegary, zapisuje się życzenie na karteczce, pali ją, wrzuca popiół do kieliszka szampana i wypija przed ostatnim uderzeniem. Podobne zwyczaje palenia kartek z tym, co chce się zostawić za sobą, znane są w wielu krajach.'],
  ['Czy moje życzenie gdzieś trafia?', 'Nie. Tekst istnieje tylko na twoim ekranie, póki się nie spali. Nie jest zapisywany w przeglądarce ani wysyłany na żaden serwer.'],
  ['Jak napisać dobre życzenie?', 'Krótko, w czasie teraźniejszym i tak, jakby już się działo: „Mam pracę, w której się rozwijam” zamiast „Chciałbym nie nienawidzić pracy”. Jedno życzenie, nie lista.']
];
strony.push(strona({
  u: 'spalone-zyczenie.html', id: 'zyczenie', krotko: 'Spalone życzenie',
  title: 'Spalone życzenie na Nowy Rok: napisz i spal je online',
  desc: 'Noworoczny zwyczaj: zapisz życzenie na kartce i spal je. Na ekranie kartka naprawdę płonie, a tekst nie wychodzi poza twój telefon. Do tego pierwszy krok, żeby życzenie się spełniło.',
  h1: 'Spalone życzenie', lead: 'Zapisz jedno życzenie na nowy rok i spal kartkę. Popiół rozwieje się, a ty dostaniesz pierwszy krok na styczeń.',
  modul: 'zyczenie',
  app: `<section class="zycz"><form id="form" autocomplete="off"><textarea id="zycz" maxlength="200" placeholder="Na przykład: W tym roku mam więcej czasu dla siebie" aria-label="Twoje życzenie"></textarea><p class="prywatnie">Życzenie nie jest nigdzie zapisywane ani wysyłane. Spłonie tylko na twoim ekranie.</p><button type="submit" class="btn duzy" id="spal">Spal życzenie</button></form>
<div class="kartka-scena"><canvas id="kartka" width="560" height="360" aria-hidden="true"></canvas></div></section><div class="panel" id="panel" aria-live="polite"></div><div id="wynik" aria-live="polite"></div>`,
  tresc: `<section class="tresc"><h2>Jak spalić życzenie naprawdę</h2>
<p>Napisz życzenie na małej karteczce, najlepiej cienkiej. Podpal ją nad talerzykiem lub zlewem, trzymając szczypcami, i pozwól jej spłonąć do końca. W rosyjskiej wersji popiół trafia do szampana i trzeba go wypić, zanim zegar skończy bić. Jeśli nie masz ochoty na popiół w kieliszku, wystarczy rozsypać go za oknem.</p>
<p class="uwaga"><b>Bezpiecznie:</b> pal kartkę z dala od firanek, choinki i zimnych ogni. Miej pod ręką szklankę wody.</p>
${faqHTML(FAQ_ZYCZ)}</section>`,
  faq: FAQ_ZYCZ, ld: app('Spalone życzenie online', 'spalone-zyczenie.html')
}));

// ---------- noworoczny los ----------
const FAQ_LOS = [
  ['Czym są omikuji?', 'To papierowe wróżby losowane w japońskich świątyniach, najczęściej podczas pierwszej wizyty w nowym roku. Potrząsa się pudełkiem z ponumerowanymi patyczkami, a numer, który wypadnie, wskazuje kartkę z wróżbą na miłość, pracę, podróże, zdrowie i inne sprawy.'],
  ['Co zrobić ze złą wróżbą?', 'W Japonii słabszą wróżbę zawiązuje się na gałęzi lub specjalnym sznurze przy świątyni, żeby pech został tam, a nie poszedł z tobą do domu. Na tej stronie też możesz zawiązać kartkę na gałązce.'],
  ['Czy to tłumaczenie japońskich wróżb?', 'Nie. To autorska wróżba zainspirowana zwyczajem omikuji, z własnymi tekstami po polsku.']
];
strony.push(strona({
  u: 'noworoczny-los.html', id: 'los', krotko: 'Noworoczny los',
  title: 'Noworoczny los: wylosuj wróżbę na cały rok (jak omikuji)',
  desc: 'Potrząśnij pudełkiem jak w japońskiej świątyni i wylosuj kartkę z wróżbą na nowy rok: życzenie, miłość, praca, pieniądze, podróż, zdrowie. Słabszy los zawiążesz na gałązce.',
  h1: 'Noworoczny los', lead: 'Potrząśnij pudełkiem, a wypadnie patyczek z numerem. Kartka powie, czego spodziewać się w nowym roku.',
  modul: 'los',
  app: `${gracze}<div class="pudlo" id="pudlo"><div class="patyk" id="patyk"></div><div class="wieko"></div><div class="bok"></div></div><div class="panel" id="panel" aria-live="polite"></div><div id="wynik" aria-live="polite"></div>`,
  tresc: `<section class="tresc"><h2>Japoński zwyczaj na początek roku</h2>
<p>W pierwszych dniach stycznia miliony Japończyków odwiedzają świątynie. Jednym z rytuałów tej wizyty jest wylosowanie omikuji, papierowej wróżby. Kartki mają stopnie od wielkiego szczęścia po przestrogę i omawiają po kolei różne sprawy: spełnienie życzenia, miłość, pracę, podróże, zdrowie, a nawet to, czy odnajdzie się zguba.</p>
<p>Dobrą wróżbę zabiera się ze sobą, słabszą zawiązuje przy świątyni. Nasz noworoczny los działa tak samo, a jego teksty są napisane od nowa, po polsku.</p>
${dalejCTA}
${faqHTML(FAQ_LOS)}</section>`,
  faq: FAQ_LOS, ld: app('Noworoczny los', 'noworoczny-los.html')
}));

// ---------- poradnik: andrzejki ----------
const ANDRZ = [
  ['Lanie wosku', 'Królowa andrzejkowych wróżb. Roztopiony wosk wlewa się przez oczko klucza do zimnej wody, a potem z cienia zastygłej bryłki na ścianie odczytuje się przyszłość.', 'lanie-wosku.html'],
  ['Buty do drzwi', 'Każdy ustawia lewy but w rzędzie od ściany. Ostatni przestawia się na początek. Czyj but pierwszy przekroczy próg, ten pierwszy stanie na ślubnym kobiercu.', 'wrozba-z-butami.html'],
  ['Kubki z niespodzianką', 'Pod odwróconymi kubkami chowa się obrączkę, monetę, listek, klucz i inne drobiazgi. Każdy odkrywa jeden kubek.', 'wrozba-z-kubkow.html'],
  ['Karteczki pod poduszką', 'Na karteczkach pisze się męskie albo żeńskie imiona i wkłada pod poduszkę. Rano wyciąga się jedną: tak ma mieć na imię przyszła miłość.'],
  ['Skórka z jabłka', 'Obiera się jabłko tak, żeby skórka była jednym długim paskiem, i rzuca ją przez lewe ramię. Litera, którą przypomina skórka, to inicjał przyszłego ukochanego.'],
  ['Przekłuwanie serca', 'Na papierowym sercu z jednej strony wypisuje się imiona, a z drugiej strony, nie patrząc, przekłuwa się je szpilką. Imię w miejscu dziury to imię wybranka.'],
  ['Szczekanie psa', 'Panna wychodziła wieczorem na podwórze i nasłuchiwała. Z której strony zaszczekał pies, z tej miał przyjść kawaler.'],
  ['Liczenie sztachet', 'Liczy się sztachety w płocie, mówiąc na zmianę „kawaler, wdowiec”. Ostatnia sztacheta mówi, kogo przyniesie los.']
];
const FAQ_AND = [
  ['Kiedy wróży się w andrzejki?', 'Wieczorem 29 listopada, w wigilię świętego Andrzeja. Dzień świętego Andrzeja przypada 30 listopada.'],
  ['Czym różnią się andrzejki od katarzynek?', 'Andrzejki były dawniej wieczorem wróżb dla dziewcząt, a katarzynki, 24 listopada, dla chłopców. Dziś katarzynki są prawie zapomniane, a andrzejki obchodzą wszyscy.'],
  ['Jaka wróżba jest najlepsza dla dużej grupy?', 'Buty i kubki, bo każdy bierze udział i wynik widać od razu. Lanie wosku jest najbardziej klimatyczne, ale każda osoba potrzebuje chwili przy świecy.']
];
strony.push(strona({
  u: 'wrozby-andrzejkowe.html', id: 'andrzejki', krotko: 'Wróżby andrzejkowe',
  title: 'Wróżby andrzejkowe: 8 tradycyjnych wróżb na 29 listopada',
  desc: 'Lanie wosku, buty, kubki, karteczki pod poduszką, skórka z jabłka i inne wróżby andrzejkowe. Jak je przygotować w domu, co oznaczają i które zrobisz online.',
  h1: 'Wróżby andrzejkowe', lead: 'Osiem tradycyjnych wróżb na wieczór 29 listopada: jak je przygotować, co oznaczają i które możesz zrobić od razu na ekranie.',
  tresc: `<section class="tresc">${ANDRZ.map(([n, t, u], i) => `<h2>${i + 1}. ${esc(n)}</h2><p>${esc(t)}</p>${u ? `<p><a class="btn" href="${u}">${esc(n)} online</a></p>` : ''}`).join('')}
<h2>Jak zorganizować andrzejki w domu</h2>
<p>Wystarczy kilka świec, miska zimnej wody, stary klucz, kilka kubków i drobiazgi do schowania. Zgaście górne światło, a lanie wosku zostawcie na koniec, gdy zrobi się nastrojowo. Jeśli wosku nie ma, wszystkie najważniejsze wróżby zrobicie na jednym telefonie: dopiszcie imiona na <a href="./">stronie głównej</a> i przekazujcie telefon dalej.</p>
${dalejCTA}
${faqHTML(FAQ_AND)}</section>`,
  faq: FAQ_AND, ld: { '@context': 'https://schema.org', '@type': 'Article', headline: 'Wróżby andrzejkowe', inLanguage: 'pl', url: SITE + 'wrozby-andrzejkowe.html' }
}));

// ---------- poradnik: sylwester ----------
const SYLW = [
  ['12 winogron (Hiszpania)', 'Przy każdym z dwunastu uderzeń zegara o północy zjada się jedno winogrono. Każde to jeden miesiąc szczęścia.', '12-winogron.html'],
  ['Spalone życzenie (Rosja)', 'Życzenie zapisane na kartce pali się, gdy biją zegary, a popiół wrzuca do szampana.', 'spalone-zyczenie.html'],
  ['Lanie wosku lub cyny (Niemcy, Austria, Finlandia)', 'W tych krajach lanie metalu lub wosku do wody to zabawa typowo sylwestrowa, a kształty czyta się tak jak w andrzejki.', 'lanie-wosku.html'],
  ['Omikuji (Japonia)', 'W pierwszych dniach roku losuje się w świątyni kartkę z wróżbą. Słabszą zawiązuje się na miejscu.', 'noworoczny-los.html'],
  ['Walizka wokół bloku (Kolumbia i inne kraje Ameryki Łacińskiej)', 'Kto chce dużo podróżować w nowym roku, o północy obchodzi dom albo kwartał z pustą walizką.'],
  ['Skok z krzesła (Dania)', 'O północy wszyscy razem skaczą z krzeseł, żeby „wskoczyć” w nowy rok.'],
  ['Soczewica na szczęście (Włochy)', 'Po północy je się soczewicę, której drobne ziarenka przypominają monety. Im więcej zjesz, tym więcej pieniędzy.'],
  ['Siedem fal (Brazylia)', 'Na plaży o północy przeskakuje się siedem fal i przy każdej wypowiada życzenie.']
];
const FAQ_SYL = [
  ['Jakie wróżby robi się w sylwestra w Polsce?', 'Najczęściej lanie wosku, losowanie karteczek z wróżbami i noworoczne postanowienia. Coraz popularniejsze są też zwyczaje z innych krajów, jak dwanaście winogron o północy.'],
  ['Co przynosi szczęście w Nowy Rok według polskich przesądów?', 'Według dawnych wierzeń w Nowy Rok nie należy pożyczać pieniędzy ani wynosić śmieci, bo razem z nimi wychodzi szczęście. Pierwszy gość w nowym roku ma podobno przynieść taki rok, jaki sam jest.']
];
strony.push(strona({
  u: 'wrozby-sylwestrowe.html', id: 'sylwester', krotko: 'Wróżby sylwestrowe',
  title: 'Wróżby sylwestrowe i noworoczne zwyczaje z całego świata',
  desc: 'Dwanaście winogron, spalone życzenie, lanie wosku, omikuji, walizka wokół bloku i inne noworoczne wróżby z Polski i świata. Cztery z nich zrobisz od razu online.',
  h1: 'Wróżby sylwestrowe', lead: 'Osiem noworocznych zwyczajów z całego świata. Cztery z nich możesz zrobić od razu na ekranie, nawet w kilka osób przy jednym telefonie.',
  tresc: `<section class="tresc">${SYLW.map(([n, t, u], i) => `<h2>${i + 1}. ${esc(n)}</h2><p>${esc(t)}</p>${u ? `<p><a class="btn" href="${u}">Wypróbuj online</a></p>` : ''}`).join('')}
<h2>Plan na sylwestrową noc</h2>
<p>Przed północą: lanie wosku i noworoczny los, póki wszyscy siedzą przy stole. Kwadrans przed północą: spalone życzenie, każdy po kolei. O północy: dwanaście winogron, które na tej stronie mogą wystartować same, punktualnie o 0:00. Po północy: lista „Wróżby wieczoru” na <a href="./">stronie głównej</a>, do wysłania tym, których z wami nie było.</p>
${dalejCTA}
${faqHTML(FAQ_SYL)}</section>`,
  faq: FAQ_SYL, ld: { '@context': 'https://schema.org', '@type': 'Article', headline: 'Wróżby sylwestrowe', inLanguage: 'pl', url: SITE + 'wrozby-sylwestrowe.html' }
}));

const sm = strony.map(u => `<url><loc>${SITE}${u === 'index.html' ? '' : u}</loc></url>`).join('\n');
fs.writeFileSync(dir + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log(strony.length + ' stron + sitemap.xml gotowe');
