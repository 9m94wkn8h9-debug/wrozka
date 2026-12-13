// Liczy zjawiska astronomiczne roku (Astronomy Engine, MIT) – wejście dla generatora stron.
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} }; ctx.self = ctx.window; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../../astronomy.browser.min.js', import.meta.url), 'utf8'), ctx);
const A = ctx.Astronomy || ctx.window.Astronomy;
const T = d => A.MakeTime((+d - Date.UTC(2000, 0, 1, 12)) / 864e5); // liczba dni od J2000 (Date z innego kontekstu nie przechodzi)
const D = t => new Date(Date.UTC(2000, 0, 1, 12) + t.ut * 864e5);
export const ZN = ['baran', 'byk', 'bliznieta', 'rak', 'lew', 'panna', 'waga', 'skorpion', 'strzelec', 'koziorozec', 'wodnik', 'ryby'];
export const BODY = ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
export function lon(b, d) {
  const t = T(d);
  if (b === 'Sun') return A.SunPosition(t).elon;
  if (b === 'Moon') return A.EclipticGeoMoon(t).lon;
  const v = A.GeoVector(b, t, true), w = A.RotateVector(A.Rotation_EQJ_ECT(t), v);
  return (A.SphereFromVector(w).lon + 360) % 360;
}
const speed = (b, ms) => (((lon(b, new Date(ms + 3600e3)) - lon(b, new Date(ms - 3600e3)) + 540) % 360) - 180);
function bisect(f, a, b) { let fa = f(a); for (let i = 0; i < 40; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return new Date((a + b) / 2); }
// data w czasie polskim
export function pl(d) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: p.hour + ':' + p.minute, iso: `${p.year}-${p.month}-${p.day}` };
}
export function niebo(rok) {
  const t0 = Date.UTC(rok - 1, 11, 1), t1 = Date.UTC(rok + 1, 0, 10), step = 6 * 3600e3;
  const ev = [];
  for (const b of BODY) {
    let pl0 = lon(b, new Date(t0)), ps = speed(b, t0);
    for (let ms = t0 + step; ms <= t1; ms += step) {
      const l = lon(b, new Date(ms)), s = speed(b, ms);
      if (Math.floor(l / 30) !== Math.floor(pl0 / 30)) {
        const edge = (Math.floor(l / 30) === (Math.floor(pl0 / 30) + 1) % 12 ? Math.floor(l / 30) : Math.floor(pl0 / 30)) * 30;
        const d = bisect(x => (((lon(b, new Date(x)) - edge + 540) % 360) - 180), ms - step, ms);
        ev.push({ typ: 'wejscie', b, d, z: Math.floor(l / 30), rx: s < 0 });
      }
      if (b !== 'Sun' && Math.sign(s) !== Math.sign(ps)) {
        const d = bisect(x => speed(b, x), ms - step, ms);
        const L = lon(b, d); ev.push({ typ: s < 0 ? 'rx' : 'dx', b, d, z: Math.floor(L / 30), st: L % 30 });
      }
      pl0 = l; ps = s;
    }
  }
  let t = T(t0);
  for (;;) {
    const q = A.SearchMoonQuarter(t); if (+D(q.time) > t1) break;
    if (q.quarter === 0 || q.quarter === 2) { const L = (A.SunPosition(q.time).elon + (q.quarter ? 180 : 0)) % 360; ev.push({ typ: q.quarter ? 'pelnia' : 'now', b: 'Moon', d: D(q.time), z: Math.floor(L / 30), st: L % 30 }); }
    t = q.time.AddDays(1);
  }
  const warsaw = new A.Observer(52.23, 21.01, 100);
  let e = A.SearchGlobalSolarEclipse(T(t0));
  while (+D(e.peak) < t1) {
    const L = A.SunPosition(e.peak).elon, loc = A.SearchLocalSolarEclipse(e.peak.AddDays(-1), warsaw);
    const widac = Math.abs(loc.peak.time.ut - e.peak.ut) < 1 && loc.peak.altitude > 0 ? +(loc.obscuration * 100).toFixed(0) : 0;
    ev.push({ typ: 'zacmienieS', b: 'Sun', d: D(e.peak), z: Math.floor(L / 30), st: L % 30, rodzaj: e.kind, polska: widac });
    e = A.NextGlobalSolarEclipse(e.peak);
  }
  let m = A.SearchLunarEclipse(T(t0));
  while (+D(m.peak) < t1) {
    const L = (A.SunPosition(m.peak).elon + 180) % 360, hor = A.Horizon(m.peak, warsaw, ...(() => { const q = A.Equator('Moon', m.peak, warsaw, true, true); return [q.ra, q.dec]; })());
    ev.push({ typ: 'zacmienieK', b: 'Moon', d: D(m.peak), z: Math.floor(L / 30), st: L % 30, rodzaj: m.kind, polska: hor.altitude > 0 });
    m = A.NextLunarEclipse(m.peak);
  }
  const s = A.Seasons(rok);
  [['rownonoc', s.mar_equinox], ['przesilenie', s.jun_solstice], ['rownonoc', s.sep_equinox], ['przesilenie', s.dec_solstice]].forEach(([typ, x]) => ev.push({ typ, b: 'Sun', d: D(x), z: Math.floor(A.SunPosition(x).elon / 30) }));
  for (const x of ev) x.pl = pl(x.d);
  ev.sort((a, b) => a.d - b.d);
  // pozycje w środku każdego dnia roku (do ocen miesięcy)
  const dni = [];
  for (let ms = Date.UTC(rok, 0, 1, 11); ms < Date.UTC(rok + 1, 0, 1); ms += 864e5) dni.push({ d: new Date(ms), p: Object.fromEntries(BODY.map(b => [b, lon(b, new Date(ms))])), rx: Object.fromEntries(['Mercury', 'Venus', 'Mars'].map(b => [b, speed(b, ms) < 0])) });
  return { ev, dni, A };
}
export { A, T, D };
