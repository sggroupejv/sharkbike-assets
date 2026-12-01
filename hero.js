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
