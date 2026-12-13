// Horoskop dzienny: liczy niebo na każdy dzień (czas polski) i składa teksty dla 12 znaków.
// Wynik: dane/RRRR-MM.json (po jednym pliku na miesiąc) + slownik.json. Strony renderuje PHP (wspolne.php).
// Uruchom: node zbuduj.mjs   (ok. 1 minuty; zakres dat w stałych OD i DO)
import fs from 'node:fs';
import { tabela, zera, ASPEKTY, zacmienia, offset, hhmm, localDay } from './src/niebo-dni.mjs';
import * as TX from './src/teksty.mjs';
import * as DM from '../src/domy.mjs';
import { ZNAKI } from '../src/znaki.mjs';

const OD = [2026, 12, 1], DO = [2030, 12, 31];
const dir = new URL('.', import.meta.url).pathname;
const H = 3600e3;
const MG = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const DT = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
const PN = { Sun: 'Słońce', Moon: 'Księżyc', Mercury: 'Merkury', Venus: 'Wenus', Mars: 'Mars', Jupiter: 'Jowisz', Saturn: 'Saturn', Uranus: 'Uran', Neptune: 'Neptun', Pluto: 'Pluton' };
const PI = { Sun: 'Słońcem', Moon: 'Księżycem', Mercury: 'Merkurym', Venus: 'Wenus', Mars: 'Marsem', Jupiter: 'Jowiszem', Saturn: 'Saturnem', Uranus: 'Uranem', Neptune: 'Neptunem', Pluto: 'Plutonem' };
const ASPV = { k: 'łączy się z', s: 'tworzy sekstyl z', q: 'tworzy kwadraturę z', t: 'tworzy trygon z', o: 'tworzy opozycję z' };
const INST = ['Baranem', 'Bykiem', 'Bliźniętami', 'Rakiem', 'Lwem', 'Panną', 'Wagą', 'Skorpionem', 'Strzelcem', 'Koziorożcem', 'Wodnikiem', 'Rybami'];
const ID = ZNAKI.map(z => z.id);
const FAZY = ['nów', 'przybywający sierp', 'pierwsza kwadra', 'przybywający garb', 'pełnia', 'ubywający garb', 'ostatnia kwadra', 'ubywający sierp'];
const SLOW = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const dom = (z, s) => ((z - s + 12) % 12) + 1;
const aspZ = (z, s) => ({ 0: 'k', 2: 's', 10: 's', 4: 't', 8: 't', 3: 'q', 9: 'q', 6: 'o' })[(z - s + 12) % 12] || '';
const harm = (b, k) => k === 's' || k === 't' || (k === 'k' && ['Sun', 'Mercury', 'Venus', 'Jupiter'].includes(b));
const TENSE_CONJ = new Set(['Sun-Saturn', 'Sun-Pluto', 'Sun-Neptune', 'Mercury-Mars', 'Mercury-Saturn', 'Mercury-Neptune', 'Mercury-Pluto', 'Venus-Saturn', 'Venus-Pluto', 'Mars-Saturn', 'Mars-Uranus', 'Mars-Neptune', 'Mars-Pluto']);
const fdm = ld => `${ld.d} ${MG[ld.m - 1]}`;
const iso = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
// prosty, powtarzalny generator liczb (te same liczby przy każdym budowaniu)
const hash = (...a) => { let h = 2166136261; for (const x of a) { h ^= x; h = Math.imul(h, 16777619); h ^= h >>> 13; } return (h >>> 0); };

// ---------- dni ----------
const dni = [];
for (let t = Date.UTC(OD[0], OD[1] - 1, OD[2]); t <= Date.UTC(DO[0], DO[1] - 1, DO[2]); t += 864e5) {
  const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, dd = d.getUTCDate();
  const s0 = t - offset(t - H) * H; // północ czasu polskiego
  dni.push({ y, m, d: dd, iso: iso(y, m, dd), wd: d.getUTCDay(), s0, N: Math.round(t / 864e5) });
}
for (let i = 0; i < dni.length; i++) dni[i].e0 = i + 1 < dni.length ? dni[i + 1].s0 : dni[i].s0 + 864e5;

