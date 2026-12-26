(function(){
var d=document.documentElement, fr=(d.lang||'').indexOf('fr')===0;
var L=fr?{p:'Pause des animations',r:'Relancer les animations'}:{p:'Pause motion',r:'Play motion'};
function set(on){d.classList.toggle('mo',on);try{localStorage.setItem('m',on?'on':'off')}catch(e){}btn&&(btn.textContent=on?L.p:L.r,btn.setAttribute('aria-pressed',on?'false':'true'))}
var btn=null;
document.addEventListener('DOMContentLoaded',function(){
  var th=document.querySelector('footer .theme');
  if(th){btn=document.createElement('button');btn.className='motion';btn.type='button';th.after(btn);btn.onclick=function(){set(!d.classList.contains('mo'))};set(d.classList.contains('mo'))}
  var sel='.sh,.card,.facts>div,.sv,.list>li,.tphotos figure,.tvideo,.pubs>*,.post,.prod,.prose>p,.btns,.lead,.kicker,.marquee';
  var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('.hero')&&!e.closest('header')&&!e.closest('footer')});
  if(!('IntersectionObserver' in window)){return}
  els.forEach(function(e){var p=e.parentElement,i=[].indexOf.call(p.children,e);e.classList.add('rv');e.style.transitionDelay=Math.min(i,6)*70+'ms'});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -30px 0px',threshold:0});
  els.forEach(function(e){io.observe(e)});
});
})();
window.addEventListener('scroll',function(){if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){[].forEach.call(document.querySelectorAll('.rv:not(.in)'),function(e){e.classList.add('in')})}},{passive:true});
