/* Cursor en espiral · Lady Loana Hipnoterapia */
(function(){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS='http://www.w3.org/2000/svg';
  function spiralPath(turns,r0,k,steps){
    var d='';
    for(var i=0;i<=steps;i++){
      var t=i/steps*turns*Math.PI*2;
      var r=r0+k*t;
      var x=(r*Math.cos(t)).toFixed(2),y=(r*Math.sin(t)).toFixed(2);
      d+=(i?'L':'M')+x+' '+y+' ';
    }
    return d;
  }
  var css=document.createElement('style');
  css.textContent=
    'html.cur-on,html.cur-on *{cursor:none!important}'+
    'html.cur-on input,html.cur-on textarea,html.cur-on select{cursor:text!important}'+
    '#cur-sp,#cur-dot,.cur-tr{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;opacity:0;transition:opacity .3s}'+
    '#cur-sp{width:44px;height:44px;margin:-22px 0 0 -22px;transition:opacity .3s,width .35s cubic-bezier(.2,.8,.2,1),height .35s cubic-bezier(.2,.8,.2,1),margin .35s cubic-bezier(.2,.8,.2,1),filter .35s}'+
    '#cur-sp svg{width:100%;height:100%;display:block;overflow:visible;animation:cur-spin 9s linear infinite}'+
    '#cur-sp.hov{width:64px;height:64px;margin:-32px 0 0 -32px;filter:drop-shadow(0 0 6px rgba(236,216,171,.9))}'+
    '#cur-sp.hov svg{animation-duration:3s}'+
    '#cur-sp.dn svg{animation-duration:1.2s}'+
    '#cur-dot{width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#800C3B;box-shadow:0 0 0 1.5px rgba(236,216,171,.85)}'+
    '.cur-tr{width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#ECD8AB}'+
    '@keyframes cur-spin{to{transform:rotate(360deg)}}'+
    '@media(prefers-reduced-motion:reduce){#cur-sp svg{animation:none}}';
  document.head.appendChild(css);

  var sp=document.createElement('div');sp.id='cur-sp';
  var svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-22 -22 44 44');
  var d=spiralPath(3.1,1.2,0.52,140);
  var halo=document.createElementNS(NS,'path');halo.setAttribute('d',d);halo.setAttribute('fill','none');halo.setAttribute('stroke','#ECD8AB');halo.setAttribute('stroke-width','3.4');halo.setAttribute('stroke-linecap','round');halo.setAttribute('opacity','.85');
  var line=document.createElementNS(NS,'path');line.setAttribute('d',d);line.setAttribute('fill','none');line.setAttribute('stroke','#800C3B');line.setAttribute('stroke-width','1.5');line.setAttribute('stroke-linecap','round');
  svg.appendChild(halo);svg.appendChild(line);sp.appendChild(svg);
  var dot=document.createElement('div');dot.id='cur-dot';
  document.body.appendChild(sp);document.body.appendChild(dot);
  var trails=[];
  if(!reduce){for(var i=0;i<6;i++){var t=document.createElement('div');t.className='cur-tr';document.body.appendChild(t);trails.push({el:t,x:0,y:0})}}

  var mx=-100,my=-100,sx=-100,sy=-100,shown=false;
  document.documentElement.classList.add('cur-on');
  addEventListener('mousemove',function(e){
    mx=e.clientX;my=e.clientY;
    if(!shown){shown=true;sx=mx;sy=my;sp.style.opacity=1;dot.style.opacity=1;trails.forEach(function(t,i){t.x=mx;t.y=my;t.el.style.opacity=.5*(1-i/trails.length)})}
    dot.style.transform='translate('+mx+'px,'+my+'px)';
    var h=e.target&&e.target.closest&&e.target.closest('a,button,[role="button"],.cdot,.cchip,.test-option,.prod-card .prod-cta,label,summary');
    sp.classList.toggle('hov',!!h);
  },{passive:true});
  addEventListener('mousedown',function(){sp.classList.add('dn')});
  addEventListener('mouseup',function(){sp.classList.remove('dn')});
  document.addEventListener('mouseleave',function(){sp.style.opacity=0;dot.style.opacity=0;trails.forEach(function(t){t.el.style.opacity=0});shown=false});
  (function loop(){
    sx+=(mx-sx)*.22;sy+=(my-sy)*.22;
    sp.style.transform='translate('+sx+'px,'+sy+'px)';
    var px=sx,py=sy;
    trails.forEach(function(t,i){t.x+=(px-t.x)*.34;t.y+=(py-t.y)*.34;t.el.style.transform='translate('+t.x+'px,'+t.y+'px) scale('+(1-i*.13)+')';px=t.x;py=t.y});
    requestAnimationFrame(loop);
  })();
})();