console.log('Liczę pozycje planet…');
const tEnd = Date.UTC(DO[0] + 1, 4, 1); // zapas na daty „do kiedy”
const { pos, speed } = tabela(dni[0].s0 - 40 * 864e5, tEnd);
const zn = (b, ms) => Math.floor(pos(b, ms) / 30);

// znak każdej planety w kolejnych dniach (do dat „do kiedy”), aż do zapasu
const dniZapas = []; for (let t = dni[0].s0; t < tEnd - 3 * 864e5; t += 864e5) dniZapas.push(t + 12 * H);
const doKiedy = {}; // b -> tablica: dla dnia indeks pierwszego dnia z innym znakiem
for (const b of SLOW) {
  const zs = dniZapas.map(ms => zn(b, ms)); const nxt = new Array(zs.length).fill(null);
  for (let i = zs.length - 2; i >= 0; i--) nxt[i] = zs[i + 1] !== zs[i] ? i + 1 : nxt[i + 1];
  doKiedy[b] = nxt;
}
const rxDo = (() => { // koniec ruchu wstecznego Merkurego
  const r = dniZapas.map(ms => speed('Mercury', ms) < 0); const nxt = new Array(r.length).fill(null);
  for (let i = r.length - 2; i >= 0; i--) nxt[i] = !r[i + 1] ? i + 1 : nxt[i + 1];
  return { r, nxt };
})();
const dzienZapasu = i => localDay(dniZapas[i]);

const ZACM = zacmienia(dni[0].s0, dni.at(-1).e0);

