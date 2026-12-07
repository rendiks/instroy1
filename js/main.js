(function(){
  var links=[].slice.call(document.querySelectorAll('.nav a'));
  var map={packages:links[0],advantages:links[1],calculator:links[2]};
  function setActive(id){links.forEach(function(a){a.removeAttribute('aria-current')}); if(map[id]) map[id].setAttribute('aria-current','true');}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting) setActive(e.target.id)})},{rootMargin:'-45% 0px -50% 0px'});
    ['packages','advantages','calculator','contacts'].forEach(function(id){var el=document.getElementById(id); if(el) io.observe(el)});
  } else setActive('packages');

  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stats=document.querySelectorAll('[data-count]');
  function fmt(n){return n.toLocaleString('ru-RU')}
  function run(el){
    var target=+el.getAttribute('data-count'), suf=el.getAttribute('data-suffix'), t0=null, dur=1400;
    var plural=(target===5);
    function step(ts){
      if(t0===null) t0=ts;
      var p=Math.min((ts-t0)/dur,1), v=Math.round(target*(1-Math.pow(1-p,3)));
      el.textContent = plural ? v+' лет' : fmt(v)+(suf||'');
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if(!reduce && 'IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target); so.unobserve(e.target)}})},{threshold:.6});
    stats.forEach(function(s){so.observe(s)});
  }
})();
