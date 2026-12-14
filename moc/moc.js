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
    s.style.setProperty('--moc-poster','url('+B+(mob?'hero-mobile-v3-poster.jpg':'hero-desktop-v3-poster.jpg')+')');
    s.innerHTML='<div class="moc-media"></div><div class="moc-in"><span class="moc-eyebrow">Promoção de dezembro</span><h1>2 óculos por <span class="moc-nw">R$&nbsp;149,90</span></h1><p class="moc-sub">Óculos a partir de R$ 99</p><small class="moc-fine">Em modelos selecionados</small><div class="moc-actions"><a class="moc-btn" href="/produtos/">Monte sua dupla</a></div></div>';
    slide.parentNode.insertBefore(s,slide);
    slide.style.display='none';
    var t=document.createElement('section');t.id='moc-trust';
    var I={pix:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l4 4-4 4-4-4z"/><path d="M12 13l4 4-4 4-4-4z"/><path d="M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4"/></svg>',troca:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',gar:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',ent:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>'};
    var items=[[I.pix,'Pix com 5% off'],[I.troca,'Troca grátis em 7 dias'],[I.gar,'Garantia de 120 dias'],[I.ent,'Entrega no mesmo dia em SP']];
    var li=items.map(function(x){return '<li>'+x[0]+'<span>'+x[1]+'</span></li>'}).join('');
    t.innerHTML='<div class="moc-track"><ul>'+li+'</ul><ul aria-hidden="true" class="moc-dup">'+li+'</ul></div>';
    s.parentNode.insertBefore(t,slide);
    function video(){
      try{
        var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
        var cn=navigator.connection||{};var slow=cn.saveData||/(^|-)2g$|3g/.test(cn.effectiveType||'');
        if(rm||slow)return;
        var v=document.createElement('video');
        v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload='metadata';
        v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
        v.poster=B+(mob?'hero-mobile-v3-poster.jpg':'hero-desktop-v3-poster.jpg');
        v.src=B+(mob?'hero-mobile-v3.mp4':'hero-desktop-v3.mp4');
        s.querySelector('.moc-media').appendChild(v);
        var p=v.play();if(p&&p.catch)p.catch(function(){});
      }catch(e){}
    }
    if(document.readyState==='complete')video();else window.addEventListener('load',video);
  }
  var CNPJ={razao:'',numero:''}; /* preencher quando o CNPJ correto for confirmado */
  function footer(){
    if(!CNPJ.numero||document.getElementById('moc-cnpj'))return;
    var f=document.getElementById('ns-section-footer');if(!f)return;
    var p=document.createElement('p');p.id='moc-cnpj';
    p.textContent=(CNPJ.razao?CNPJ.razao+' · ':'')+'CNPJ '+CNPJ.numero;
    f.appendChild(p);
  }
  function go(){css();hero();footer()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