console.log('Liczę zjawiska dnia…');
for (const [i, x] of dni.entries()) {
  const { s0, e0 } = x, noon = s0 + 12 * H;
  x.Z = Object.fromEntries(['Sun', 'Moon', ...SLOW].map(b => [b, zn(b, noon)]));
  x.rx = Object.fromEntries(SLOW.map(b => [b, speed(b, noon) < 0]));
  // Księżyc: zmiana znaku
  x.mz0 = zn('Moon', s0 + 60e3); x.mz1 = zn('Moon', e0 - 60e3);
  x.ming = null;
  if (x.mz0 !== x.mz1) { const b = (x.mz0 + 1) * 30; const t = zera(ms => ((pos('Moon', ms) - b + 540) % 360) - 180, s0, e0, H)[0]; if (t) x.ming = { ms: t, z: x.mz1 }; }
  // fazy
  const el = ms => pos('Moon', ms) - pos('Sun', ms);
  x.kwadry = [];
  for (const [q, f] of [[0, 0], [90, 2], [180, 4], [-90, 6]]) for (const t of zera(ms => ((el(ms) - q + 540) % 360) - 180, s0, e0, H)) x.kwadry.push({ f, ms: t, z: zn('Moon', t) });
  const e = ((el(noon) % 360) + 360) % 360;
  x.faza = x.kwadry.length ? x.kwadry[0].f : e < 90 ? 1 : e < 180 ? 3 : e < 270 ? 5 : 7;
  x.oswietl = Math.round((1 - Math.cos(e * Math.PI / 180)) / 2 * 100);
  // aspekty Księżyca
  x.ma = [];
  for (const b of ['Sun', ...SLOW]) for (const [a, k] of ASPEKTY) for (const t of zera(ms => ((pos('Moon', ms) - pos(b, ms) - a + 540) % 360) - 180, s0, e0, H)) x.ma.push({ b, k, ms: t, h: harm(b, k) });
  x.ma.sort((p, q) => p.ms - q.ms);
  // aspekty planet
  x.pa = [];
  for (const key of Object.keys(TX.PARY)) {
    const [p1, p2] = key.split('-');
    for (const [a, k] of ASPEKTY) {
      if ((key === 'Sun-Mercury' || key === 'Sun-Venus') && k !== 'k') continue; // nie występują
      if (key === 'Mercury-Venus' && !['k', 's'].includes(k)) continue;
      for (const t of zera(ms => ((pos(p1, ms) - pos(p2, ms) - a + 540) % 360) - 180, s0, e0, 2 * H)) {
        const h = k === 'k' ? !TENSE_CONJ.has(key) : (k === 's' || k === 't');
        x.pa.push({ key, p1, p2, k, ms: t, h, z1: zn(p1, t), z2: zn(p2, t) });
      }
    }
  }
  // wejścia w znaki i postoje
  x.wej = []; x.post = [];
  for (const b of ['Sun', ...SLOW]) {
    const a = zn(b, s0), c = zn(b, e0);
    if (a !== c) { let t = null; for (let ms = s0; ms < e0; ms += H) if (zn(b, ms + H) !== zn(b, ms)) { let lo = ms, hi = ms + H; for (let k = 0; k < 20; k++) { const md = (lo + hi) / 2; if (zn(b, md) === a) lo = md; else hi = md; } t = (lo + hi) / 2; break; }
      const di = Math.round((s0 - dni[0].s0) / 864e5); const nk = b === 'Sun' ? null : doKiedy[b][di + 1];
      x.wej.push({ b, z: c, ms: t, wstecz: speed(b, t || noon) < 0, do: nk ? fdm(dzienZapasu(nk)) : null }); }
    if (b !== 'Sun' && Math.sign(speed(b, s0)) !== Math.sign(speed(b, e0))) {
      const rx = speed(b, e0) < 0; let doS = null;
      if (rx) { const di = Math.round((s0 - dni[0].s0) / 864e5); for (let k = di + 1; k < dniZapas.length; k++) if (speed(b, dniZapas[k]) > 0) { doS = fdm(dzienZapasu(k)); break; } }
      x.post.push({ b, rx, z: zn(b, noon), do: doS });
    }
  }
  x.zacm = ZACM.filter(z => z.ms >= s0 && z.ms < e0).map(z => ({ ...z, zn: zn(z.typ === 'zs' ? 'Sun' : 'Moon', z.ms) }));
  // tło: do kiedy Wenus/Mars/Jowisz w obecnym znaku, Merkury wsteczny
  const di = Math.round((s0 - dni[0].s0) / 864e5);
  x.doV = doKiedy.Venus[di] != null ? fdm(dzienZapasu(doKiedy.Venus[di])) : null;
  x.doM = doKiedy.Mars[di] != null ? fdm(dzienZapasu(doKiedy.Mars[di])) : null;
  x.doJ = doKiedy.Jupiter[di] != null ? (() => { const l = dzienZapasu(doKiedy.Jupiter[di]); return `${l.d} ${MG[l.m - 1]} ${l.y}`; })() : null;
  x.mrx = rxDo.r[di] ? (rxDo.nxt[di] != null ? fdm(dzienZapasu(rxDo.nxt[di])) : '') : null;
  if (i % 200 === 0) process.stdout.write(`  ${x.iso}\n`);
}

