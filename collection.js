/* Shark Bike - listagem: pilula de desconto sobre a foto, lida do percentual cadastrado na Nuvemshop. */
(function () {
  var d = document;
  if (!/template-(category|search|home)/.test(d.body.className)) return;
  function apply() {
    d.querySelectorAll('.js-item-product').forEach(function (it) {
      var box = it.querySelector('.labels-absolute');
      if (!box) {
        var im = it.querySelector('.js-item-image-padding');
        if (!im) return;
        box = d.createElement('div');
        box.className = 'labels labels-absolute';
        im.appendChild(box);
      }
      var old = box.querySelector('.sb-disc');
      var lab = it.querySelector('.item-price-container .js-offer-label');
      var pc = it.querySelector('.item-price-container .js-offer-percentage');
      var n = pc ? parseInt(pc.textContent, 10) : 0;
      var show = lab && lab.style.display !== 'none' && n > 0;
      if (!show) { if (old) old.remove(); return; }
      var t = '-' + n + '% OFF';
      if (old) { if (old.textContent !== t) old.textContent = t; return; }
      var p = d.createElement('div');
      p.className = 'label sb-disc';
      p.textContent = t;
      box.insertBefore(p, box.firstChild);
    });
  }
  apply();
  var tb = d.querySelector('.js-product-table, .js-products-best-seller-grid');
  if (tb && window.MutationObserver) {
    new MutationObserver(apply).observe(tb.parentElement || tb, { childList: true, subtree: true });
  }
})();

