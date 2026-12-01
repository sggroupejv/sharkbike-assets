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