// ---------- oceny ----------
const W = {
  milosc: { hM: { 1: 1.2, 2: .3, 3: .6, 4: .4, 5: 2.2, 6: -.4, 7: 1.8, 8: 1, 9: .5, 10: -.4, 11: .8, 12: -.8 }, ma: { Venus: [.9, -.7], Mars: [.4, -.6], Neptune: [.3, -.4] } },
  praca: { hM: { 1: 1, 2: .6, 3: .8, 4: -.3, 5: .2, 6: 1.4, 7: .5, 8: .2, 9: .4, 10: 2.2, 11: .6, 12: -1.2 }, ma: { Mercury: [.7, -.6], Saturn: [.5, -.7], Sun: [.5, -.4] } },
  kasa: { hM: { 1: .4, 2: 2, 3: .3, 4: .2, 5: -.4, 6: .6, 7: .4, 8: 1.1, 9: 0, 10: 1.2, 11: .9, 12: -1 }, ma: { Jupiter: [.8, -.5], Venus: [.5, -.5], Saturn: [.3, -.5], Uranus: [.3, -.5] } },
  zdrowie: { hM: { 1: .3, 6: .4, 8: -.3, 12: -1 }, ma: { Mars: [.6, -.7], Sun: [.5, -.5], Neptune: [.3, -.5] } },
};
const KAT = ['milosc', 'praca', 'kasa', 'zdrowie'];
function surowe(x, s) {
  const h = b => dom(x.Z[b], s), a = b => aspZ(x.Z[b], s), hM = h('Moon');
  const r = {};
  for (const k of KAT) { r[k] = W[k].hM[hM] || 0; for (const m of x.ma) { const w = W[k].ma[m.b]; if (w) r[k] += w[m.h ? 0 : 1]; } }
  r.milosc += ({ 1: .8, 5: 1, 7: 1, 11: .4, 2: .3, 12: -.3 }[h('Venus')] || 0) + ({ t: .4, s: .3, k: .5, q: -.3, o: -.2 }[a('Venus')] || 0) - (x.rx.Venus ? .6 : 0);
  r.praca += -(x.rx.Mercury ? .7 : 0) + ({ 10: .4, 6: .4, 3: .3 }[h('Mercury')] || 0) + ({ 10: .5, 6: .4, 1: .3 }[h('Mars')] || 0) + (h('Sun') === 10 ? .5 : 0);
  r.kasa += ({ 2: .6, 8: .4, 10: .4, 11: .3 }[h('Venus')] || 0) + ({ 2: .5, 8: .3, 10: .4, 11: .3 }[h('Jupiter')] || 0) - (x.rx.Mercury ? .3 : 0);
  r.zdrowie += ({ k: 1.4, t: 1.2, s: .8, q: -1, o: -1 }[aspZ(x.Z.Moon, s)] || 0) + ({ t: .5, s: .4, k: .3, q: -.5, o: -.5 }[a('Mars')] || 0) + ({ t: .3, s: .2, q: -.3, o: -.3 }[a('Sun')] || 0) + ({ 0: -.4, 4: -.3, 1: .2, 2: .2, 3: .2 }[x.faza] || 0);
  for (const p of x.pa) {
    const v = p.h ? .35 : -.35;
    if (p.p1 === 'Venus' || p.p2 === 'Venus') r.milosc += v;
    if (['Mercury', 'Mars', 'Saturn'].includes(p.p1) || ['Mercury', 'Saturn'].includes(p.p2)) r.praca += v * .8;
    if ((p.p1 === 'Venus' || p.p1 === 'Sun') && p.p2 === 'Jupiter') r.kasa += v;
  }
  return r;
}
const RAW = dni.map(x => ZNAKI.map((_, s) => surowe(x, s)));
const PROG = {};
const quant = arr => { const a = [...arr].sort((p, q) => p - q); const q = p => a[Math.floor(p * (a.length - 1))]; return [q(.1), q(.3), q(.65), q(.88)]; };
for (const k of KAT) PROG[k] = quant(RAW.flat().map(r => r[k]));
const lvl = (v, pr) => 1 + pr.filter(t => v > t).length;
// suma ogólna (standaryzowana)
const stat = {}; for (const k of KAT) { const v = RAW.flat().map(r => r[k]); const m = v.reduce((a, b) => a + b) / v.length; stat[k] = [m, Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length)]; }
const ogol = r => KAT.reduce((a, k) => a + (r[k] - stat[k][0]) / stat[k][1], 0);
PROG.o = quant(RAW.flat().map(ogol));

