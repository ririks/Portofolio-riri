var root=document.documentElement,btn=document.getElementById('theme');
var SUN='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function apply(t){root.setAttribute('data-theme',t);btn.innerHTML=t==='dark'?SUN:MOON;btn.setAttribute('aria-pressed',t==='dark')}
var saved=null;try{saved=localStorage.getItem('theme-v2')}catch(e){}
apply(saved||'light');
btn.onclick=function(){var t=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{localStorage.setItem('theme-v2',t)}catch(e){}};

var grid=document.getElementById('pgrid'),flt='all';
P.forEach(function(o,i){grid.appendChild(makeCard(o,i))});
document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){
document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');flt=b.dataset.f;
var k=0;document.querySelectorAll('.fc').forEach(function(c){var ok=flt==='all'||c.dataset.c===flt;
if(ok&&c.hidden){c.hidden=false;c.style.setProperty('--d',(k++*90)+'ms');c.classList.remove('enter');void c.offsetWidth;c.classList.add('enter')}else if(!ok){c.hidden=true}})}});
