// Horoskop dzienny: zapamiętany znak (tylko w tej przeglądarce) i szukanie znaku po dacie urodzenia.
(function () {
  var KEY = 'horoskop.znak';
  var ID = ['baran', 'byk', 'bliznieta', 'rak', 'lew', 'panna', 'waga', 'skorpion', 'strzelec', 'koziorozec', 'wodnik', 'ryby'];
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }

  // strona znaku: przycisk „To mój znak”; przy pierwszej wizycie znak zapamiętuje się sam
  var b = document.querySelector('.moj');
  if (b) {
    var id = b.getAttribute('data-znak');
    if (!get()) set(id);
    var pokaz = function () { var on = get() === id; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '★ Twój znak, otwiera się od razu' : '☆ To mój znak'; };
    b.addEventListener('click', function () { set(get() === id ? null : id); pokaz(); });
    pokaz();
  }

  // strona główna: twój znak na samej górze
  var slot = document.getElementById('twoj');
  function twoj() {
    if (!slot) return;
    var z = get(), karta = z && document.getElementById('z-' + z);
    slot.innerHTML = '';
    document.querySelectorAll('.zk.ty').forEach(function (e) { e.classList.remove('ty'); });
    if (!karta) return;
    var lab = document.createElement('p'); lab.className = 'lab';
    lab.innerHTML = 'TWÓJ ZNAK <button type="button">zmień</button>';
    lab.querySelector('button').onclick = function () { set(null); twoj(); document.getElementById('zd').focus(); };
    var k = karta.cloneNode(true); k.removeAttribute('id'); k.classList.add('ty');
    slot.appendChild(lab); slot.appendChild(k);
    karta.classList.add('ty');
  }
  twoj();

  // znak z daty urodzenia
  var zd = document.getElementById('zd'), zm = document.getElementById('zm');
  if (zd && zm) {
    var GR = [[1, 20, 10], [2, 19, 11], [3, 21, 0], [4, 20, 1], [5, 21, 2], [6, 21, 3], [7, 23, 4], [8, 23, 5], [9, 23, 6], [10, 23, 7], [11, 22, 8], [12, 22, 9]];
    var go = function () {
      var d = +zd.value, m = +zm.value; if (!d || !m) return;
      var g = GR[m - 1], s = d >= g[1] ? g[2] : (g[2] + 11) % 12;
      set(ID[s]);
      var a = document.getElementById('z-' + ID[s]);
      location.href = a ? a.getAttribute('href') : ID[s] + '/';
    };
    zd.addEventListener('change', go); zm.addEventListener('change', go);
  }
})();
