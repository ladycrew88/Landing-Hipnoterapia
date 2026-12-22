/* Experiencia de calma: scroll suave, aparición lenta y acceso discreto a los procesos */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css=document.createElement('style');
  css.textContent=
    'html{scroll-behavior:smooth}'+
    '.rv{opacity:0;transform:translateY(14px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1)}'+
    '.rv.rv-in{opacity:1;transform:none}'+
    '#cta-flot{position:fixed;right:22px;bottom:22px;z-index:900;display:inline-flex;align-items:center;gap:10px;padding:13px 22px;border-radius:999px;background:#800C3B;color:#FAF0E5;font:600 10.5px/1 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;box-shadow:0 10px 28px rgba(61,35,20,.28),0 0 0 1px rgba(236,216,171,.55);opacity:0;transform:translateY(18px);pointer-events:none;transition:opacity .7s ease,transform .7s ease,background .3s;animation:cta-breath 5s ease-in-out infinite}'+
    '#cta-flot.on{opacity:1;transform:none;pointer-events:auto}'+
    '#cta-flot:hover{background:#69402F}'+
    '#cta-flot i{width:7px;height:7px;border-radius:50%;background:#ECD8AB;box-shadow:0 0 10px #ECD8AB}'+
    '@keyframes cta-breath{0%,100%{box-shadow:0 10px 28px rgba(61,35,20,.28),0 0 0 1px rgba(236,216,171,.55),0 0 0 0 rgba(236,216,171,0)}50%{box-shadow:0 10px 28px rgba(61,35,20,.28),0 0 0 1px rgba(236,216,171,.8),0 0 22px 6px rgba(236,216,171,.35)}}'+
    '@media(max-width:600px){#cta-flot{right:14px;bottom:14px;padding:12px 18px}}'+
    '@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.rv{opacity:1;transform:none;transition:none}#cta-flot{animation:none}}';
  document.head.appendChild(css);

  var els=[].slice.call(document.querySelectorAll('[data-rv]'));
  els.forEach(function(e){e.classList.add('rv')});
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('rv-in')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var d=x.target.getAttribute('data-rv');if(d&&+d)x.target.style.transitionDelay=(+d)+'ms';x.target.classList.add('rv-in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -3% 0px'});
    els.forEach(function(e){io.observe(e)});
  }

  if(document.documentElement.hasAttribute('data-sin-cta'))return;
  var a=document.createElement('a');a.id='cta-flot';a.href='/index.html#productos';a.innerHTML='<i></i>Comenzar mi proceso';
  document.body.appendChild(a);
  var prod=document.getElementById('productos'),foot=document.querySelector('footer');
  function upd(){
    var y=scrollY,show=y>700;
    function inView(el){if(!el)return false;var r=el.getBoundingClientRect();return r.top<innerHeight*.8&&r.bottom>innerHeight*.2}
    if(inView(prod)||inView(foot))show=false;
    a.classList.toggle('on',show);
  }
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();
