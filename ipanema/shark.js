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
    var s=document.createElement('script');s.id='sg-assistente';s.src='https://sggroupejv.github.io/sharkbike-assets/assistant.js?v=4';s.defer=true;document.body.appendChild(s);
  }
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
    ['slideshow','featured_categories_images','banners_two_columns','featured_categories_pills','banners_one_column','faq','icon_text'].forEach(function(i){var e=sec(i);if(e)e.style.display='none'});
    var vit=sec('featured_products');
    if(vit&&!vit.querySelector('.sg-vit-h')){var h=document.createElement('div');h.className='sg-wrap sg-vit-h';h.innerHTML='<p class="sg-eyebrow dark">nossos modelos</p><h2 class="sg-h2">Escolha a sua Shark.</h2>';vit.parentNode.insertBefore(h,vit)}
    var eco=document.createElement('section');eco.className='sg-sec sg-dark';
    eco.innerHTML='<div class="sg-wrap"><p class="sg-eyebrow">ecossistema Shark</p><h2 class="sg-h">Uma marca.<br>Novos caminhos.</h2><p class="sg-p">A Shark Global conecta tecnologia, mobilidade e soluções que simplificam a vida e os negócios. A Shark Bike é a primeira vertical — e o começo de uma estrutura preparada para crescer.</p><div class="sg-eco"><div><img src="'+B+'simbolo-branco.png" alt="" width="28"><b>Shark Global Group</b><small>A estrutura que conecta as marcas.</small></div><div class="on"><b>Shark Bike</b><small>mobilidade elétrica · ativa</small></div><div><b>Nova vertical</b><small>em breve</small></div><div><b>Shark Tech</b><small>em breve</small></div></div></div>';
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
    var op=['Cidade e trabalho','Passeios e lazer','Longas distâncias','Subidas e trajetos exigentes'];
    var s=document.createElement('section');s.id='sg-guia';s.className='sg-sec sg-guia';
    s.innerHTML='<div class="sg-wrap"><p class="sg-eyebrow dark">escolha assistida</p><div class="sg-guia-top"><h2 class="sg-h">Qual Shark combina<br>com a sua rotina?</h2><p class="sg-p">Conte como você pretende usar. Em poucos passos, filtramos o que realmente faz sentido.</p></div><div class="sg-guia-grid"><div class="sg-guia-ctx"><small>SG / 01</small><h3>Você não precisa decorar ficha técnica.</h3><p>O assistente traduz trajeto, distância, inclinação e prioridade em recomendações objetivas.</p><ul><li>Explicação em linguagem simples</li><li>Comparação entre modelos</li><li>Resumo pronto para o WhatsApp</li></ul></div><div class="sg-guia-chat"><div class="sg-guia-hd"><b>Assistente Shark</b><span>online agora</span></div><div class="sg-guia-ms"><p>Olá! Eu sou o Assistente Shark. Vou te ajudar a escolher sem complicação.</p><p>Para começar: onde você pretende usar sua bicicleta na maior parte do tempo?</p></div><div class="sg-guia-ch">'+op.map(function(o){return '<button type="button">'+o+'</button>'}).join('')+'</div><form class="sg-guia-in"><input placeholder="Pergunte ou escolha uma opção" aria-label="Pergunte ao Assistente Shark"><button type="submit" aria-label="Enviar">➤</button></form></div></div></div>';
    vit.parentNode.insertBefore(s,vit.previousElementSibling&&vit.previousElementSibling.classList.contains('sg-vit-h')?vit.previousElementSibling:vit);
    function go(q){q=(q||'').trim();if(window.SharkAssistant)SharkAssistant.ask(q)}
    s.querySelectorAll('.sg-guia-ch button').forEach(function(b){b.addEventListener('click',function(){go(b.textContent)})});
    s.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var i=this.querySelector('input');go(i.value);i.value=''});
  }
  function init(){css();montaMenu();montaHome();assistente()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
