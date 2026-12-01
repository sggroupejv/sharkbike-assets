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
