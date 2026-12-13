// Imiennik: dane imion. Wszystkie opisy autorskie (platform.expert). Daty imienin: tradycyjny polski kalendarz imienin (fakty).
// N(imię, płeć k/m, pochodzenie, znaczenie, etymologia, 'zdrobnienia|…', wołacz, 'imieniny D.M|…', 'odpowiedniki|…', charakter, miłość, praca, popularność 1–4)
// popularność: 1 modne dziś wśród dzieci, 2 popularne od pokoleń, 3 typowe dla pokolenia rodziców i dziadków, 4 rzadsze
var I = { imiona: [], POCH: {
  hebr: 'hebrajskie', gr: 'greckie', lac: 'łacińskie', germ: 'germańskie', slow: 'słowiańskie', aram: 'aramejskie', celt: 'celtyckie',
  pers: 'perskie', ang: 'angielskie', skand: 'skandynawskie', wl: 'włoskie', fr: 'francuskie', ros: 'rosyjskie', lit: 'litewskie', egip: 'egipskie',
  bask: 'baskijskie', wsp: 'współczesne' } };
function N(n, p, po, zn, et, zd, wo, im, in_, ch, mi, pr, pop) {
  var z = zd ? zd.split('|').filter(function (x, i, a) { return x !== n && a.indexOf(x) === i; }) : [];
  I.imiona.push({ n: n, p: p, po: po, zn: zn, et: et, zd: z, wo: wo, im: im ? im.split('|') : [], in: in_ ? in_.split('|') : [], ch: ch, mi: mi, pr: pr, pop: pop || 2 });
}
