/* Shark Bike - barra de anuncios acima do cabecalho */
(function () {
  function mv() {
    var a = document.querySelector('section.js-adbar');
    var h = document.querySelector('header.js-head-main');
    if (!a || !h || a.parentNode !== h.parentNode) return;
    if (a.compareDocumentPosition(h) & 4) return;
    h.parentNode.insertBefore(a, h);
    document.body.classList.add('sb-adtop');
  }
  mv();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mv);
  window.addEventListener('load', mv);
})();

/* Shark - nova marca: favicon, icones e logos (rascunho) */
(function () {
  var B = 'https://sggroupejv.github.io/sharkbike-assets/brand/';
  function ico() {
    var h = document.head;
    [].slice.call(h.querySelectorAll('link[rel*="icon"]')).forEach(function (l) { l.parentNode.removeChild(l); });
    [['icon', 'image/png', B + 'favicon-32.png', '32x32'], ['icon', 'image/png', B + 'favicon-192.png', '192x192'], ['shortcut icon', 'image/x-icon', B + 'favicon.ico', ''], ['apple-touch-icon', '', B + 'apple-touch-icon.png', '180x180']].forEach(function (a) {
      var l = document.createElement('link'); l.rel = a[0]; if (a[1]) l.type = a[1]; if (a[3]) l.setAttribute('sizes', a[3]); l.href = a[2]; h.appendChild(l);
    });
    var tc = h.querySelector('meta[name="theme-color"]');
    if (!tc) { tc = document.createElement('meta'); tc.name = 'theme-color'; h.appendChild(tc); }
    tc.content = '#0B0C0D';
  }
  function logos() {
    [].slice.call(document.querySelectorAll('header img.logo-img, footer img.logo-img, .sb-ft-logo img')).forEach(function (i) {
      if (i.getAttribute('data-sb') === '1') return;
      i.setAttribute('data-sb', '1'); i.removeAttribute('srcset'); i.removeAttribute('width'); i.removeAttribute('height');
      i.src = B + 'logo-horizontal-escuro.png'; i.alt = 'Shark Bike';
    });
  }
  ico(); logos();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', logos);
  window.addEventListener('load', logos);
})();
/* Rodape: copyright da Shark Global Group (o tema gera "Copyright <nome da loja> - CNPJ - ano") */
(function () {
  function fix() {
    var f = document.querySelector('footer'); if (!f) return;
    var w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (/Copyright\s+Shark Bike/i.test(n.nodeValue)) {
        n.nodeValue = n.nodeValue.replace(/Copyright\s+Shark Bike\s*-\s*57426936000104\s*-\s*(\d{4})\./i, 'Copyright Shark Global Group - CNPJ 57.426.936/0001-04 - $1.');
      }
    }
  }
  fix();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  setTimeout(fix, 800);
})();
/* JSON-LD: Organization = Shark Global Group, marca = Shark Bike */
(function () {
  function ld() {
    [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function (s) {
      try {
        var j = JSON.parse(s.textContent);
        if (j && j['@type'] === 'Organization' && j.name !== 'Shark Global Group') {
          j.name = 'Shark Global Group'; j.legalName = 'Shark Global Group'; j.taxID = '57.426.936/0001-04';
          j.brand = { '@type': 'Brand', name: 'Shark Bike' };
          j.address = { '@type': 'PostalAddress', streetAddress: 'Rua dos Meninos, 205', addressLocality: 'São Bernardo do Campo', addressRegion: 'SP', addressNeighborhood: 'Rudge Ramos', addressCountry: 'BR' };
          s.textContent = JSON.stringify(j);
        }
      } catch (e) {}
    });
  }
  ld();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ld);
})();
/* Pagina /contato/ -> "Fale conosco" */
(function () {
  if (!/^\/contato\/?$/.test(location.pathname)) return;
  var done = false;
  function go() {
    if (done) return;
    var h = document.querySelector('.page-header h1, h1'); if (!h) return;
    var form = document.querySelector('form.js-winnie-pooh-form, form[action*="winnie-pooh"]'); if (!form) return;
    done = true;
    h.textContent = 'Fale conosco';
    document.title = 'Fale conosco | Shark Bike';
    [].slice.call(document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]')).forEach(function (m) { m.setAttribute('content', 'Fale conosco | Shark Bike'); });
    [].slice.call(document.querySelectorAll('.breadcrumbs a, .breadcrumbs span, nav[aria-label] span')).forEach(function (e) { if (e.children.length === 0 && /^\s*Contato\s*$/.test(e.textContent)) e.textContent = 'Fale conosco'; });
    // frase abaixo do titulo
    if (!document.querySelector('.sb-contact-lead')) {
      var p = document.createElement('p'); p.className = 'sb-contact-lead';
      p.innerHTML = 'Prefere escrever? Envie sua mensagem e respondemos por e-mail. Para atendimento imediato, <a href="https://wa.me/5511939184023" target="_blank" rel="noopener">use o WhatsApp</a>.';
      h.parentNode.insertBefore(p, h.nextSibling);
    }
    // remove a lista lateral (numero cru + mailto); formulario vira o elemento principal
    [].slice.call(document.querySelectorAll('a.contact-link')).forEach(function (a) { var ul = a.closest('ul'); if (ul) ul.style.display = 'none'; var col = ul && ul.parentElement; if (col && !col.contains(form)) col.classList.add('sb-contact-side'); });
    // e-mail como texto secundario abaixo do formulario
    if (!document.querySelector('.sb-contact-mail')) {
      var s = document.createElement('p'); s.className = 'sb-contact-mail'; s.textContent = 'E-mail: contato@sharkbike.com.br';
      form.parentNode.insertBefore(s, form.nextSibling);
    }
    var st = document.createElement('style');
    st.textContent = '.sb-contact-lead{max-width:560px;margin:14px 0 0;font-size:16px;line-height:1.5;color:#4d524f}.sb-contact-lead a{color:#008F85;text-decoration:underline}.sb-contact-mail{margin:18px 0 0;font-size:14px;color:#6b716d}.sb-contact-side{display:none!important}form.js-winnie-pooh-form{max-width:560px}';
    document.head.appendChild(st);
  }
  go();
  document.addEventListener('DOMContentLoaded', go);
  window.addEventListener('load', go);
  setTimeout(go, 600);
})();
/* Menu: rotulo "Contato" -> "Fale conosco" (link /contato/) */
(function () {
  function lbl() {
    [].slice.call(document.querySelectorAll('header a[href$="/contato/"], nav a[href$="/contato/"], .js-nav-list a[href$="/contato/"]')).forEach(function (a) {
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) { if (/^\s*Contato\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace('Contato', 'Fale conosco'); }
    });
  }
  lbl();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lbl);
  window.addEventListener('load', lbl);
  setTimeout(lbl, 700);
})();
/* Menu suspenso do celular: secoes que abrem (versao preta) */
(function () {
  var WA = 'https://wa.me/5511939184023';
  var SEC = [
    { t: 'Produtos', open: true, l: [['Off-road', '/motos-eletricas/'], ['E-bikes', '/e-bikes/'], ['Scooters elétricas', '/scooters-eletricas/'], ['Comparar modelos', '/#shark-comparador'], ['Ver todos os produtos', '/produtos/', 'all']] },
    { t: 'Garantia e suporte', l: [['Garantia de 12 meses', '/garantia/'], ['Trocas e devoluções', '/trocas-e-devolucoes/'], ['Como comprar', '/como-comprar/'], ['Perguntas frequentes', '/perguntas-frequentes/']] },
    { t: 'Fale conosco', l: [['WhatsApp', WA, '', '(11) 93918-4023'], ['E-mail', '/contato/', '', 'contato@sharkbike.com.br'], ['Agendar test ride', WA + '?text=' + encodeURIComponent('Olá, Shark Bike! Quero agendar um test ride.')]] },
    { t: 'Quem somos', href: '/quem-somos/' }
  ];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function build() {
    var m = document.getElementById('nav-hamburger'); if (!m || m.querySelector('.sb-dr')) return;
    var p = m.querySelector('.nav-primary'); if (!p) return;
    var h = '<div class="sb-dr">';
    SEC.forEach(function (s) {
      if (s.href) { h += '<div class="sb-it"><a class="sb-hd sb-hd-link" href="' + s.href + '">' + esc(s.t) + '</a></div>'; return; }
      h += '<div class="sb-it' + (s.open ? ' open' : '') + '"><button type="button" class="sb-hd" aria-expanded="' + (s.open ? 'true' : 'false') + '">' + esc(s.t) + '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="sb-sub">';
      s.l.forEach(function (x) { h += '<a href="' + x[1] + '"' + (/^https?:/.test(x[1]) ? ' target="_blank" rel="noopener"' : '') + (x[2] ? ' class="' + x[2] + '"' : '') + '>' + esc(x[0]) + (x[3] ? '<span>' + esc(x[3]) + '</span>' : '') + '</a>'; });
      h += '</div></div>';
    });
    h += '<div class="sb-cta"><a href="' + WA + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.2 14.1c-.2.6-1.300 1.200-1.800 1.200-.5.100-1.100.1-1.800-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .5l-.4.600-.4.400c-.1.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2 .9c.3.200.5.300.6.400.1.200.1.800-.1 1.400z"/></svg>Falar no WhatsApp</a></div></div>';
    p.insertAdjacentHTML('afterbegin', h);
    p.classList.add('sb-dr-on');
    p.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.sb-hd'); if (!b || b.tagName !== 'BUTTON') return;
      var it = b.parentNode; var o = it.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  }
  build();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  window.addEventListener('load', build);
  setTimeout(build, 800);
})();

