(function(){
  var root=document.documentElement,b=document.getElementById('lang'),els=[].slice.call(document.querySelectorAll('[data-es]')),en=false;
  function set(v){en=v;els.forEach(function(e){e.innerHTML=e.getAttribute(v?'data-en':'data-es')});root.lang=v?'en':'es';b.textContent=v?'ES':'EN'}
  b.addEventListener('click',function(){set(!en)});
  /* Telón */
  var body=document.body,itx=document.getElementById('itx'),W='DIGITAL GROWTH · AI · CYBERSECURITY',k=0;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){body.classList.add('open','gone')}else{
    var ty=setInterval(function(){itx.textContent=W.slice(0,++k);if(k>=W.length)clearInterval(ty)},26);
    setTimeout(function(){body.classList.add('open')},1450);setTimeout(function(){body.classList.add('gone')},2700)}
  /* Luz que sigue al ratón */
  [].slice.call(document.querySelectorAll('.half')).forEach(function(h){h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();h.style.setProperty('--mx',(e.clientX-r.left)+'px');h.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})});
  /* REC */
  var tc=document.getElementById('tc'),t0=performance.now();function pd(n){return(n<10?'0':'')+n}
  (function tick(){var s=(performance.now()-t0)/1000;tc.lastChild.nodeValue='REC '+pd(Math.floor(s/3600))+':'+pd(Math.floor(s/60)%60)+':'+pd(Math.floor(s)%60)+':'+pd(Math.floor((s%1)*24));requestAnimationFrame(tick)})();
  var q=location.search,nl=((navigator.languages&&navigator.languages[0])||navigator.language||'es').toLowerCase();
  if(/[?&]lang=en/.test(q))set(true);else if(/[?&]lang=es/.test(q))set(false);else set(nl.indexOf('es')!==0);
})();
