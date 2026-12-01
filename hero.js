/* Shark Bike - home: botoes de contato no banner do topo */
(function init(n) {
  var d = document;
  if (!/template-home/.test(d.body.className)) return;
  var mod = d.querySelector('.js-home-module');
  var list = mod ? Array.prototype.filter.call(mod.querySelectorAll('.js-textbanner .textbanner-text'), function (e) { return /caminho\s+é\s+seu/i.test(e.textContent); }) : [];
  if (!list.length) { if ((n || 0) < 30) setTimeout(function () { init((n || 0) + 1); }, 250); return; }
  Array.prototype.forEach.call(list, function (m) {
    if (m.querySelector('.sb-hero-cta')) return;
    var w = d.createElement('div');
    w.className = 'sb-hero-cta';
    w.innerHTML = '<a class="sb-hero-btn sb-hero-btn-main" href="https://wa.me/5511939184023?text=Ol%C3%A1%2C%20Shark%20Bike!%20Quero%20conhecer%20os%20modelos." target="_blank" rel="noopener">Falar no WhatsApp</a>' +
      '<a class="sb-hero-btn sb-hero-btn-alt" href="/quem-somos/">Conheça a Shark Bike</a>';
    m.appendChild(w);
  });
})();

/* Shark - faixa de categorias da home: Off-road / Scooter / E-bike (fotos novas) + escala de teste (?sbcat=100|90|80) */
(function () {
  var B = 'https://sggroupejv.github.io/sharkbike-assets/brand/cat/';
  var CATS = [{ t: 'Off-road', i: 'offroad.jpg', u: '/motos-eletricas/' }, { t: 'Scooter', i: 'scooter.jpg', u: '/scooters-eletricas/' }, { t: 'E-bike', i: 'ebike.jpg', u: '/e-bikes/' }];
  function run() {
    var secs = [].slice.call(document.querySelectorAll('.template-home .js-section-banner-home'));
    var sec = null;
    secs.forEach(function (s) {
      if (sec) return;
      var tx = [].slice.call(s.querySelectorAll('.js-textbanner-text h3')).map(function (h) { return h.textContent.trim(); });
      if (tx.some(function (x) { return /^(GT73 Pro|GT54 Pro|VIPCOO G3|Off-road|Scooter|E-bike)$/i.test(x); })) sec = s;
    });
    if (!sec || sec.getAttribute('data-sbcat')) return;
    sec.setAttribute('data-sbcat', '1');
    sec.classList.add('sb-cat');
    var m = (location.search.match(/[?&]sbcat=(\d+)/) || [])[1];
    sec.classList.add('sb-cat-' + (m === '100' || m === '90' ? m : '80'));
    var cards = [].slice.call(sec.querySelectorAll('.js-banner')).filter(function (b) { return b.querySelector('.js-textbanner-text h3'); });
    cards.slice(0, 3).forEach(function (b, k) {
      var c = CATS[k], h = b.querySelector('.js-textbanner-text h3'), im = b.querySelector('img');
      h.textContent = c.t;
      var tb = b.querySelector('.js-textbanner');
      if (tb && !b.querySelector('a[href]')) {
        var a = document.createElement('a'); a.href = c.u; a.className = 'sb-cat-link'; a.setAttribute('aria-label', c.t);
        tb.parentNode.insertBefore(a, tb); a.appendChild(tb);
      }
      if (im) {
        im.removeAttribute('data-srcset'); im.removeAttribute('srcset'); im.removeAttribute('data-sizes');
        im.className = (im.className || '').replace(/\blazy\w*/g, '').trim();
        im.src = B + c.i; im.alt = c.t; im.width = 1000; im.height = 750; im.style.opacity = '1';
      }
    });
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
