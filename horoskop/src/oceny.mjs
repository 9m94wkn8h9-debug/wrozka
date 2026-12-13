// Oceny miesięcy (miłość, praca i pieniądze, energia) dla każdego znaku, z pozycji planet w znakach.
export const dom = (zP, zS) => ((zP - zS + 12) % 12) + 1; // dom liczony od znaku (system znaków całych)
const asp = (zP, zS) => ({ 0: 'k', 2: 's', 10: 's', 4: 't', 8: 't', 3: 'q', 9: 'q', 6: 'o' })[(zP - zS + 12) % 12] || '';
export function oceny(dni) {
  const wynik = [];
  for (let s = 0; s < 12; s++) {
    const mies = [];
    for (let m = 0; m < 12; m++) {
      const dd = dni.filter(x => x.d.getUTCMonth() === m); let mi = 0, pr = 0, en = 0;
      for (const x of dd) {
        const z = b => Math.floor(x.p[b] / 30), h = b => dom(z(b), s), a = b => asp(z(b), s);
        // miłość
        mi += { 1: 2, 5: 2.5, 7: 2.5, 11: 1, 2: 1, 10: .5 }[h('Venus')] || 0;
        mi += { k: 1, t: 1, s: .7, q: -.5, o: .3 }[a('Venus')] || 0;
        mi += { 5: 1, 7: 1, 1: .7, 11: .5 }[h('Jupiter')] || 0;
        mi += { 5: .7, 7: .5 }[h('Mars')] || 0;
        mi += { q: -.4, o: -.6 }[a('Mars')] || 0;
        // praca i pieniądze
        pr += { 10: 2, 6: 1.2, 2: 1.5, 1: 1, 11: .8 }[h('Sun')] || 0;
        pr += { 10: 1.2, 6: 1, 1: .7, 2: .5 }[h('Mars')] || 0;
        pr += { 10: 1.5, 2: 1.5, 6: 1, 11: 1, 1: .8, 8: .5 }[h('Jupiter')] || 0;
        pr += { 2: 1, 10: 1, 11: .5 }[h('Venus')] || 0;
        if (x.rx.Mercury) pr -= { 3: .8, 6: 1, 10: 1.2, 2: 1, 1: .8 }[h('Mercury')] || .4;
        else pr += { 10: .6, 6: .5, 3: .4, 2: .5 }[h('Mercury')] || 0;
        if (x.rx.Mars) pr -= .4;
        // energia
        en += { k: 2, t: 1.5, s: 1, q: -1, o: -1 }[a('Sun')] || 0;
        en += { k: .8, t: 1, s: .7, q: -1, o: -.8 }[a('Mars')] || 0;
        en += { 12: -.7, 6: -.2 }[h('Sun')] || 0;
        if (x.rx.Mars && [1, 6, 12].includes(h('Mars'))) en -= .8;
        en += { k: .5, t: .5, s: .3 }[a('Jupiter')] || 0;
      }
      mies.push([mi / dd.length, pr / dd.length, en / dd.length]);
    }
    wynik.push(mies);
  }
  // skala 1–5 gwiazdek według kwantyli wszystkich znaków i miesięcy
  for (let k = 0; k < 3; k++) {
    const all = wynik.flat().map(v => v[k]).sort((a, b) => a - b);
    const q = p => all[Math.floor(p * (all.length - 1))];
    const prog = [q(.12), q(.35), q(.65), q(.88)];
    for (const zn of wynik) for (const v of zn) v[k + 3] = 1 + prog.filter(t => v[k] > t).length;
  }
  return wynik.map(zn => zn.map(v => ({ milosc: v[3], praca: v[4], energia: v[5], suma: v[0] / 3 + v[1] / 3 + v[2] / 2 })));
}