// ---------- teksty ----------
const zdanie = s => s.charAt(0).toUpperCase() + s.slice(1);
function niebo(x) { // zjawiska dnia wspólne dla wszystkich znaków; u = funkcja „u ciebie” dla znaku
  const ev = [];
  for (const z of x.zacm) ev.push({ ms: z.ms, t: `${z.typ === 'zs' ? 'Zaćmienie Słońca' : 'Zaćmienie Księżyca'} w znaku ${ZNAKI[z.zn].gen} o ${hhmm(z.ms)}.`, u: s => `Dla ciebie to ${dom(z.zn, s)}. dom: ${(z.typ === 'zs' ? DM.ZACM_S : DM.ZACM_K)[dom(z.zn, s)]}.` });
  for (const q of x.kwadry) {
    if (x.zacm.length && (q.f === 0 || q.f === 4)) continue;
    if (q.f === 0) ev.push({ ms: q.ms, t: `Nów w znaku ${ZNAKI[q.z].gen} o ${hhmm(q.ms)}.`, u: s => `U ciebie to ${dom(q.z, s)}. dom: ${DM.NOW[dom(q.z, s)]}.` });
    else if (q.f === 4) ev.push({ ms: q.ms, t: `Pełnia w znaku ${ZNAKI[q.z].gen} o ${hhmm(q.ms)}.`, u: s => `U ciebie to ${dom(q.z, s)}. dom: ${DM.PELNIA[dom(q.z, s)]}.` });
    else ev.push({ ms: q.ms, t: `${q.f === 2 ? 'Pierwsza' : 'Ostatnia'} kwadra Księżyca o ${hhmm(q.ms)}${q.f === 2 ? ': dobry moment, by pokonać pierwszą przeszkodę w nowych sprawach' : ': czas porządków i odpuszczania tego, co zbędne'}.`, u: null });
  }
  for (const w of x.wej) ev.push({ ms: w.ms, t: w.b === 'Sun' ? `Słońce wchodzi do znaku ${ZNAKI[w.z].gen} o ${hhmm(w.ms)}: zaczyna się czas ${ZNAKI[w.z].gen}.` : `${PN[w.b]} ${w.wstecz ? 'cofa się do znaku' : 'wchodzi do znaku'} ${ZNAKI[w.z].gen} o ${hhmm(w.ms)}${w.do ? ` i zostanie tam do ${w.do}` : ''}: ${TX.WEJSCIE[w.b]}.`, u: s => `U ciebie ${PN[w.b]} przechodzi do ${dom(w.z, s)}. domu: ${TX.DOMK[dom(w.z, s)]}.` });
  for (const p of x.post) ev.push({ ms: x.s0 + 12 * H, t: `${PN[p.b]} ${p.rx ? `zaczyna ruch wsteczny${p.do ? ` (potrwa do ${p.do})` : ''}` : 'wraca do ruchu prostego'}: ${TX.POSTOJ[p.b][p.rx ? 0 : 1]}.`, u: s => `U ciebie to ${dom(p.z, s)}. dom: ${TX.DOMK[dom(p.z, s)]}.` });
  for (const p of x.pa) ev.push({ ms: p.ms, t: `${PN[p.p1]} ${ASPV[p.k]} ${PI[p.p2]} (o ${hhmm(p.ms)}): ${TX.PARY[p.key][p.h ? 0 : 1]}.`, u: s => { const a = dom(p.z1, s), b = dom(p.z2, s); return a !== b ? `U ciebie łączy to ${a}. i ${b}. dom: ${TX.DOMK[a]} oraz ${TX.DOMK[b]}.` : `U ciebie to ${a}. dom: ${TX.DOMK[a]}.`; } });
  ev.sort((a, b) => a.ms - b.ms);
  return ev;
}

