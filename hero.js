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

/* Shark - banner de video no topo da home (so celular; no desktop segue o banner atual) */
(function () {
  var A = 'https://sggroupejv.github.io/sharkbike-assets/video/';
  function run() {
    var d = document;
    if (!/template-home/.test(d.body.className)) return;
    if (d.querySelector('.sb-vhero')) { [].slice.call(d.querySelectorAll('.js-textbanner .textbanner-text')).forEach(function (e) { if (/caminho\s+é\s+seu/i.test(e.textContent)) { var tbn = e.closest('.js-textbanner'); if (tbn) tbn.classList.add('sb-vh-hide'); } }); return; }
    var mod = d.querySelector('.js-home-module');
    var hit = mod ? [].slice.call(mod.querySelectorAll('.js-textbanner .textbanner-text')).filter(function (e) { return /caminho\s+é\s+seu/i.test(e.textContent); })[0] : null;
    if (!hit) return;
    var old = hit.closest('.js-banner-container') || hit.closest('.js-textbanner');
    if (!old || !old.parentNode) return;
    if (!d.getElementById('sb-anton')) { var l = d.createElement('link'); l.id = 'sb-anton'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Anton&display=swap'; d.head.appendChild(l); }
    var wa = function (t) { return 'https://wa.me/5511939184023?text=' + encodeURIComponent(t); };
    var s = d.createElement('section');
    s.className = 'sb-vhero';
    s.setAttribute('aria-label', 'Shark Bike');
    s.innerHTML = '<video class="sb-vhero-v" autoplay muted loop playsinline preload="metadata" poster="' + (window.matchMedia && matchMedia('(min-width: 768px)').matches ? A + 'hero-desktop-poster.jpg' : A + 'hero-poster.jpg') + '" aria-hidden="true"><source media="(min-width: 768px)" src="' + A + 'hero-desktop.mp4" type="video/mp4"><source src="' + A + 'hero-mobile-lento.mp4" type="video/mp4"></video>' +
      '<div class="sb-vhero-shade"></div>' +
      '<div class="sb-vhero-in"><p class="sb-vhero-k">Mobilidade 100% elétrica</p>' +
      '<h2 class="sb-vhero-h">O futuro é<span>elétrico.</span></h2>' +
      '<p class="sb-vhero-p">Garantia de 12 meses, peças à pronta entrega e suporte 24/7.</p>' +
      '<div class="sb-vhero-b"><a class="sb-vhero-b1" href="' + wa('Olá, Shark Bike! Gostaria de falar com a equipe.') + '" target="_blank" rel="noopener">Fale com a gente<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>';
    var sec = hit.closest('.section-home') || old;
    old.classList.add('sb-vh-old');
    [].slice.call(d.querySelectorAll('.js-textbanner .textbanner-text')).forEach(function (e) { if (/caminho\s+é\s+seu/i.test(e.textContent)) { var tbn = e.closest('.js-textbanner'); if (tbn) tbn.classList.add('sb-vh-hide'); } });
    sec.parentNode.insertBefore(s, sec);
    /* desktop: ocupa a largura toda (anula o recuo lateral do container da home) */
    (function () {
      var mq = window.matchMedia ? matchMedia('(min-width: 768px)') : null;
      function bleed() {
        var p = s.parentNode; if (!p) return;
        if (!mq || !mq.matches) { s.style.width = ''; s.style.marginLeft = ''; s.style.marginRight = ''; return; }
        var c = getComputedStyle(p), l = parseFloat(c.paddingLeft) || 0, r = parseFloat(c.paddingRight) || 0;
        s.style.marginLeft = (-l) + 'px'; s.style.marginRight = (-r) + 'px'; s.style.width = 'calc(100% + ' + (l + r) + 'px)';
      }
      bleed(); window.addEventListener('resize', bleed); window.addEventListener('load', bleed);
      d.body.classList.add('sb-hero-ov');
      function adh() { var a = d.querySelector('.js-adbar'); d.documentElement.style.setProperty('--sb-adh', (a ? a.offsetHeight : 0) + 'px'); }
      adh(); window.addEventListener('resize', adh); window.addEventListener('load', adh); setTimeout(adh, 800);
    })();
    var v = s.querySelector('video');
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); } else { var p = v.play(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
    /* Safari/iPhone: modo de pouca energia ou "reduzir movimento" bloqueiam o autoplay -> botao de play toca o video com um toque */
    (function () {
      var btn = null;
      function mk() {
        if (btn || !v.paused) return;
        btn = d.createElement('button');
        btn.type = 'button'; btn.className = 'sb-vhero-play'; btn.setAttribute('aria-label', 'Reproduzir video');
        btn.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff"/></svg>';
        btn.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); v.muted = true; var q = v.play(); if (q && q.catch) q.catch(function () {}); });
        s.appendChild(btn);
      }
      v.addEventListener('playing', function () { if (btn) { btn.remove(); btn = null; } });
      v.addEventListener('pause', function () { setTimeout(mk, 200); });
      setTimeout(mk, 1500); setTimeout(mk, 3500);
      ['touchstart', 'scroll'].forEach(function (ev) { window.addEventListener(ev, function () { if (v.paused && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } }, { passive: true, once: true }); });
    })();
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  setTimeout(run, 600);
})();

/* Shark - remove da home o banner "VIPCOO H3 · Depois da porteira." */
(function () {
  function run() {
    if (!/template-home/.test(document.body.className)) return;
    [].slice.call(document.querySelectorAll('.template-home .js-section-banner-home')).forEach(function (s) {
      var hs = [].slice.call(s.querySelectorAll('h3')).map(function (h) { return h.textContent.trim(); }).filter(Boolean);
      if (hs.length && hs.every(function (t) { return /Depois da porteira/i.test(t); })) s.classList.add('sb-gone');
    });
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  setTimeout(run, 800);
})();

/* Shark - faixa Suporte/Garantia/Entrega: remove o swiper (que travava o arraste) e usa rolagem nativa */
(function () {
  function run() {
    if (!/template-home/.test(document.body.className)) return;
    [].slice.call(document.querySelectorAll('.template-home .js-swiper-banners-news')).forEach(function (c) {
      if (c.swiper && c.swiper.destroy) { try { c.swiper.destroy(true, true); } catch (e) {} }
      c.style.overflowX = 'auto'; c.style.webkitOverflowScrolling = 'touch';
    });
  }
  run();
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  [500, 1200, 2500].forEach(function (t) { setTimeout(run, t); });
})();