/* WhatsApp com mensagem pre-preenchida (so o parametro ?text= do link wa.me; nenhum dado do cliente).
   - pagina de produto: "Ola! Tenho interesse no(a) {nome}. Pode me ajudar?"
   - test ride (faixa do topo e qualquer link de test ride): "Ola! Quero agendar um test ride."
   - demais paginas: "Ola! Vim pelo site da Shark Bike e quero ajuda para escolher um modelo." */
(function () {
  var d = document;
  var RE = /^https?:\/\/(?:wa\.me\/5511939184023|api\.whatsapp\.com\/send\/?\?phone=5511939184023)/i;
  var GEN = 'Olá! Vim pelo site da Shark Bike e quero ajuda para escolher um modelo.';
  var TR = 'Olá! Quero agendar um test ride.';
  function pname() {
    if (!/template-product/.test(d.body.className)) return '';
    var h = d.querySelector('#single-product h1, .page-header h1, h1');
    var n = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
    return n.replace(/\s*[-|–]?\s*Shark\s*Bike\s*/ig, ' ').replace(/\s+/g, ' ').trim();
  }
  function isTR(a) {
    var raw = a.getAttribute('href') || '', t = '';
    try { t = decodeURIComponent(raw); } catch (e) { t = raw; }
    return /test\s*ride/i.test(t) || /test\s*ride/i.test(a.textContent || '');
  }
  function fix(a) {
    var h = a.getAttribute('href') || ''; if (!RE.test(h)) return;
    var n = pname(), m = isTR(a) ? TR : (n ? 'Olá! Tenho interesse no(a) ' + n + '. Pode me ajudar?' : GEN);
    var u = 'https://wa.me/5511939184023?text=' + encodeURIComponent(m);
    if (h !== u) a.setAttribute('href', u);
    a.setAttribute('target', '_blank');
    var r = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean); if (r.indexOf('noopener') < 0) r.push('noopener');
    a.setAttribute('rel', r.join(' '));
  }
  function all() { [].slice.call(d.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]')).forEach(fix); }
  var tm; function soon() { clearTimeout(tm); tm = setTimeout(all, 150); }
  all();
  d.addEventListener('DOMContentLoaded', all);
  window.addEventListener('load', all);
  [400, 1200, 2500].forEach(function (t) { setTimeout(all, t); });
  if (window.MutationObserver) new MutationObserver(soon).observe(d.documentElement, { childList: true, subtree: true });
  ['mousedown', 'touchstart', 'click', 'keydown'].forEach(function (ev) {
    d.addEventListener(ev, function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (a) fix(a); }, true);
  });
})();

