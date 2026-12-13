// Lanie wosku: wosk wlewany przez oczko klucza do wody, stygnie, potem obracany przy świecy, a jego cień czyta się na ścianie.
// Kształt powstaje z trzech figur (trzy strony tej samej bryły) zniekształconych losowo: kapki, pęcherzyki, falowanie.
(function () {
  'use strict';
  var W = window.WR, S = window.WS, $ = S.$, esc = S.esc;
  var cv = $('cw'), cx = cv.getContext('2d'), L = 720; // logiczny rozmiar płótna
  var panel = $('panel'), podp = $('podp'), wynik = $('wynik');
  var N = 144; // rozdzielczość pola wosku
  var KOLORY = { bialy: [241, 230, 204], czerwony: [200, 52, 58], zloty: [226, 176, 74], rozowy: [238, 160, 182] };
  var NAZWY_K = { bialy: 'biały', czerwony: 'czerwony', zloty: 'złoty', rozowy: 'różowy' };
  var kolor = S.czytaj('wrozby.wosk.kolor', 'bialy'); if (!KOLORY[kolor]) kolor = 'bialy';

  S.pasek($('gracze'));

  // ---------- pole wosku ----------
  function raster(fig, rot, skala, przes) {
    var c = document.createElement('canvas'); c.width = c.height = N; var x = c.getContext('2d');
    var m = N * .12, s = (N - 2 * m) / 100 * skala;
    x.translate(N / 2 + przes[0], N / 2 + przes[1]); x.rotate(rot); x.scale(s, s); x.translate(-50, -52);
    x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineCap = 'round'; x.lineJoin = 'round';
    fig.forEach(function (e) {
      var t = e[0]; x.beginPath();
      if (t === 'c') { x.arc(e[1], e[2], e[3], 0, 7); x.fill(); }
      else if (t === 'e') { x.ellipse(e[1], e[2], e[3], e[4], (e[5] || 0) * Math.PI / 180, 0, 7); x.fill(); }
      else if (t === 'p') { for (var i = 0; i < e[1].length; i += 2) x.lineTo(e[1][i], e[1][i + 1]); x.closePath(); x.fill(); }
      else if (t === 'l') { x.lineWidth = e[5]; x.moveTo(e[1], e[2]); x.lineTo(e[3], e[4]); x.stroke(); }
      else if (t === 'o') { x.lineWidth = e[4]; x.arc(e[1], e[2], e[3], 0, 7); x.stroke(); }
      else if (t === 'w') { x.lineWidth = e[1]; for (var j = 2; j < e.length; j += 2) x.lineTo(e[j], e[j + 1]); x.stroke(); }
      else if (t === 's') { x.fill(new Path2D(e[1])); }
    });
    var d = x.getImageData(0, 0, N, N).data, f = new Float32Array(N * N);
    for (var k = 0; k < N * N; k++) f[k] = d[k * 4] / 255;
    return f;
  }
  function rozmyj(f, r) { // dwa przejścia rozmycia pudełkowego w poziomie i pionie
    var t = new Float32Array(N * N), i, x, y, s, n = 2 * r + 1;
    for (var p = 0; p < 2; p++) {
      for (y = 0; y < N; y++) { s = 0; for (x = -r; x <= r; x++) s += f[y * N + Math.min(N - 1, Math.max(0, x))]; for (x = 0; x < N; x++) { t[y * N + x] = s / n; s += f[y * N + Math.min(N - 1, x + r + 1)] - f[y * N + Math.max(0, x - r)]; } }
      for (x = 0; x < N; x++) { s = 0; for (y = -r; y <= r; y++) s += t[Math.min(N - 1, Math.max(0, y)) * N + x]; for (y = 0; y < N; y++) { f[y * N + x] = s / n; s += t[Math.min(N - 1, y + r + 1) * N + x] - t[Math.max(0, y - r) * N + x]; } }
    }
    return f;
  }
  function szumPole(sk, amp) { // gładki szum do falowania brzegów
    var g = sk + 1, v = []; for (var i = 0; i < g * g; i++) v.push([Math.random() * 2 - 1, Math.random() * 2 - 1]);
    return function (x, y) {
      var fx = x / N * sk, fy = y / N * sk, ix = Math.min(sk - 1, Math.floor(fx)), iy = Math.min(sk - 1, Math.floor(fy)), ux = fx - ix, uy = fy - iy;
      ux = ux * ux * (3 - 2 * ux); uy = uy * uy * (3 - 2 * uy);
      var a = v[iy * g + ix], b = v[iy * g + ix + 1], c = v[(iy + 1) * g + ix], d = v[(iy + 1) * g + ix + 1];
      return [amp * ((a[0] * (1 - ux) + b[0] * ux) * (1 - uy) + (c[0] * (1 - ux) + d[0] * ux) * uy), amp * ((a[1] * (1 - ux) + b[1] * ux) * (1 - uy) + (c[1] * (1 - ux) + d[1] * ux) * uy)];
    };
  }
  function probka(f, x, y) {
    x = Math.max(0, Math.min(N - 1.001, x)); y = Math.max(0, Math.min(N - 1.001, y));
    var ix = x | 0, iy = y | 0, ux = x - ix, uy = y - iy, i = iy * N + ix;
    return (f[i] * (1 - ux) + f[i + 1] * ux) * (1 - uy) + (f[i + N] * (1 - ux) + f[i + N + 1] * ux) * uy;
  }
  function gauss(f, cx0, cy0, r, a) {
    var r2 = r * r, x0 = Math.max(0, cx0 - r * 3 | 0), x1 = Math.min(N - 1, cx0 + r * 3 | 0), y0 = Math.max(0, cy0 - r * 3 | 0), y1 = Math.min(N - 1, cy0 + r * 3 | 0);
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) { var d = (x - cx0) * (x - cx0) + (y - cy0) * (y - cy0); f[y * N + x] += a * Math.exp(-d / r2); }
  }
  function bryla(figury) { // trzy pola: trzy strony tego samego kawałka wosku
    var warp = szumPole(5, 4.5), warp2 = szumPole(11, 1.3);
    return figury.map(function (k, nr) {
      var rot = (Math.random() - .5) * .5, sk = .86 + Math.random() * .12;
      var f = rozmyj(raster(k.f, rot, sk, [(Math.random() - .5) * 6, (Math.random() - .5) * 6]), 2), o = new Float32Array(N * N);
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) { var a = warp(x, y), b = warp2(x, y); o[y * N + x] = probka(f, x + a[0] + b[0], y + a[1] + b[1]); }
      // kapki na brzegu i pęcherzyki w środku
      var brzeg = [], wnetrze = [];
      for (var i = 0; i < N * N; i += 3) { if (o[i] > .42 && o[i] < .58) brzeg.push(i); else if (o[i] > .9) wnetrze.push(i); }
      for (var j = 0; j < 5 + (Math.random() * 5 | 0) && brzeg.length; j++) { var p = brzeg[Math.random() * brzeg.length | 0]; gauss(o, p % N, p / N | 0, 2 + Math.random() * 3.5, .45 + Math.random() * .35); }
      for (j = 0; j < 1 + (Math.random() * 3 | 0) && wnetrze.length; j++) { p = wnetrze[Math.random() * wnetrze.length | 0]; gauss(o, p % N, p / N | 0, 1.4 + Math.random() * 1.6, -.7); }
      // cienkie strużki, które wosk zostawia, gdy spływa
      for (j = 0; j < 2 && brzeg.length; j++) {
        p = brzeg[Math.random() * brzeg.length | 0]; var px = p % N, py = p / N | 0, kx = px - N / 2, ky = py - N / 2, dl = Math.hypot(kx, ky) || 1;
        for (var s = 0; s < 6; s++) gauss(o, px + kx / dl * s * 2.2 | 0, py + ky / dl * s * 2.2 | 0, 1.7 - s * .15, .55);
      }
      return o;
    });
  }

  // obraz wosku z cieniowaniem (połysk zależy od tego, czy wosk jeszcze płynny)
  var pomoc = document.createElement('canvas'); pomoc.width = pomoc.height = N; var px = pomoc.getContext('2d'), img = px.createImageData(N, N);
  function malujWosk(f, prog, polysk, swiatlo) {
    var d = img.data, b = KOLORY[kolor], Lx = swiatlo[0], Ly = swiatlo[1], Lz = swiatlo[2];
    var Hx = Lx, Hy = Ly, Hz = Lz + 1, hl = Math.hypot(Hx, Hy, Hz); Hx /= hl; Hy /= hl; Hz /= hl;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var i = y * N + x, v = f[i], a = (v - prog + .035) / .07; a = a < 0 ? 0 : a > 1 ? 1 : a; var o = i * 4;
      if (!a) { d[o + 3] = 0; continue; }
      var gx = (f[i + (x < N - 1 ? 1 : 0)] - f[i - (x > 0 ? 1 : 0)]) * 9, gy = (f[i + (y < N - 1 ? N : 0)] - f[i - (y > 0 ? N : 0)]) * 9;
      var nl = Math.hypot(gx, gy, 1), nx = -gx / nl, ny = -gy / nl, nz = 1 / nl;
      var df = nx * Lx + ny * Ly + nz * Lz; df = df < 0 ? 0 : df;
      var sp = nx * Hx + ny * Hy + nz * Hz; sp = sp < 0 ? 0 : Math.pow(sp, 26) * polysk;
      var gl = Math.min(1, (v - prog) * 3), sw = .5 + .55 * df + .12 * gl;
      d[o] = Math.min(255, b[0] * sw + 255 * sp); d[o + 1] = Math.min(255, b[1] * sw + 245 * sp); d[o + 2] = Math.min(255, b[2] * sw + 225 * sp); d[o + 3] = a * 255;
    }
    px.putImageData(img, 0, 0); return pomoc;
  }
  var pomocC = document.createElement('canvas'); pomocC.width = pomocC.height = N; var pc = pomocC.getContext('2d'), imgC = pc.createImageData(N, N);
  function malujCien(f) {
    var d = imgC.data;
    for (var i = 0; i < N * N; i++) { var a = (f[i] - .4) / .16; a = a < 0 ? 0 : a > 1 ? 1 : a; var o = i * 4; d[o] = 14; d[o + 1] = 7; d[o + 2] = 4; d[o + 3] = a * 236; }
    pc.putImageData(imgC, 0, 0); return pomocC;
  }

  // ---------- stan ----------
  var faza = 'start', figury = [], pola = [], postep = 0, chlod = 0, czas = 0, kropki = [], fale = [], para = [];
  var wsk = { x: L / 2, y: L * .5, w: false }, srodek = { x: L / 2, y: L * .52, n: 0 }, kat = 0, katCel = 0, ciag = null, wybrana = 0;
  var mieszane = new Float32Array(N * N);

  function nowyWosk() {
    var t = S.tasuj(W.KSZTALTY.map(function (_, i) { return i; }));
    figury = t.slice(0, 3).map(function (i) { return W.KSZTALTY[i]; });
    pola = bryla(figury); postep = 0; chlod = 0; kropki = []; fale = []; para = []; srodek = { x: L / 2, y: L * .52, n: 0 }; kat = katCel = 0; wybrana = 0;
  }

  function rozmiar() {
    var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.width * d);
    cx.setTransform(cv.width / L, 0, 0, cv.height / L, 0, 0);
  }

  // ---------- scena 1: misa z wodą z góry ----------
  var MX = L / 2, MY = L * .53, MR = L * .43, WR_ = L * .385;
  function misa(t) {
    var g = cx.createRadialGradient(L * .3, L * .2, 30, L / 2, L / 2, L * .8); g.addColorStop(0, '#3b2516'); g.addColorStop(1, '#120a06');
    cx.fillStyle = g; cx.fillRect(0, 0, L, L);
    cx.fillStyle = '#0006'; cx.beginPath(); cx.ellipse(MX + 14, MY + 22, MR, MR, 0, 0, 7); cx.fill();
    g = cx.createRadialGradient(MX - 60, MY - 80, 20, MX, MY, MR); g.addColorStop(0, '#f3ece0'); g.addColorStop(.85, '#cfc4b4'); g.addColorStop(1, '#8e8272');
    cx.fillStyle = g; cx.beginPath(); cx.arc(MX, MY, MR, 0, 7); cx.fill();
    g = cx.createRadialGradient(MX - 50, MY - 70, 10, MX, MY, WR_); g.addColorStop(0, '#2f6f7e'); g.addColorStop(.7, '#123a4c'); g.addColorStop(1, '#0a2131');
    cx.fillStyle = g; cx.beginPath(); cx.arc(MX, MY, WR_, 0, 7); cx.fill();
    // refleksy na wodzie
    cx.save(); cx.beginPath(); cx.arc(MX, MY, WR_, 0, 7); cx.clip();
    cx.strokeStyle = '#ffffff12'; cx.lineWidth = 3;
    for (var i = 0; i < 5; i++) { cx.beginPath(); var yy = MY - WR_ + 60 + i * 120 + Math.sin(t * .6 + i) * 8; cx.moveTo(MX - WR_, yy); cx.bezierCurveTo(MX - 100, yy - 20 + Math.sin(t + i) * 12, MX + 100, yy + 20, MX + WR_, yy - 6); cx.stroke(); }
    cx.fillStyle = '#ffd99a22'; cx.beginPath(); cx.ellipse(MX - 120, MY - 150, 70, 26, -.6, 0, 7); cx.fill();
    fale.forEach(function (f) { var a = 1 - f.t / 1.4; cx.strokeStyle = 'rgba(220,240,255,' + (a * .45) + ')'; cx.lineWidth = 2; cx.beginPath(); cx.arc(f.x, f.y, 6 + f.t * 90, 0, 7); cx.stroke(); });
    cx.restore();
  }
  function klucz(x, y, lac) { // stary klucz trzymany nad wodą: oczko tam, gdzie leje się wosk
    cx.save(); cx.translate(x, y); cx.rotate(.62);
    cx.fillStyle = '#0007'; cx.beginPath(); cx.arc(16, 20, 30, 0, 7); cx.fill(); cx.fillRect(40, 10, 230, 18);
    var g = cx.createLinearGradient(0, -30, 0, 30); g.addColorStop(0, '#e7c06c'); g.addColorStop(1, '#8a6224');
    cx.strokeStyle = g; cx.lineWidth = 15; cx.beginPath(); cx.arc(0, 0, 30, 0, 7); cx.stroke();
    cx.fillStyle = g; cx.fillRect(28, -8, 240, 16); cx.fillRect(200, 8, 14, 34); cx.fillRect(236, 8, 14, 26);
    cx.restore();
    if (lac) { // strużka wosku w oczku
      var k = KOLORY[kolor], gg = cx.createRadialGradient(x, y, 0, x, y, 26); gg.addColorStop(0, 'rgba(255,240,200,.95)'); gg.addColorStop(.4, 'rgba(' + k + ',.8)'); gg.addColorStop(1, 'rgba(' + k + ',0)');
      cx.fillStyle = gg; cx.beginPath(); cx.arc(x, y, 26, 0, 7); cx.fill();
    }
  }
  function rysujMise(t) {
    misa(t);
    // wosk rośnie od środka na zewnątrz (próg pola opada)
    var prog = 1.02 - .52 * Math.min(1, postep * .92 + chlod * .08);
    if (postep > 0) {
      var cool = Math.min(1, chlod), polysk = 1 - cool * .78;
      var obraz = malujWosk(pola[0], prog, polysk, [-.45, -.55, .7]);
      var R = L * .5;
      cx.save(); cx.beginPath(); cx.arc(MX, MY, WR_, 0, 7); cx.clip();
      cx.globalAlpha = .45; cx.drawImage(obraz, srodek.x - R / 2 + 10, srodek.y - R / 2 + 14, R, R); // cień pod wodą
      cx.globalAlpha = 1; cx.filter && (cx.filter = 'none');
      cx.drawImage(obraz, srodek.x - R / 2, srodek.y - R / 2, R, R);
      cx.restore();
    }
    kropki.forEach(function (k) { var c = KOLORY[kolor]; cx.fillStyle = 'rgba(' + c + ',' + Math.max(0, 1 - k.t / 1.2) + ')'; cx.beginPath(); cx.arc(k.x, k.y, k.r, 0, 7); cx.fill(); });
    para.forEach(function (p) { var a = Math.max(0, .3 * (1 - p.t / 2.4)); cx.fillStyle = 'rgba(255,255,255,' + a + ')'; cx.beginPath(); cx.arc(p.x, p.y, p.r + p.t * 18, 0, 7); cx.fill(); });
    if (faza === 'start' || faza === 'lanie') klucz(wsk.x, wsk.y, wsk.w);
  }

  // ---------- scena 2: świeca i cień na ścianie ----------
  function polePrzyKacie(a) {
    var n = pola.length, i = Math.round(a), u = a - i, ii = ((i % n) + n) % n, j = (((u > 0 ? i + 1 : i - 1) % n) + n) % n;
    var w = Math.max(0, Math.min(1, (Math.abs(u) - .3) / .2)) * .5;
    if (w <= 0) return { f: pola[ii], u: u, i: ii };
    var A = pola[ii], B = pola[j]; for (var k = 0; k < N * N; k++) mieszane[k] = A[k] * (1 - w) + B[k] * w;
    return { f: mieszane, u: u, i: ii };
  }
  var ostatniKat = null, cienObraz = null, woskObraz = null;
  function rysujSciane(t) {
    var mig = 1 + Math.sin(t * 11) * .012 + Math.sin(t * 23.7) * .008 + Math.sin(t * 5.3) * .01;
    var sx = L / 2, sy = L * .96;
    var g = cx.createRadialGradient(sx, sy, 20, sx, sy - 120, L * 1.05 * mig); g.addColorStop(0, '#8a5524'); g.addColorStop(.35, '#4d2d16'); g.addColorStop(1, '#140b07');
    cx.fillStyle = g; cx.fillRect(0, 0, L, L);
    if (ostatniKat !== kat) { var p = polePrzyKacie(kat); cienObraz = malujCien(p.f); woskObraz = malujWosk(p.f, .5, .25, [0, .55, .55]); ostatniKat = kat; }
    var u = kat - Math.round(kat), sxk = .28 + .72 * Math.abs(Math.cos(u * Math.PI));
    // cień: większy, nad świecą, migocze
    var R = L * .74 * mig;
    cx.save(); cx.translate(L / 2 + Math.sin(t * 7) * 2, L * .37); cx.scale(sxk, 1); cx.drawImage(cienObraz, -R / 2, -R / 2, R, R); cx.restore();
    // świeca
    var cw = 44; g = cx.createLinearGradient(sx - cw / 2, 0, sx + cw / 2, 0); g.addColorStop(0, '#d9cbb0'); g.addColorStop(.5, '#fff6e2'); g.addColorStop(1, '#bfae90');
    cx.fillStyle = g; cx.fillRect(sx - cw / 2, L * .9, cw, L * .12);
    var fy = L * .9 - 6, fh = 46 * mig;
    var fg = cx.createRadialGradient(sx, fy - 20, 2, sx, fy - 20, 120); fg.addColorStop(0, 'rgba(255,214,140,.55)'); fg.addColorStop(1, 'rgba(255,170,80,0)');
    cx.fillStyle = fg; cx.beginPath(); cx.arc(sx, fy - 20, 120, 0, 7); cx.fill();
    cx.fillStyle = '#fff1c4'; cx.beginPath(); cx.moveTo(sx, fy - fh); cx.quadraticCurveTo(sx + 14, fy - 10, sx, fy); cx.quadraticCurveTo(sx - 14, fy - 10, sx, fy - fh); cx.fill();
    // kawałek wosku trzymany przed świecą
    var r = L * .22;
    cx.save(); cx.translate(L / 2, L * .755); cx.scale(sxk, 1); cx.globalAlpha = .96; cx.drawImage(woskObraz, -r / 2, -r / 2, r, r); cx.restore();
  }

  // ---------- pętla ----------
  var ost = 0, petla = null;
  function klatka(ms) {
    var dt = Math.min(.05, (ms - (ost || ms)) / 1000); ost = ms; czas += dt;
    if (faza === 'lanie' && wsk.w) {
      postep = Math.min(1, postep + dt / 2.6);
      if (Math.random() < dt * 22) { // kapki i kręgi na wodzie
        var px_ = wsk.x + (Math.random() - .5) * 18, py_ = wsk.y + (Math.random() - .5) * 18;
        kropki.push({ x: px_, y: py_, r: 4 + Math.random() * 6, t: 0 }); if (Math.random() < .5) fale.push({ x: px_, y: py_, t: 0 });
        srodek.n++; var k = Math.min(.08, 1 / srodek.n); srodek.x += (px_ - srodek.x) * k; srodek.y += (py_ - srodek.y) * k;
        var dx = srodek.x - MX, dy = srodek.y - MY, dd = Math.hypot(dx, dy), mx = WR_ - L * .2; if (dd > mx) { srodek.x = MX + dx / dd * mx; srodek.y = MY + dy / dd * mx; }
        if (Math.random() < .25) S.szum(.25, .03, 5000);
      }
      if (postep >= 1) stygnij();
      podpis();
    }
    if (faza === 'stygnie') { chlod = Math.min(1, chlod + dt / 1.6); if (Math.random() < dt * 10) para.push({ x: srodek.x + (Math.random() - .5) * 160, y: srodek.y + (Math.random() - .5) * 140, r: 8 + Math.random() * 12, t: 0 }); if (chlod >= 1) gotowy(); }
    kropki.forEach(function (k) { k.t += dt; k.x += (srodek.x - k.x) * dt * 1.4; k.y += (srodek.y - k.y) * dt * 1.4; }); kropki = kropki.filter(function (k) { return k.t < 1.2; });
    fale.forEach(function (f) { f.t += dt; }); fale = fale.filter(function (f) { return f.t < 1.4; });
    para.forEach(function (p) { p.t += dt; p.y -= dt * 26; }); para = para.filter(function (p) { return p.t < 2.4; });
    if (faza === 'cien' || faza === 'wynik') {
      if (!ciag) { var d = katCel - kat; kat = Math.abs(d) < .002 ? katCel : kat + d * Math.min(1, dt * 9); }
      rysujSciane(czas);
      if (faza === 'cien') podpisCienia();
    } else rysujMise(czas);
    petla = requestAnimationFrame(klatka);
  }

  // ---------- sterowanie ----------
  function pozycja(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * L, y: (e.clientY - r.top) / r.height * L }; }
  function wWodzie(p) { var dx = p.x - MX, dy = p.y - MY, d = Math.hypot(dx, dy), m = WR_ - 20; if (d > m) { p.x = MX + dx / d * m; p.y = MY + dy / d * m; } return p; }
  cv.addEventListener('pointerdown', function (e) {
    if (faza === 'start' || faza === 'lanie') { var p = wWodzie(pozycja(e)); wsk.x = p.x; wsk.y = p.y; zacznij(); cv.setPointerCapture(e.pointerId); e.preventDefault(); }
    else if (faza === 'cien' || faza === 'wynik') { ciag = { x: e.clientX, k: kat }; cv.setPointerCapture(e.pointerId); }
  });
  cv.addEventListener('pointermove', function (e) {
    if (faza === 'start' || faza === 'lanie') { var p = wWodzie(pozycja(e)); wsk.x += (p.x - wsk.x) * .6; wsk.y += (p.y - wsk.y) * .6; }
    else if (ciag) { var r = cv.getBoundingClientRect(); kat = ciag.k - (e.clientX - ciag.x) / r.width * 2.2; }
  });
  function pusc() { if (faza === 'lanie') { wsk.w = false; podpis(); } if (ciag) { ciag = null; katCel = Math.round(kat); if (faza === 'wynik') { wybrana = ((katCel % 3) + 3) % 3; } } }
  cv.addEventListener('pointerup', pusc); cv.addEventListener('pointercancel', pusc); cv.addEventListener('lostpointercapture', pusc);
  // klawiatura: spacja leje, strzałki obracają
  cv.addEventListener('keydown', function (e) {
    if ((e.key === ' ' || e.key === 'Enter') && (faza === 'start' || faza === 'lanie')) { e.preventDefault(); if (!wsk.w) { wsk.x = MX + (Math.random() - .5) * 60; wsk.y = MY + (Math.random() - .5) * 60; zacznij(); } }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && faza === 'cien') { e.preventDefault(); obroc(e.key === 'ArrowLeft' ? -1 : 1); }
  });
  cv.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') pusc(); });

  function zacznij() { if (faza === 'start') { faza = 'lanie'; S.audio(); } wsk.w = true; podpis(); }
  function stygnij() { faza = 'stygnie'; wsk.w = false; S.szum(1.4, .07, 2600); podpis(); }
  function gotowy() {
    faza = 'gotowy';
    panel.innerHTML = '<p class="w-tekst">Wosk zastygł w wodzie. Teraz najciekawsze: obejrzyj jego cień.</p><button type="button" class="btn duzy" id="wyjmij">Wyjmij wosk i zapal świecę</button>';
    $('wyjmij').onclick = function () { faza = 'cien'; podp.classList.add('gora'); ostatniKat = null; panelCienia(); cv.focus({ preventScroll: true }); };
    podp.textContent = '';
  }
  function podpis() {
    if (faza === 'start') { podp.innerHTML = 'Dotknij wody i <b>przytrzymaj</b>, żeby lać wosk przez oczko klucza'; return; }
    if (faza === 'lanie') {
      podp.innerHTML = wsk.w ? 'Lej… możesz przesuwać klucz' : (postep > .5 ? 'Przytrzymaj, żeby dolać, albo zakończ' : 'Przytrzymaj dalej, wosku jeszcze mało');
      if (postep > .5 && !$('dosc')) { panel.innerHTML = '<button type="button" class="btn2" id="dosc">Wystarczy wosku</button>'; $('dosc').onclick = stygnij; }
      return;
    }
    if (faza === 'stygnie') { podp.textContent = 'Wosk stygnie i twardnieje…'; panel.innerHTML = ''; }
  }

  // ---------- cień i wybór ----------
  function panelCienia() {
    var h = '<p class="w-tekst">Obracaj wosk palcem w bok albo strzałkami. Każda strona rzuca inny cień. <b>Co widzisz?</b></p>' +
      '<div class="obrot"><button type="button" class="okr" id="wl" aria-label="Obróć w lewo">‹</button><button type="button" class="btn duzy" id="widze"></button><button type="button" class="okr" id="wp" aria-label="Obróć w prawo">›</button></div>' +
      '<details class="inne"><summary>Widzę coś innego</summary><div class="siatka">' +
      W.KSZTALTY.map(function (k, i) { return '<button type="button" data-k="' + i + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + W.svg(k.f) + '</svg>' + esc(k.n) + '</button>'; }).join('') + '</div></details>';
    panel.innerHTML = h;
    $('wl').onclick = function () { obroc(-1); }; $('wp').onclick = function () { obroc(1); };
    $('widze').onclick = function () { pokaz(figury[biezaca()], true); };
    panel.querySelector('.siatka').onclick = function (e) { var b = e.target.closest('button'); if (b) pokaz(W.KSZTALTY[+b.dataset.k], false); };
    podpisCienia(true);
  }
  function biezaca() { return ((Math.round(kat) % 3) + 3) % 3; }
  var ostPodp = -1;
  function podpisCienia(wymus) {
    var i = biezaca(); if (i === ostPodp && !wymus) return; ostPodp = i;
    var b = $('widze'); if (b) b.textContent = 'Widzę ' + figury[i].b;
    podp.innerHTML = 'Strona ' + (i + 1) + ' z 3 · obróć, żeby zobaczyć inaczej';
  }
  function obroc(k) { katCel = Math.round(katCel) + k; }

  function pokaz(k, zWosku) {
    faza = 'wynik'; podp.textContent = '';
    var inne = figury.filter(function (f) { return f !== k; }).slice(0, 2);
    var g = S.Gracze.aktualny();
    S.dopisz('wosk', k.n, k.k);
    var h = '<article class="karta wosk-wynik">' +
      (g ? '<p class="kto">' + esc(g) + '</p>' : '') +
      '<div class="w-glowa"><svg viewBox="0 0 100 100" aria-hidden="true">' + W.svg(k.f) + '</svg><div><p class="typ">Twój wosk' + (zWosku ? '' : ' (tak go widzisz)') + '</p><h2>' + esc(k.n) + '</h2><p class="kr">' + esc(k.k) + '</p></div></div>' +
      '<div class="pola"><div class="pole"><h3>Miłość</h3><p>' + esc(k.m) + '</p></div><div class="pole"><h3>Praca i pieniądze</h3><p>' + esc(k.p) + '</p></div></div>' +
      '<div class="rada"><b>Rada na nowy rok:</b> ' + esc(k.r) + '</div>' +
      '<p class="inne-strony">Z innych stron ten sam wosk przypominał ' + inne.map(function (f) { return '<b>' + esc(f.b) + '</b> (' + esc(f.k.charAt(0).toLowerCase() + f.k.slice(1, -1)) + ')'; }).join(' i ') + '. Dobre znaki z każdej strony możesz zabrać ze sobą.</p>' +
      '<div class="akcje"><button type="button" class="btn" id="znowu">' + (S.Gracze.lista().length > 1 ? 'Następna osoba leje wosk' : 'Lej wosk jeszcze raz') + '</button><button type="button" class="btn2" id="obraz">Zapisz obrazek</button><button type="button" class="btn2" id="wyslij">Wyślij znajomym</button></div>' +
      '<p class="mut small">Wosk ' + NAZWY_K[kolor] + '. Wszystkie znaczenia kształtów znajdziesz w <a href="znaczenie-ksztaltow-z-wosku.html">słowniku kształtów z wosku</a>.</p>' +
      S.dalej('wosk') + '</article>';
    wynik.innerHTML = h;
    panel.innerHTML = '<p class="w-tekst mut">Możesz dalej obracać wosk i oglądać cień.</p>';
    $('znowu').onclick = function () { if (S.Gracze.lista().length > 1) S.Gracze.nastepny(); wynik.innerHTML = ''; start(); cv.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'center' }); };
    $('obraz').onclick = function () {
      var c = malujCien(pola[biezaca()]);
      S.udostepnij(S.obrazek('wosk-' + k.id, (g ? g + ': ' : '') + k.n, [k.k, 'Rada: ' + k.r], function (x, Wd) {
        var gg = x.createRadialGradient(Wd / 2, 1100, 30, Wd / 2, 700, 900); gg.addColorStop(0, '#8a5524'); gg.addColorStop(1, '#1a0f0a00'); x.fillStyle = gg; x.fillRect(40, 40, Wd - 80, 920);
        x.globalAlpha = .95; x.drawImage(c, Wd / 2 - 420, 80, 840, 840);
      }), 'Mój wosk: ' + k.n + '. ' + k.k);
    };
    $('wyslij').onclick = function () { S.wyslijLink('Lanie wosku: wyszedł mi kształt „' + k.n.toLowerCase() + '”. ' + k.k + ' Sprawdź, co wyjdzie tobie:'); };
    setTimeout(function () { wynik.scrollIntoView({ behavior: S.ruchMniej ? 'auto' : 'smooth', block: 'start' }); }, 60);
  }

  // ---------- start ----------
  function start() {
    nowyWosk(); faza = 'start'; podp.classList.remove('gora'); wsk.w = false; wsk.x = MX + 40; wsk.y = MY - 60;
    var h = '<div class="kolory" role="radiogroup" aria-label="Kolor wosku">' + Object.keys(KOLORY).map(function (k) {
      return '<button type="button" role="radio" aria-checked="' + (k === kolor) + '" data-k="' + k + '" style="--c:rgb(' + KOLORY[k] + ')"><i></i>' + NAZWY_K[k] + '</button>';
    }).join('') + '</div>';
    var g = S.Gracze.aktualny();
    panel.innerHTML = (g ? '<p class="w-tekst">Leje: <b>' + esc(g) + '</b></p>' : '') + h;
    panel.querySelector('.kolory').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; kolor = b.dataset.k; S.zapisz('wrozby.wosk.kolor', kolor); panel.querySelectorAll('.kolory button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); };
    podpis();
  }
  S.Gracze.zmiana(function () { if (faza === 'start') start(); });
  window.addEventListener('resize', rozmiar); rozmiar();
  start();
  petla = requestAnimationFrame(klatka);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(petla); petla = null; } else if (!petla) { ost = 0; petla = requestAnimationFrame(klatka); } });
})();
