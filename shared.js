/* Fungsi bersama untuk index.html dan projects/projects.html (kartu proyek + popup detail) */
/* Path gambar selalu dihitung dari folder tempat shared.js berada, jadi aman dipakai dari halaman di subfolder */
var BASE=document.currentScript.src.replace(/[^\/]*$/,'');
function asset(u){return /^(https?:)?\/\/|^data:/.test(u)?u:BASE+u}
function mock(k){
var side='<rect width="150" height="120" rx="10" fill="#fff"/><rect width="150" height="18" rx="10" fill="#fde4ef"/><circle cx="12" cy="9" r="3" fill="#f87171"/><circle cx="22" cy="9" r="3" fill="#fbbf24"/><circle cx="32" cy="9" r="3" fill="#34d399"/><rect x="10" y="26" width="30" height="86" rx="5" fill="#fdf0f6"/><rect x="48" y="26" width="92" height="26" rx="5" fill="#3b1d2c"/><rect x="48" y="58" width="43" height="22" rx="5" fill="#fde4ef"/><rect x="97" y="58" width="43" height="22" rx="5" fill="#fde4ef"/><rect x="48" y="86" width="92" height="26" rx="5" fill="#fdf0f6"/>';
var c=['<rect x="52" y="34" width="146" height="38" rx="8" fill="#3b1d2c"/><rect x="62" y="44" width="70" height="6" rx="3" fill="#ff7ab6"/><rect x="62" y="56" width="44" height="5" rx="2.5" fill="#fde4ef"/><g fill="#fde4ef"><rect x="52" y="80" width="34" height="52" rx="7"/><rect x="91" y="80" width="34" height="52" rx="7"/><rect x="130" y="80" width="34" height="52" rx="7"/><rect x="169" y="80" width="29" height="52" rx="7"/></g><g fill="#e8478b"><circle cx="69" cy="98" r="9"/><circle cx="108" cy="98" r="9"/><circle cx="147" cy="98" r="9"/></g>',
'<circle cx="95" cy="62" r="24" fill="none" stroke="#fde4ef" stroke-width="9"/><path d="M95 38 A24 24 0 1 1 73 72" fill="none" stroke="#e8478b" stroke-width="9" stroke-linecap="round"/><g fill="#fde4ef"><rect x="140" y="42" width="58" height="14" rx="7"/><rect x="140" y="62" width="58" height="14" rx="7"/></g><g fill="#fdf0f6"><rect x="52" y="96" width="146" height="14" rx="7"/><rect x="52" y="116" width="146" height="14" rx="7"/></g><circle cx="62" cy="103" r="4" fill="#e8478b"/><circle cx="62" cy="123" r="4" fill="#f9a8cf"/>',
'<g fill="#f9a8cf"><rect x="58" y="86" width="22" height="44" rx="4"/><rect x="88" y="68" width="22" height="62" rx="4"/><rect x="118" y="78" width="22" height="52" rx="4"/></g><rect x="148" y="48" width="22" height="82" rx="4" fill="#e8478b"/><path d="M58 64 L96 46 L128 56 L180 36" fill="none" stroke="#3b1d2c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="52" y="34" width="40" height="6" rx="3" fill="#fde4ef"/>'][k%3];
var ctr='<rect width="250" height="150" rx="14" fill="#fff"/><rect width="250" height="22" rx="14" fill="#fde4ef"/><circle cx="14" cy="11" r="3.5" fill="#f87171"/><circle cx="26" cy="11" r="3.5" fill="#fbbf24"/><circle cx="38" cy="11" r="3.5" fill="#34d399"/><rect x="6" y="30" width="38" height="112" rx="6" fill="#fdf0f6"/><g transform="translate(0 -4)">'+c+'</g>';
return '<svg class="mock" viewBox="0 0 400 230" aria-hidden="true"><g transform="translate(14 70) rotate(-9)">'+side+'</g><g transform="translate(250 52) rotate(9)">'+side+'</g><g transform="translate(75 22)">'+ctr+'</g></svg>'}

function pimg(i){var L=PROJECT_LINKS[i]||{},t=P[i].title,I=(L.imgs||[]).slice();if(!I.length&&L.img)I=[L.img];if(!I.length)return mock(i);
var ph=(L.frame||(P[i].c==='mobile'?'phone':'web'))==='phone';
function el(src,pos){var im='<img src="'+asset(src)+'" alt="" loading="lazy">';return ph?'<div class="ph '+pos+'">'+im+'</div>':'<div class="win '+pos+'"><i class="bar"></i>'+im+'</div>'}
return '<div class="trio" role="img" aria-label="Preview of '+t+'">'+(I[1]?el(I[1],'t-l'):'')+(I[2]?el(I[2],'t-r'):'')+el(I[0],'t-c')+'</div>'}

function setLinks(i){var L=PROJECT_LINKS[i]||{};[['mlive',L.live],['mgit',L.git],['mdemo',L.demo]].forEach(function(x){var a=document.getElementById(x[0]);if(!a)return;if(x[1]){a.href=x[1];a.target='_blank';a.rel='noopener';a.style.display=''}else{a.style.display='none'}})}

function ripple(e,a){var r=a.getBoundingClientRect(),d=Math.max(r.width,r.height)*1.6,x=e.detail===0?r.width/2:e.clientX-r.left,y=e.detail===0?r.height/2:e.clientY-r.top,s=document.createElement('span');s.className='rip';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(x-d/2)+'px;top:'+(y-d/2)+'px';a.appendChild(s);setTimeout(function(){s.remove()},600)}

var modal=document.getElementById('modal'),lastBtn=null;
function openM(o,i){var m=document.getElementById('mimg');m.style.setProperty('--g1',o.g[0]);m.style.setProperty('--g2',o.g[1]);m.innerHTML=pimg(i);setLinks(i);
document.getElementById('mcat').textContent=o.cat;document.getElementById('mstack').textContent=o.stack;document.getElementById('mt').textContent=o.title;document.getElementById('md').textContent=o.long;
modal.hidden=false;document.body.style.overflow='hidden';document.getElementById('mclose').focus()}
function closeM(){modal.hidden=true;document.body.style.overflow='';if(lastBtn)lastBtn.focus()}
document.getElementById('mclose').onclick=closeM;
modal.onclick=function(e){if(e.target===modal)closeM()};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeM()});

function makeCard(o,i){var a=document.createElement('article');a.className='fc';a.dataset.c=o.c;a.style.setProperty('--g1',o.g[0]);a.style.setProperty('--g2',o.g[1]);
a.innerHTML=pimg(i)+'<div class="meta"><span class="tagx">0'+(i+1)+' / '+(i?'':'Featured ')+o.tag+'</span><span class="pill">'+o.pill+'</span></div><h3>'+o.title+'</h3><p>'+o.short+'</p><button class="open" type="button">View project details <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></button>';
a.addEventListener('animationend',function(e){if(e.target===a)a.classList.remove('enter')});
a.onclick=function(e){lastBtn=a.querySelector('.open');ripple(e,a);setTimeout(function(){openM(o,i)},260)};
return a}