/* Shark Bike - cards: linha unica "tensao (V) · capacidade (Ah)" lida AUTOMATICAMENTE da descricao de cada produto (Voltagem / Capacidade da bateria). Produto novo aparece sozinho. */
(function () {
  var d = document;
  if (!/template-(home|category|search)/.test(d.body.className)) return;
  var TTL = 30 * 60 * 1000, mem = {}, pend = {};
  function clean(x) { return String(x || '').replace(/\s*\(.*$/, '').replace(/[.;]$/, '').trim(); }
  function fromStatic(id) {
    var M = window.SB_MODELS; if (!M) return '';
    var arr = Array.isArray(M) ? M : Object.keys(M).map(function (k) { return M[k]; });
    for (var i = 0; i < arr.length; i++) if (arr[i] && String(arr[i].id) === id) return [clean(arr[i].voltagem), clean(arr[i].bateria)].filter(Boolean).join(' · ');
    return '';
  }
  function parse(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var de = doc.querySelector('[data-store^="product-description"]'); if (!de) return '';
    var h = de.innerHTML.replace(/<\s*(br|\/p|\/li|\/div|\/h[1-6])[^>]*>/gi, '\n');
    var ln = new DOMParser().parseFromString(h, 'text/html').body.textContent.split('\n').map(function (x) { return x.trim(); });
    function g(label) {
      var re = new RegExp('^[\u2022*\\-\\s]*' + label + '\\s*:\\s*(.+)$', 'i');
      for (var i = 0; i < ln.length; i++) { var m = ln[i].match(re); if (m) return clean(m[1]); }
      return '';
    }
    return [g('Voltagem'), g('Capacidade da bateria')].filter(Boolean).join(' \u00b7 ');
  }
  function cached(id) {
    if (mem[id] !== undefined) return mem[id];
    try { var o = JSON.parse(sessionStorage.getItem('sbspec_' + id) || 'null'); if (o && Date.now() - o.t < TTL) { mem[id] = o.v; return o.v; } } catch (e) {}
    return undefined;
  }
  function put(id, v) { mem[id] = v; try { sessionStorage.setItem('sbspec_' + id, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} }
  function show(n, t) {
    if (!t) return;
    var s = n.querySelector('.sb-spec');
    if (!s) { s = d.createElement('span'); s.className = 'sb-spec'; n.appendChild(s); }
    if (s.textContent !== t) s.textContent = t;
  }
  function run() {
    d.querySelectorAll('.js-item-name[data-store^="product-item-name-"]').forEach(function (n) {
      var id = n.getAttribute('data-store').replace('product-item-name-', '');
      var c = cached(id);
      if (c !== undefined) { show(n, c || fromStatic(id)); return; }
      if (!n.querySelector('.sb-spec')) show(n, fromStatic(id));
      if (pend[id]) return; pend[id] = 1;
      var a = n.closest('a[href]') || (n.closest('.js-item-product') || d).querySelector('a[href]');
      if (!a) { delete pend[id]; return; }
      fetch(a.getAttribute('href'), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
        var v = h ? parse(h) : ''; put(id, v); delete pend[id]; run();
      }).catch(function () { delete pend[id]; });
    });
  }
  var tries = 0;
  (function loop() { run(); if (++tries < 10) setTimeout(loop, 500); })();
  d.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  var tb = d.querySelector('.js-product-table, .js-products-best-seller-grid');
  if (tb && window.MutationObserver) new MutationObserver(function () { run(); }).observe(tb.parentElement || tb, { childList: true, subtree: true });
})();

/* Shark Bike - comparador: valores simples (sem parenteses e sem complementos). Ex.: "30 Ah", "ate 100 km". */
(function () {
  var d = document;
  if (!/template-home/.test(d.body.className)) return;
  function clean(root) {
    var w = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var s = t.nodeValue, o = s;
      s = s.replace(/\s*\([^)]*\)/g, '').replace(/\s+com\s+as\s+duas\s+baterias(\s+carregadas)?/i, '');
      if (s !== o && s.trim()) t.nodeValue = s;
    });
  }
  function norm(term, s) {
    var t = s.trim(); if (!t) return s;
    if (/freio/i.test(term)) { if (/hidr/i.test(t)) return 'Disco hidráulico'; if (/mec/i.test(t)) return 'Disco mecânico'; if (/disco/i.test(t)) return 'Disco'; return s; }
    if (/roda/i.test(term)) {
      var m = t.match(/dianteira\s+aro\s+(\d+).*traseira\s+aro\s+(\d+)/i);
      if (m) return m[1] + '″ dianteira / ' + m[2] + '″ traseira';
      var a = t.match(/aro\s*(\d+)/i); if (a) return a[1] + '″';
      return t.replace(/(\d+)\s*(?:"|'')/g, '$1″');
    }
    if (/autonom/i.test(term)) {
      var nums = (t.match(/\d+(?:[.,]\d+)?/g) || []).map(function (x) { return parseFloat(x.replace(',', '.')); });
      if (nums.length) { var mx = Math.max.apply(null, nums); return 'até ' + String(mx).replace('.', ',') + ' km'; }
      return s;
    }
    if (/suspens/i.test(term)) return t.charAt(0).toUpperCase() + t.slice(1);
    return s;
  }
  function run() {
    var c = d.getElementById('shark-comparador'); if (!c) return;
    clean(c.querySelector('.sbc-specs') || c);
    [].slice.call(c.querySelectorAll('.sbc-row')).forEach(function (r) {
      var te = r.querySelector('.sbc-term');
      if (te) {
        if (!te.getAttribute('data-full')) te.setAttribute('data-full', te.textContent);
        var full = te.getAttribute('data-full'), sh = full;
        if (window.innerWidth < 768) {
          var SH = [[/pot.ncia nominal/i, 'Pot. nominal'], [/pot.ncia de pico/i, 'Pot. de pico'], [/capacidade da bateria/i, 'Bateria'], [/autonomia/i, 'Autonomia'], [/capacidade de carga/i, 'Carga']];
          SH.forEach(function (x) { if (x[0].test(full)) sh = x[1]; });
        }
        if (te.textContent !== sh) te.textContent = sh;
      }
      var term = (te && te.getAttribute('data-full')) || '';
      if (!/freio|roda|suspens|autonom/i.test(term)) return;
      var w = d.createTreeWalker(r.querySelector('.sbc-values') || r, NodeFilter.SHOW_TEXT), n, list = [];
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (tn) { if (tn.parentNode && tn.parentNode.closest && tn.parentNode.closest('.sbc-sr')) return; var v = norm(term, tn.nodeValue); if (v !== tn.nodeValue) tn.nodeValue = v; });
    });
  }
  var tries = 0;
  (function loop() { run(); if (++tries < 12) setTimeout(loop, 500); })();
  var busy = false;
  if (window.MutationObserver) {
    new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { run(); busy = false; }, 60); }).observe(d.body, { childList: true, subtree: true, characterData: true });
  }
  d.addEventListener('change', function () { setTimeout(run, 150); setTimeout(run, 600); });
})();
