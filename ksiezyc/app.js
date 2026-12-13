/* Kalendarz księżycowy – odświeżanie na żywo w przeglądarce (dziś, najbliższe fazy, najlepsze dni, kalendarz miesiąca). */
(function () {
  'use strict';
  const K = window.KS; if (!K) return;
  const R = document.body.dataset.r || '';
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const KEY = 'ksiezyc.miasto';
  let miasto = 'Warszawa';
  try { miasto = localStorage.getItem(KEY) || 'Warszawa'; } catch (e) { /* prywatny tryb */ }
  const now = Date.now();
  const [y, m, d] = K.dzisiaj(now);
  const cap = s => s[0].toUpperCase() + s.slice(1);

  function renderDzis() {
    for (const el of $$('[data-ks="dzis"]')) el.innerHTML = K.szczegoly(K.dzien(y, m, d, miasto), { dzis: true, linki: true, r: R });
  }
  for (const s of $$('[data-ks="miasto"]')) {
    s.value = miasto;
    s.addEventListener('change', () => { miasto = s.value; try { localStorage.setItem(KEY, miasto); } catch (e) { /* */ } renderDzis(); });
  }
  renderDzis();

  for (const el of $$('[data-ks="next"]')) {
    el.innerHTML = K.nastepne(now, 4).map(n => {
      const p = K.lok(n.ms); const h = (n.ms - now) / 36e5;
      const za = h < 24 ? `za ${Math.max(1, Math.round(h))} godz.` : `za ${Math.ceil(h / 24)} ${Math.ceil(h / 24) === 1 ? 'dzień' : 'dni'}`;
      return `<a class="nx" href="${R}${K.urlMies(p.y, p.m)}#d${p.d}" style="text-decoration:none">${K.ikona(K.QK[n.q], 36)}<b>${K.QN[n.q]}</b><span><em>${p.d} ${K.MG[p.m - 1]}</em>, ${K.hhmm(n.ms)} · ${za}</span></a>`;
    }).join('');
  }

  const okno = K.zakres(y, m, d, 45);
  for (const el of $$('[data-ks="best"]')) {
    const one = (k, ile) => { const b = K.najlepsze(okno, k, ile); return b.length ? b.map(x => K.chipDzien(x, k)).join('') : '<span class="mut">Brak wyraźnie dobrych dni w tym okresie.</span>'; };
    if (el.dataset.kat) el.innerHTML = one(el.dataset.kat, +el.dataset.ile || 8);
    else el.innerHTML = ['wlosy', 'ogrod', 'sprawy', 'cialo'].map(k => `<div><h3><a href="${R}${K.KAT[k].url}">${K.KAT[k].ik} ${K.KAT[k].n} →</a></h3><div class="chips">${one(k, 8)}</div></div>`).join('');
  }

  for (const el of $$('[data-ks="werdykt"]')) {
    const k = el.dataset.kat, x = K.dzien(y, m, d), t = K.dzien(...K.plus(y, m, d, 1));
    const o = K.OC[x.o[k]], o2 = K.OC[t.o[k]], T = K.TYP[K.ZN[x.z].el];
    const txt = { wlosy: K.opisWlosy(x.f, x.z, x.o), ogrod: K.opisOgrod(x.f, x.z, x.ev), sprawy: K.opisSprawy(x.f, x.z, x.ev), cialo: K.opisCialo(x.f, x.z) }[k];
    el.innerHTML = `<div class="dz"><div class="dzh">${K.duzy(x.kat, K.FAZY[x.f].n)}<div>
<p class="kiedy">Dziś, ${K.fdw(x)} · ${K.FAZY[x.f].n} · Księżyc <span class="zn">${K.SYM(x.z)}</span> ${K.ZN[x.z].w}</p>
<h2 class="faza">${K.KAT[k].n}: ${o.n}</h2>
<ul class="facts"><li><i class="oc ${o.c}">${o.s}</i> dziś <b>${o.n}</b></li><li><i class="oc ${o2.c}">${o2.s}</i> jutro <b>${o2.n}</b></li>${k === 'ogrod' ? `<li>${T.ik} <b>${T.n.toLowerCase()}</b></li><li>${x.ev.wzn ? 'wznoszący' : 'opadający'}</li>` : ''}</ul>
<p class="kr">${txt}</p></div></div></div>`;
  }

  // kalendarz miesiąca
  for (const sec of $$('[data-ks="kal"]')) {
    let cy = y, cm = m, f = sec.dataset.f || '', sel = null;
    const g = sec.querySelector('[data-k="g"]'), t = sec.querySelector('[data-k="t"]'), sd = sec.querySelector('[data-k="sel"]');
    const draw = () => {
      const M = K.miesiac(cy, cm);
      g.innerHTML = K.siatka(M, { dzis: [y, m, d] });
      t.textContent = `${cap(K.MN[cm - 1])} ${cy}`;
      const cal = g.querySelector('.cal');
      if (f) {
        cal.dataset.f = f;
        for (const b of $$('.c', cal)) { const v = +b.dataset[f]; b.classList.add(v === 2 ? 'h2' : v === 1 ? 'h1' : v < 0 ? 'hx' : 'h0'); if (v === 2) b.insertAdjacentHTML('beforeend', '<span class="hb">★</span>'); }
      }
      for (const b of $$('.c', cal)) b.addEventListener('click', () => pick(+b.dataset.d, true));
      for (const b of $$('[data-fl]', sec)) b.setAttribute('aria-pressed', String(b.dataset.fl === f));
      if (sel && sel[0] === cy && sel[1] === cm) mark(sel[2]);
    };
    const mark = dd => { for (const b of $$('.c', g)) b.classList.toggle('sel', +b.dataset.d === dd); };
    const pick = (dd, scroll) => {
      sel = [cy, cm, dd]; mark(dd);
      sd.innerHTML = K.szczegoly(K.dzien(cy, cm, dd, miasto), { linki: true, r: R }) + `<p class="small"><a href="${R}${K.urlMies(cy, cm)}#d${dd}">Ten dzień na stronie miesiąca →</a></p>`;
      if (scroll) sd.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    sec.addEventListener('click', e => {
      const a = e.target.closest('.ar'); if (a) { cm += +a.dataset.k; if (cm < 1) { cm = 12; cy--; } if (cm > 12) { cm = 1; cy++; } draw(); return; }
      const fb = e.target.closest('[data-fl]'); if (fb) { f = fb.dataset.fl; draw(); }
    });
    document.addEventListener('click', e => {
      const c = e.target.closest('[data-go]'); if (!c) return; e.preventDefault();
      const [a, b, dd] = c.dataset.go.split('-').map(Number); cy = a; cm = b; draw(); pick(dd, true);
    });
    draw();
  }

  // strona miesiąca: zaznacz dzisiejszy dzień i otwórz dzień z adresu (#d12)
  const lr = $$('.lr');
  if (lr.length) {
    const path = location.pathname;
    if (path.endsWith(`${y}/${K.MSLUG[m - 1]}.html`)) { const r = document.getElementById('d' + d); if (r) { r.classList.add('t'); if (!location.hash) r.open = true; } }
    const openHash = () => { const r = location.hash && document.getElementById(location.hash.slice(1)); if (r && r.tagName === 'DETAILS') r.open = true; };
    window.addEventListener('hashchange', openHash); openHash();
  }
})();
