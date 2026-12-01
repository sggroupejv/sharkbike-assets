/* Shark Bike - depoimentos: altura do carrossel acompanha o card visivel (mobile) */
(function init(n) {
  var row = document.querySelector('#shark-avaliacoes .sb-review-row');
  if (!row) { if ((n || 0) < 40) setTimeout(function () { init((n || 0) + 1); }, 250); return; }
  var mq = window.matchMedia('(max-width:767px)');
  function fit() {
    if (!mq.matches) { row.style.height = ''; return; }
    var best = null, bd = 1e9, c = row.getBoundingClientRect(), mid = c.left + c.width / 2;
    Array.prototype.forEach.call(row.children, function (el) {
      var r = el.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bd) { bd = d; best = el; }
    });
    if (best) row.style.height = best.offsetHeight + 'px';
  }
  var t;
  row.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(fit, 60); }, { passive: true });
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  fit();
})();