const dzien = (x, s) => {
  const r = RAW[x.i][s], L = Object.fromEntries(KAT.map(k => [k, lvl(r[k], PROG[k])])), o = lvl(ogol(r), PROG.o);
  const hM = dom(x.Z.Moon, s), N = x.N;
  const v3 = k => (N + s + k) % 3;
  const teksty = KAT.map((k, ki) => {
    const A = TX[{ milosc: 'MILOSC', praca: 'PRACA', kasa: 'KASA', zdrowie: 'ZDROWIE' }[k]][hM][v3(0)];
    const rel = x.ma.filter(m => TX.ASPEKT_KSIEZYCA[k][m.b]);
    let B;
    if (rel.length) {
      const pref = L[k] >= 4 ? rel.filter(m => m.h) : L[k] <= 2 ? rel.filter(m => !m.h) : [];
      const dzienne = a => a.filter(m => { const hh = +hhmm(m.ms).split(':')[0]; return hh >= 7; });
      const m = dzienne(pref)[0] || pref[0] || dzienne(rel)[0] || rel[0];
      B = `O ${hhmm(m.ms)} Księżyc ${ASPV[m.k]} ${PI[m.b]}. ${TX.ASPEKT_KSIEZYCA[k][m.b][m.h ? 0 : 1][(N + s) % 2]}`;
    } else B = (N % 2 ? TX.FAZA_DZIEDZINA2 : TX.FAZA_DZIEDZINA)[k][x.faza];
    const C = TX.PORADA[k][L[k] <= 2 ? 0 : L[k] === 3 ? 1 : 2][(N * 2 + s * 3 + ki) % 5];
    return `${A} ${B} ${C}`;
  });
  // w skrócie
  let skrot = `Księżyc w znaku ${ZNAKI[x.Z.Moon].gen} (${FAZY[x.faza]}) przechodzi przez twój ${hM}. dom, więc na pierwszym planie są: ${TX.DOMK[hM]}. ${TX.OGOLNIE[o][(N * 3 + s) % 4]}`;
  if (x.ming) {
    const h2 = dom(x.ming.z, s), hh = +hhmm(x.ming.ms).split(':')[0];
    if (x.ming.z !== x.Z.Moon) skrot += ` ${hh < 12 ? 'Rano' : 'Wieczorem'}, o ${hhmm(x.ming.ms)}, Księżyc przechodzi do znaku ${ZNAKI[x.ming.z].gen} i uwaga przesuwa się na: ${TX.DOMK[h2]}.`;
    else skrot += ` Od ${hhmm(x.ming.ms)} Księżyc jest już w znaku ${ZNAKI[x.ming.z].gen}.`;
  }
  // na dziś
  const hs = hash(N, s, 77);
  const l1 = 1 + hs % 9, l2 = 10 + (hash(N, s, 13) % 40);
  const dzienne = x.ma.filter(m => { const hh = +hhmm(m.ms).split(':')[0]; return hh >= 6 && hh <= 21; });
  const okno = ms => { const hh = +hhmm(ms).split(':')[0]; const a = Math.max(7, hh - 1), b = Math.min(23, hh + 2); return `${a}:00–${b}:00`; };
  const dobra = dzienne.find(m => m.h && ['Venus', 'Jupiter', 'Sun', 'Mercury'].includes(m.b));
  const zla = dzienne.find(m => !m.h && ['Mars', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].includes(m.b));
  const pora = dobra ? `${okno(dobra.ms)} (Księżyc ${ASPV[dobra.k]} ${PI[dobra.b]})` : null;
  const uwaga = zla ? `${okno(zla.ms)} (Księżyc ${ASPV[zla.k]} ${PI[zla.b]})` : null;
  const harmZ = [2, 4, 8, 10].map(d => (s + d) % 12);
  const kand = harmZ.filter(c => [0, 2, 4, 8, 10].includes((c - x.Z.Moon + 12) % 12));
  const para = (kand.length ? kand : harmZ)[hash(N, s, 5) % (kand.length || harmZ.length)];
  const tlo = [];
  if (x.mrx !== null) tlo.push(['r', dom(x.Z.Mercury, s), x.mrx]);
  tlo.push(['v', dom(x.Z.Venus, s), x.doV]); tlo.push(['m', dom(x.Z.Mars, s), x.doM]); tlo.push(['j', dom(x.Z.Jupiter, s), x.doJ]);
  return {
    o, r: KAT.map(k => L[k]), h: TX.NAGLOWEK[hM][v3(1)], s: skrot, og: TX.OGOLNIE[o][(N * 3 + s) % 4], t: teksty, rada: TX.RADA[hM][v3(2)],
    l: [l1, l2], kol: TX.KOLORY[hash(N, s, 3) % TX.KOLORY.length], pora, uw: uwaga, para, dm: hM,
    u: x.ev.map(e => e.u ? e.u(s) : null), tlo,
  };
};

