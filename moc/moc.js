(function(){
  var B='https://sggroupejv.github.io/sharkbike-assets/moc/';
  function css(){
    if(document.getElementById('moc-css'))return;
    var l=document.createElement('link');l.id='moc-css';l.rel='stylesheet';
    l.href=B+'moc.css?t='+Math.floor(Date.now()/60000);document.head.appendChild(l);
  }
  function hero(){
    if(!document.body.classList.contains('template-home')||document.getElementById('moc-hero'))return;
    var slide=document.getElementById('ns-section-slider_1');if(!slide)return;
    var mob=window.matchMedia&&matchMedia('(max-width:767px)').matches;
    var s=document.createElement('section');s.id='moc-hero';
    s.style.setProperty('--moc-poster','url('+B+(mob?'hero-mobile-poster.jpg':'hero-desktop-v2-poster.jpg')+')');
    s.innerHTML='<div class="moc-media"></div><div class="moc-in"><h1>Óculos com proteção UV400 a partir de R$ 99,90</h1><p>Leve 2 por R$ 149,90 · Entrega no mesmo dia em SP · Pix com 5% off</p><div class="moc-actions"><a class="moc-btn" href="/produtos/">Monte sua dupla</a><a class="moc-btn ghost" href="/masculinos-1f5x6/">Ver masculinos</a></div></div>';
    slide.parentNode.insertBefore(s,slide);
    slide.style.display='none';
    var t=document.createElement('section');t.id='moc-trust';
    t.innerHTML='<ul><li>Pix com 5% off<small>Pague à vista e economize</small></li><li>Troca grátis em 7 dias<small>Após o recebimento</small></li><li>Garantia de 120 dias<small>Em todos os óculos</small></li><li>Entrega no mesmo dia em SP<small>Ou frete grátis (prazo maior)</small></li></ul>';
    s.parentNode.insertBefore(t,slide);
    try{
      if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
        var v=document.createElement('video');
        v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload='metadata';
        v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
        v.poster=B+(mob?'hero-mobile-poster.jpg':'hero-desktop-v2-poster.jpg');
        v.src=B+(mob?'hero-mobile.mp4':'hero-desktop-v2.mp4');
        s.querySelector('.moc-media').appendChild(v);
        var p=v.play();if(p&&p.catch)p.catch(function(){});
      }
    }catch(e){}
  }
  function go(){css();hero()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
