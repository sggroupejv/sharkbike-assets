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
