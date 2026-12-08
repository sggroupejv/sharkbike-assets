/* Shark Global no Ipanema: menu suspenso da barra de topo e Assistente Shark. */
(function(){
  if(window.__sgLoaded)return;window.__sgLoaded=true;
  var LINKS=[["Produtos","/produtos/"],["Sobre a Shark","/quem-somos/"],["Suporte","/garantia/"]];
  function montaMenu(){
    var head=document.querySelector('header.js-header .head-main');
    if(!head||head.querySelector('.sg-menu'))return;
    var alvo=head.querySelector('.header-account')||head.querySelector('.js-cart-widget')||head.querySelector('.utilities-group');
    if(!alvo)return;
    var box=document.createElement('div');box.className='sg-menu';
    var b=document.createElement('button');b.type='button';b.className='sg-menu-btn';b.setAttribute('aria-expanded','false');
    b.innerHTML='<span>Menu</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    var p=document.createElement('nav');p.className='sg-menu-panel';p.setAttribute('aria-label','Menu principal');
    LINKS.forEach(function(l){var a=document.createElement('a');a.href=l[1];a.textContent=l[0];p.appendChild(a)});
    box.append(b,p);alvo.parentNode.insertBefore(box,alvo);
    b.addEventListener('click',function(e){e.stopPropagation();var o=box.classList.toggle('open');b.setAttribute('aria-expanded',String(o))});
    document.addEventListener('click',function(e){if(!box.contains(e.target)){box.classList.remove('open');b.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){box.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  }
  function assistente(){
    if(document.getElementById('sa-root')||document.getElementById('sg-assistente'))return;
    var s=document.createElement('script');s.id='sg-assistente';s.src='https://sggroupejv.github.io/sharkbike-assets/assistant.js?v=10';s.defer=true;document.body.appendChild(s);
  }
  function fonte(){if(document.getElementById('sg-font'))return;var l=document.createElement('link');l.id='sg-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap';document.head.appendChild(l)}
  function css(){if(document.getElementById('sg-css'))return;var l=document.createElement('link');l.id='sg-css';l.rel='stylesheet';l.href='https://sggroupejv.github.io/sharkbike-assets/ipanema/shark.css?t='+Math.floor(Date.now()/60000);document.head.appendChild(l)}

  var B='https://sggroupejv.github.io/sharkbike-assets/ipanema/';
  function sec(id){return document.getElementById('ns-section-'+id)}
  function montaHome(){
    if(!document.body.classList.contains('template-home')||document.getElementById('sg-hero'))return;
    var slide=sec('slideshow');if(!slide)return;
    var hero=document.createElement('section');hero.id='sg-hero';hero.className='sg-hero';
    hero.style.setProperty('--sg-hero','url('+B+'hero.webp)');
    hero.innerHTML='<div class="sg-hero-media"></div><div class="sg-wrap sg-hero-in"><p class="sg-eyebrow">Shark Bike · primeira vertical</p><h1 class="sg-h">Mobilidade para quem está sempre em movimento.</h1><p class="sg-p">Tecnologia, autonomia e suporte em uma experiência simples. Você conta o trajeto; a Shark encontra o modelo certo.</p><div class="sg-actions"><button type="button" class="sg-btn" data-sg-guide>Encontrar meu modelo</button><a class="sg-btn ghost" href="/produtos/">Ver produtos</a></div></div>';
    slide.parentNode.insertBefore(hero,slide);
    try{
      if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
        var V=B+'../video/',m=hero.querySelector('.sg-hero-media'),vd=document.createElement('video');
        vd.muted=true;vd.loop=true;vd.playsInline=true;vd.autoplay=true;vd.preload='metadata';vd.setAttribute('muted','');vd.setAttribute('playsinline','');vd.setAttribute('aria-hidden','true');vd.poster=V+'hero-desktop-poster.jpg';
        vd.innerHTML='<source src="'+V+'hero-desktop.mp4" type="video/mp4" media="(min-width: 768px)"><source src="'+V+'hero-mobile-lento.mp4" type="video/mp4">';
        m.appendChild(vd);var pl=vd.play();if(pl&&pl.catch)pl.catch(function(){});
      }
    }catch(e){}
    ['slideshow','featured_categories_images','banners_two_columns','featured_categories_pills','banners_one_column','faq','icon_text'].forEach(function(i){var e=sec(i);if(e)e.style.display='none'});
    var vit=sec('featured_products');
    if(vit&&!vit.querySelector('.sg-vit-h')){var h=document.createElement('div');h.className='sg-wrap sg-vit-h';h.innerHTML='<p class="sg-eyebrow dark">nossos modelos</p><h2 class="sg-h2">Escolha a sua Shark.</h2>';vit.parentNode.insertBefore(h,vit)}
    var eco=document.createElement('section');eco.className='sg-sec sg-dark';
    eco.innerHTML='<div class="sg-wrap sg-eco-grid"><div><p class="sg-eyebrow">ecossistema Shark</p><h2 class="sg-h">Uma marca.<br>Novos caminhos.</h2><p class="sg-p">A Shark Global conecta tecnologia, mobilidade e soluções que simplificam a vida e os negócios. A Shark Bike é a primeira vertical — e o começo de uma estrutura preparada para crescer.</p><a class="sg-btn ghost" href="/quem-somos/">Conhecer a Shark Global</a></div><div class="sg-eco-art"><svg class="eco-svg" viewBox="0 0 380 330" role="img" aria-labelledby="sg-eco-t sg-eco-d"><title id="sg-eco-t">Ecossistema Shark</title><desc id="sg-eco-d">Símbolo da Shark no centro, ligado à Shark Bike (ativa) e a duas verticais em breve: Nova vertical e Shark Tech.</desc> <g class="eco-axis"><line x1="20" y1="165" x2="240" y2="165"/><line x1="130" y1="35" x2="130" y2="295"/></g> <circle class="eco-orbit" cx="130" cy="165" r="104"/> <circle class="eco-core" cx="130" cy="165" r="60"/> <g class="eco-ticks"><line x1="130" y1="57" x2="130" y2="49"/><line x1="130" y1="273" x2="130" y2="281"/><line x1="22" y1="165" x2="14" y2="165"/><line x1="238" y1="165" x2="246" y2="165"/></g> <line class="eco-link on" x1="171" y1="121" x2="204" y2="92"/> <line class="eco-link" x1="184" y1="196" x2="224" y2="226"/> <line class="eco-link" x1="86" y1="205" x2="52" y2="236"/> <image href="'+B+'simbolo-branco.png" x="107" y="136" width="46" height="55" alt=""/> <circle class="eco-halo" cx="210" cy="86" r="16"/><circle class="eco-dot on" cx="210" cy="86" r="9"/> <circle class="eco-dot" cx="230" cy="232" r="7"/><circle class="eco-dot" cx="46" cy="242" r="7"/> <text class="eco-name" x="234" y="72">Shark Bike</text><text class="eco-sub on" x="234" y="88">mobilidade elétrica · ativa</text> <text class="eco-name" x="244" y="236">Nova vertical</text><text class="eco-sub" x="244" y="251">em breve</text> <text class="eco-name mid" x="46" y="268">Shark Tech</text><text class="eco-sub mid" x="46" y="283">em breve</text> <text class="eco-cap" x="130" y="26">SHARK GLOBAL GROUP</text> </svg></div></div>';
    var sup=document.createElement('section');sup.className='sg-sec';
    sup.innerHTML='<div class="sg-wrap"><p class="sg-eyebrow dark">depois da compra</p><h2 class="sg-h2">Suporte também é produto.</h2><p class="sg-p">Um ponto único para montagem, garantia, acompanhamento e atendimento.</p><div class="sg-grid"><a class="sg-card" href="/garantia/"><span>01</span><h3>Acompanhar pedido</h3><p>Consulte o caminho da entrega.</p></a><a class="sg-card" href="/garantia/"><span>02</span><h3>Montagem e primeiros passos</h3><p>Vídeos e orientações essenciais.</p></a><a class="sg-card" href="/garantia/"><span>03</span><h3>Garantia e assistência</h3><p>Abra e acompanhe seu atendimento.</p></a><a class="sg-card" href="/garantia/"><span>04</span><h3>Falar com a Shark</h3><p>Comercial ou pós-venda, sem ruído.</p></a></div></div>';
    var v2=sec('featured_products_2')||vit;var ref=sec('newsletter')||v2.nextSibling;
    ref.parentNode.insertBefore(eco,ref);ref.parentNode.insertBefore(sup,ref);
    if(v2&&v2!==vit)v2.style.display='none';
    hero.addEventListener('click',function(e){if(e.target.closest('[data-sg-guide]')){if(window.SharkAssistant)SharkAssistant.ask();else{var f=document.getElementById('sa-fab');if(f)f.click()}}});
    guia();
  }

  function guia(){
    if(document.getElementById('sg-guia'))return;var vit=sec('featured_products');if(!vit)return;
    
    var s=document.createElement('section');s.id='sg-guia';s.className='sg-sec sg-guia';
    s.innerHTML='<div class="sg-wrap"><p class="sg-eyebrow dark">escolha assistida</p><div class="sg-guia-top"><h2 class="sg-h">Qual Shark combina<br>com a sua rotina?</h2><p class="sg-p">Conte como você pretende usar. Em poucos passos, filtramos o que realmente faz sentido.</p></div><div class="sg-guia-grid"><div class="sg-guia-ctx"><small>SG / 01</small><h3>Você não precisa decorar ficha técnica.</h3><p>O assistente traduz trajeto, distância, inclinação e prioridade em recomendações objetivas.</p><ul><li>Explicação em linguagem simples</li><li>Comparação entre modelos</li><li>Resumo pronto para o WhatsApp</li></ul></div><div class="sg-guia-chat" id="sg-guia-chat"></div></div></div>';
    vit.parentNode.insertBefore(s,vit.previousElementSibling&&vit.previousElementSibling.classList.contains('sg-vit-h')?vit.previousElementSibling:vit);
  }

  function rodape(){
    var rows=document.querySelector('footer .footer-rows');if(!rows||document.getElementById('sg-foot'))return;
    var f=document.createElement('div');f.id='sg-foot';f.className='sg-foot';
    f.innerHTML='<div class="sg-wrap sg-foot-grid"><div class="sg-foot-brand"><img src="'+B+'logo-horizontal-branco.png" alt="Shark Global Group" width="906" height="269"><p>Tecnologia em movimento.</p></div><div><strong>Explorar</strong><a href="/produtos/">Produtos</a><a href="/quem-somos/">Sobre a Shark</a><a href="/garantia/">Suporte</a></div><div><strong>Contato</strong><a href="mailto:contato@sharkbike.com.br">contato@sharkbike.com.br</a><a href="tel:+5511939184023">+55 11 93918-4023</a><span>Santo André · SP</span></div></div><div class="sg-wrap sg-foot-bottom"><span>SHARK GLOBAL GROUP LTDA · CNPJ 57.426.936/0001-04</span></div>';
    rows.insertBefore(f,rows.firstChild);
  }

  function fixaTopo(){
    var h=document.getElementById('ns-section-header');if(!h||document.getElementById('sg-top-spacer'))return;
    var sp=document.createElement('div');sp.id='sg-top-spacer';h.parentNode.insertBefore(sp,h);
    function ajusta(){sp.style.height=h.getBoundingClientRect().height+'px'}
    ajusta();if(window.ResizeObserver)new ResizeObserver(ajusta).observe(h);window.addEventListener('resize',ajusta);setTimeout(ajusta,600);
  }
  function init(){fonte();css();montaMenu();fixaTopo();montaHome();rodape();assistente()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
