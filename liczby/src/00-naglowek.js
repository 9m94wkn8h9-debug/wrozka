// Dane działu „Godziny lustrzane i liczby anielskie”. Wszystkie teksty autorskie, napisane od podstaw.
// Składane przez zbuduj.mjs do ../dane.js.
var L = { cyfry: {}, wpisy: [] };
// Cyfra: n, temat, opis, miłość, praca, pieniądze, co zrobić
function C(n, temat, opis, mi, pr, pi, zr) { L.cyfry[n] = { n: n, temat: temat, opis: opis, mi: mi, pr: pr, pi: pi, zr: zr }; }
// Wpis: klucz (np. '11:11' albo '444'), krótko, przesłanie, miłość, praca, pieniądze, duchowo, co zrobić (a|b|c), czego unikać, pytanie
function E(k, kr, pz, mi, pr, pi, du, zr, un, py) { L.wpisy.push({ k: k, kr: kr, pz: pz, mi: mi, pr: pr, pi: pi, du: du, zr: zr.split('|'), un: un, py: py }); }
