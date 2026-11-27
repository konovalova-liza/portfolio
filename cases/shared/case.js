/* Case page shell (DESIGN.md §4.17): Kyiv clock in the header chip (§4.7), same as prototype/index.html. */
(()=>{
const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
function tick(){let d;try{d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Kyiv'}));}catch(e){d=new Date();}
  const h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');const t=(h%12||12)+':'+m+(h<12?'am':'pm');
  document.querySelectorAll('[data-time]').forEach(n=>n.textContent=t);
  document.querySelectorAll('[data-date]').forEach(n=>n.textContent=d.getDate()+' '+months[d.getMonth()]+', '+d.getFullYear());}
tick();setInterval(tick,1000);
})();

/* Burger + fullscreen menu on the case shell (DESIGN.md §4.7, §4.10, §4.17): the same overlay as the homepage, built here so
   every case page and the About page get it without per-page markup. The burger shows only below 1024, where .pnav is hidden.
   Items are the header's own .pnav links (same hrefs and aria-current); the bottom pill reuses the end block's contact link. */
(()=>{
const hdr=document.querySelector('header.top .shell'),links=[...document.querySelectorAll('header.top .pnav a')];
if(!hdr||!links.length)return;
const svg=d=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}"/></svg>`;
const I={menu:'M4 6h16M4 12h16M4 18h16',x:'M4 4l16 16M20 4 4 20',ur:'M7 17 17 7M8 7h9v9'};
const logo=document.querySelector('header.top .logo'),cta=document.querySelector('.case-end .pill');

// burger: chip + burger share one group on the right, so the header row keeps logo left / group right
const chip=hdr.querySelector('.chip'),grp=document.createElement('div');grp.className='hr';
if(chip)grp.append(chip);
const btn=document.createElement('button');btn.type='button';btn.className='menu-btn';btn.id='openNav';
btn.setAttribute('aria-label','Open menu');btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','nav');
btn.innerHTML=svg(I.menu);grp.append(btn);hdr.append(grp);

const nav=document.createElement('div');nav.id='nav';nav.setAttribute('role','dialog');nav.setAttribute('aria-modal','true');nav.setAttribute('aria-label','Menu');
nav.innerHTML=`<div class="shell tb"><a class="b" href="${logo?logo.getAttribute('href'):'/'}">${logo?logo.querySelector('svg').outerHTML:''}Konovalova</a><button type="button" class="xbtn t-mono">${svg(I.x)}Close</button></div>
<nav class="shell nl" aria-label="Menu"><ul>${links.map((a,i)=>`<li><a class="t-h1" href="${a.getAttribute('href')}"${a.hasAttribute('aria-current')?' aria-current="page"':''} style="transition-delay:${80*(i+1)}ms"><small class="t-body">0${i+1}</small><span>${a.textContent}</span></a></li>`).join('')}</ul></nav>
<div class="shell bb"><span class="t-mono">Kyiv time — <span data-time></span></span>${cta?`<a class="pill light arrow" href="${cta.getAttribute('href')}">Start a conversation<span class="bd">${svg(I.ur).replace('class="ico"','class="ico ur"')}</span></a>`:''}</div>`;
document.body.append(nav);
document.querySelectorAll('[data-time]').forEach(n=>{if(!n.textContent)n.textContent=document.querySelector('header [data-time]')?.textContent||'';});

const bg=()=>[...document.body.children].filter(el=>el!==nav&&el.tagName!=='SCRIPT');
const focusables=()=>[...nav.querySelectorAll('a[href],button')];
function open(){nav.classList.add('open');btn.setAttribute('aria-expanded','true');document.documentElement.classList.add('nav-open');
  bg().forEach(el=>el.inert=true);nav.querySelector('.nl a').focus({preventScroll:true});}
function close(){if(!nav.classList.contains('open'))return;nav.classList.remove('open');btn.setAttribute('aria-expanded','false');
  document.documentElement.classList.remove('nav-open');bg().forEach(el=>el.inert=false);btn.focus({preventScroll:true});}
btn.addEventListener('click',open);nav.querySelector('.xbtn').addEventListener('click',close);
// same-page anchors (e.g. About on the About page) just close the menu
nav.querySelectorAll('.nl a').forEach(a=>a.addEventListener('click',e=>{if(a.hasAttribute('aria-current')){e.preventDefault();close();}}));
addEventListener('keydown',e=>{if(!nav.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();close();return;}
  if(e.key!=='Tab')return;const f=focusables(),first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
// leaving the mobile layout with the menu open closes it
matchMedia('(min-width:1024px)').addEventListener('change',e=>{if(e.matches)close();});
})();
