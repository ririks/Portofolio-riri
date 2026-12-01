var root=document.documentElement,btn=document.getElementById('theme');
var SUN='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function apply(t){root.setAttribute('data-theme',t);var d=t==='dark',h=d?SUN:MOON,it=document.getElementById('itheme'),dt=document.getElementById('dtheme');btn.innerHTML=h;btn.setAttribute('aria-pressed',d);if(it)it.innerHTML=h;if(dt)dt.setAttribute('aria-pressed',d)}
var dtb=document.getElementById('dtheme');if(dtb)dtb.onclick=function(){btn.click()};
var saved=null;try{saved=localStorage.getItem('theme-v2')}catch(e){}
apply(saved||'light');
btn.onclick=function(){var t=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{localStorage.setItem('theme-v2',t)}catch(e){}};
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2200)}
var words=['Junior web developer','IT graduate 2026','Cat person 🐱'],wi=0,ci=0,del=false,el=document.getElementById('type');
function tick(){var w=words[wi];ci+=del?-1:1;el.textContent=w.slice(0,ci);var d=del?45:90;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(tick,d)}
tick();
var p=document.getElementById('paws'),s='';for(var i=0;i<9;i++)s+='<span style="left:'+(i*11+3)+'%;animation-delay:'+(-i*1.8)+'s">🐾</span>';p.innerHTML=s;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.fill').forEach(function(f){f.style.setProperty('--w',f.dataset.w+'%');f.style.width=f.dataset.w+'%'})}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');flt=b.dataset.f;more=false;view(true)}});
document.getElementById('form').onsubmit=function(e){e.preventDefault();var n=document.getElementById('n').value,m=document.getElementById('m').value;location.href='mailto:riri@example.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m);toast('Opening your email app…')};

/* Data proyek (P), kartu & popup ada di data.js dan shared.js */
var grid=document.getElementById('pgrid');
P.forEach(function(o,i){grid.appendChild(makeCard(o,i))});
var flt='all',more=false;
grid.insertAdjacentHTML('afterend','<div class="morewrap"><a class="btn" id="more" href="projects/projects.html"></a></div>');
function view(anim){var n=0,k=0;document.querySelectorAll('.fc').forEach(function(c){var ok=flt==='all'||c.dataset.c===flt;if(ok)n++;var show=ok&&(more||n<=3);if(show&&c.hidden){c.hidden=false;if(anim){c.style.setProperty('--d',(k++*90)+'ms');c.classList.remove('enter');void c.offsetWidth;c.classList.add('enter')}}else if(!show){c.hidden=true}});var b=document.getElementById('more');b.parentNode.hidden=n<=3;b.textContent='View more →'}

view(false);
var menu=document.getElementById('menu'),dr=document.getElementById('drawer');
function setMenu(o){dr.hidden=!o;menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu')}
menu.onclick=function(e){e.stopPropagation();setMenu(dr.hidden)};
dr.onclick=function(e){if(e.target.tagName==='A')setMenu(false)};
document.addEventListener('click',function(e){if(!dr.hidden&&!dr.contains(e.target))setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});z