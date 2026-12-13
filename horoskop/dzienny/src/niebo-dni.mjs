// Niebo dzień po dniu: pozycje planet, Księżyc, aspekty, wejścia w znaki, postoje i fazy (czas polski).
// Liczone biblioteką Astronomy Engine (MIT) przez ../../src/niebo.mjs.
import { lon, A, T, D } from '../../src/niebo.mjs';

export const BODY = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const H = 3600e3;
const norm = x => ((x % 360) + 540) % 360 - 180; // (-180, 180]

// przesunięcie czasu polskiego (CET/CEST, reguła UE: ostatnia niedziela marca/października o 1:00 UTC)
function lastSunday(y, m) { const d = new Date(Date.UTC(y, m + 1, 0)); return Date.UTC(y, m, d.getUTCDate() - d.getUTCDay(), 1); }
export const offset = ms => { const y = new Date(ms).getUTCFullYear(); return ms >= lastSunday(y, 2) && ms < lastSunday(y, 9) ? 2 : 1; };
export const hhmm = ms => { const d = new Date(ms + offset(ms) * H); return `${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };
export const localDay = ms => { const d = new Date(ms + offset(ms) * H); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; };

// tabela pozycji: Księżyc co godzinę, reszta co 4 godziny; odczyt z interpolacją liniową
export function tabela(od, doMs) {
  const t0 = od - 2 * 864e5, t1 = doMs + 2 * 864e5, tab = {};
  for (const b of BODY) {
    const step = b === 'Moon' ? H : 4 * H, v = [];
    let prev = null, acc = 0;
    for (let ms = t0; ms <= t1 + step; ms += step) {
      const l = lon(b, new Date(ms));
      if (prev !== null) acc += norm(l - prev); else acc = l;
      v.push(acc); prev = l;
    }
    tab[b] = { step, v };
  }
  const at = (b, ms) => { const { step, v } = tab[b]; const x = (ms - t0) / step, i = Math.floor(x), f = x - i; return v[i] + (v[i + 1] - v[i]) * f; };
  const pos = (b, ms) => ((at(b, ms) % 360) + 360) % 360;
  const speed = (b, ms) => (at(b, ms + 12 * H) - at(b, ms - 12 * H)); // stopnie na dobę
  return { pos, speed, at };
}

// znajdź momenty (w przedziale [a,b)), gdy funkcja f (kątowa, w stopniach) przechodzi przez 0
export function zera(f, a, b, step) {
  const out = []; let pa = f(a);
  for (let t = a + step; t <= b; t += step) {
    const pb = f(t);
    if (pa !== 0 && Math.sign(pa) !== Math.sign(pb) && Math.abs(pa - pb) < 90) {
      let lo = t - step, hi = t, flo = pa;
      for (let i = 0; i < 25; i++) { const m = (lo + hi) / 2, fm = f(m); if (Math.sign(fm) === Math.sign(flo)) { lo = m; flo = fm; } else hi = m; }
      out.push((lo + hi) / 2);
    }
    pa = pb;
  }
  return out;
}

export const ASPEKTY = [[0, 'k'], [60, 's'], [-60, 's'], [90, 'q'], [-90, 'q'], [120, 't'], [-120, 't'], [180, 'o']];

// zaćmienia w zakresie
export function zacmienia(od, doMs) {
  const r = [];
  let e = A.SearchGlobalSolarEclipse(T(od));
  while (+D(e.peak) < doMs) { r.push({ typ: 'zs', ms: +D(e.peak), rodzaj: e.kind }); e = A.NextGlobalSolarEclipse(e.peak); }
  let m = A.SearchLunarEclipse(T(od));
  while (+D(m.peak) < doMs) { r.push({ typ: 'zk', ms: +D(m.peak), rodzaj: m.kind }); m = A.NextLunarEclipse(m.peak); }
  return r;
}
