(function(){
  document.getElementById('lang').addEventListener('click',function(e){try{localStorage.setItem('nex-idioma',e.currentTarget.lang)}catch(x){}});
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
})();
