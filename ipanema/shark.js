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
    var s=document.createElement('script');s.id='sg-assistente';s.src='https://sggroupejv.github.io/sharkbike-assets/assistant.js?v=3';s.defer=true;document.body.appendChild(s);
  }
  function css(){if(document.getElementById('sg-css'))return;var l=document.createElement('link');l.id='sg-css';l.rel='stylesheet';l.href='https://sggroupejv.github.io/sharkbike-assets/ipanema/shark.css?t='+Math.floor(Date.now()/60000);document.head.appendChild(l)}
  function init(){css();montaMenu();assistente()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