/* Home: 3 cards escuros (suporte, garantia, entrega) - titulos com a mesma altura, textos alinhados na mesma linha */
(function () {
  if (!/template-home/.test(document.body.className)) return;
  function eq() {
    var hs = [].slice.call(document.querySelectorAll('.js-swiper-banners-news .js-textbanner .textbanner-text > h3'));
    if (hs.length < 2) return;
    hs.forEach(function (h) { h.style.minHeight = ''; });
    var m = 0; hs.forEach(function (h) { m = Math.max(m, h.getBoundingClientRect().height); });
    if (m) hs.forEach(function (h) { h.style.minHeight = Math.ceil(m) + 'px'; });
  }
  var t; function soon() { clearTimeout(t); t = setTimeout(eq, 120); }
  eq();
  document.addEventListener('DOMContentLoaded', eq);
  window.addEventListener('load', eq);
  window.addEventListener('resize', soon);
  [500, 1500, 3000].forEach(function (x) { setTimeout(eq, x); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(eq);
})();

/* Cabecalho (desktop): botao "Falar no WhatsApp" ao lado da busca. Oculto no celular por CSS. */
(function () {
  function add() {
    if (document.querySelector('.sb-hdr-wa')) return;
    var u = document.querySelector('header.js-head-main .js-search-utility'); if (!u || !u.parentNode) return;
    var w = document.createElement('div'); w.className = 'sb-hdr-wa';
    w.innerHTML = '<a href="https://wa.me/5511939184023" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.05-1.55A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .92.94-2.92-.2-.31a8.2 8.2 0 1 1 6.74 3.63Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.71-1.32.08-.16.04-.3-.02-.42-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.85.83-.85 2.03s.87 2.36.99 2.52c.12.16 1.7 2.6 4.12 3.65 1.53.66 2.13.72 2.9.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z"/></svg>Falar no WhatsApp</a>';
    u.parentNode.insertBefore(w, u);
  }
  add(); document.addEventListener('DOMContentLoaded', add); window.addEventListener('load', add); setTimeout(add, 600);
})();
/* Link "Comparar modelos": rola ate o comparador (a secao e montada depois do load) e fecha o menu se ja estiver na home */
(function () {
  var d = document, H = '#shark-comparador';
  function go(smooth) {
    var el = d.querySelector(H); if (!el) return false;
    var hd = d.querySelector('header.js-head-main'); var off = (hd && /fixed|sticky/.test(getComputedStyle(hd).position) ? hd.offsetHeight : 0) + 14;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - off, behavior: smooth ? 'smooth' : 'auto' });
    return true;
  }
  function onLoadHash() {
    if (location.hash !== H) return;
    var n = 0, t = setInterval(function () { n++; if (go(false) || n > 30) clearInterval(t); if (n === 1) return; if (n > 3 && d.querySelector(H)) clearInterval(t); }, 250);
  }
  if (d.readyState === 'complete') onLoadHash(); else window.addEventListener('load', onLoadHash);
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="/#shark-comparador"]'); if (!a) return;
    if (location.pathname !== '/') return;
    e.preventDefault();
    var c = d.querySelector('#nav-hamburger .js-modal-close, .js-modal-close, [data-component="menu-close"], .modal-close'); if (c) { try { c.click(); } catch (x) {} }
    d.body.classList.remove('overflow-none'); 
    setTimeout(function () { go(true); }, 350);
  }, true);
})();
