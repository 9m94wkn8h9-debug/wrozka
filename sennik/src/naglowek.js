// Sennik: dane. Plik składany przez zbuduj.mjs z src/dane/*.js. Nie edytuj dane.js ręcznie.
window.SENNIK = {
  kat: [
    ['sny', 'Sny typowe', 'Scenariusze, które śni prawie każdy'],
    ['zwierzeta', 'Zwierzęta', 'Od kota po wieloryba'],
    ['ludzie', 'Ludzie i relacje', 'Rodzina, miłość, obcy'],
    ['cialo', 'Ciało i zdrowie', 'Zęby, włosy, ciąża, krew'],
    ['dom', 'Dom i przedmioty', 'Drzwi, klucze, lustra, listy'],
    ['natura', 'Natura i pogoda', 'Ogień, burza, las, kwiaty'],
    ['woda', 'Woda', 'Morze, rzeka, powódź, kąpiel'],
    ['jedzenie', 'Jedzenie i picie', 'Chleb, jajka, słodycze'],
    ['miejsca', 'Miejsca', 'Cmentarz, szkoła, praca, miasto'],
    ['podroze', 'Podróże i pojazdy', 'Auto, pociąg, droga'],
    ['wydarzenia', 'Wydarzenia i uczucia', 'Ślub, pogrzeb, kłótnia, płacz'],
    ['pieniadze', 'Pieniądze', 'Złoto, monety, wygrana'],
    ['sacrum', 'Sacrum i tajemnica', 'Anioły, duchy, modlitwa'],
    ['ubrania', 'Ubrania i ozdoby', 'Suknia, buty, pierścionek'],
    ['kolory', 'Kolory i liczby', 'Co mówią barwy snu']
  ],
  hasla: []
};
function S(n, k, r, t, p, j, l, q, w) {
  var a = n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  window.SENNIK.hasla.push({
    id: a.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    n: n, k: k, r: r.split(','), t: t, p: p, j: j, l: l, q: q,
    w: w ? w.split(';').map(function (x) { return x.split('|'); }) : []
  });
}
// Szczegółowe znaczenia hasła w grupach (od najczęstszych do bardziej szczegółowych).
function W(id, grupa, s) {
  var h = window.SENNIK.hasla.filter(function (x) { return x.id === id; })[0];
  if (!h) throw new Error('W: nie ma hasła ' + id);
  if (!h.g) { h.g = []; h.w = []; }
  var lista = s.split(';').map(function (x) { return x.split('|'); });
  h.g.push([grupa, lista]);
  h.w = h.w.concat(lista.map(function (x) { return [x[0], x[1], grupa]; }));
}
function domknij() {
  window.SENNIK.hasla.forEach(function (h) { if (!h.g) h.g = h.w.length ? [['Najczęściej', h.w]] : []; });
}
