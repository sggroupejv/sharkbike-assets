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