console.log('Składam teksty…');
fs.mkdirSync(dir + 'dane', { recursive: true });
const mies = {};
for (const [i, x] of dni.entries()) {
  x.i = i; x.ev = niebo(x);
  const rec = {
    wd: DT[x.wd], dt: `${x.d} ${MG[x.m - 1]} ${x.y}`,
    k: { f: x.faza, fn: FAZY[x.faza], p: x.oswietl, z: x.Z.Moon, ing: x.ming ? { t: hhmm(x.ming.ms), z: x.ming.z } : null },
    n: x.ev.map(e => e.t),
    z: ZNAKI.map((_, s) => dzien(x, s)),
  };
  const key = x.iso.slice(0, 7);
  (mies[key] ||= {})[x.iso] = rec;
}
for (const f of fs.readdirSync(dir + 'dane')) if (f.endsWith('.json')) fs.unlinkSync(dir + 'dane/' + f);
let total = 0;
for (const [k, v] of Object.entries(mies)) { const s = JSON.stringify(v); total += s.length; fs.writeFileSync(`${dir}dane/${k}.json`, s); }
fs.writeFileSync(dir + 'slownik.json', JSON.stringify({ WENUS: DM.WENUS, MARS: DM.MARS, JOWISZ: DM.JOWISZ, MERKURY_RX: DM.MERKURY_RX, DOMK: TX.DOMK, ZNAKI: ZNAKI.map(z => ({ id: z.id, n: z.n, gen: z.gen, loc: z.loc, inst: INST[ZNAKI.indexOf(z)], el: z.el })) }));
console.log(`Gotowe: ${Object.keys(mies).length} miesięcy, ${(total / 1e6).toFixed(1)} MB`);
// statystyka rozkładu ocen
const cnt = [0, 0, 0, 0, 0, 0]; for (const x of dni) for (let s = 0; s < 12; s++) cnt[lvl(ogol(RAW[x.i][s]), PROG.o)]++;
console.log('Rozkład ocen ogólnych 1–5:', cnt.slice(1).join(' / '));

// ---------- pliki stron (PHP) ----------
fs.writeFileSync(dir + 'styl.css', (fs.readFileSync(dir + '../src/styl.css', 'utf8') + fs.readFileSync(dir + 'src/dzienny.css', 'utf8')).replace(/\/\*[^*]*\*\//g, '').replace(/\n/g, ''));
fs.writeFileSync(dir + 'index.php', `<?php\nrequire __DIR__ . '/wspolne.php';\nhd_strona_glowna();\n`);
ZNAKI.forEach((z, i) => { fs.mkdirSync(dir + z.id, { recursive: true }); fs.writeFileSync(`${dir}${z.id}/index.php`, `<?php\nrequire __DIR__ . '/../wspolne.php';\nhd_strona_znaku(${i});\n`); });
fs.writeFileSync(dir + '.htaccess', 'DirectoryIndex index.php index.html\n'); // /horoskop/.htaccess ustawia tylko index.html
// dane i słownik nie są do oglądania z zewnątrz (czyta je tylko PHP)
fs.writeFileSync(dir + 'dane/.htaccess', '<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n');
console.log('Zapisano index.php, 12 stron znaków i styl.css');
