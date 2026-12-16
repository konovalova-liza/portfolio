/* Design Digest case page: free-scroll board camera (board.json) + the shell's glass droplet cursor.
   Vanilla, no libraries. Values come from CSS tokens (DESIGN.md §2.0 and "Digest scope"). */
(()=>{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const reduceMQ=matchMedia('(prefers-reduced-motion: reduce)');
const stackMQ=matchMedia('(max-width: 767px)');
const coarse=matchMedia('(pointer: coarse)').matches;

/* Kyiv clock: ../shared/case.js (case shell, DESIGN.md §4.17) */

/* ---------- token helpers ---------- */
const digest=$('#digest'),board=$('#dgBoard'),world=$('#dgWorld'),live=$('#dgLive');
const tok=n=>getComputedStyle(digest).getPropertyValue(n).trim();
const ms=v=>v.endsWith('ms')?parseFloat(v):parseFloat(v)*1000;
// cubic-bezier(x1,y1,x2,y2) → easing fn, Newton steps with a bisection fallback
function bezier(css){const [x1,y1,x2,y2]=css.match(/-?[\d.]+/g).map(Number);
  const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;
    for(let i=0;i<8;i++){const e=X(t)-x,d=dX(t);if(Math.abs(e)<1e-5)return Y(t);if(Math.abs(d)<1e-6)break;t-=e/d;}
    let lo=0,hi=1;t=x;while(hi-lo>1e-5){X(t)<x?lo=t:hi=t;t=(lo+hi)/2;}return Y(t);};}

/* ---------- board ---------- */
const cam={x:0,y:0,W:0,H:0,vw:0,vh:0,order:[],anim:0,active:false};
// reload always starts at the top of the page with the camera at Start (feedback: no stuck position after refresh)
if('scrollRestoration' in history)history.scrollRestoration='manual';
let ease=t=>t,dur=600,pad=48,padTop=88,step=120;

function build(data){
  cam.W=data.board.w;cam.H=data.board.h;cam.order=data.order;
  world.style.setProperty('--w',cam.W+'px');world.style.setProperty('--h',cam.H+'px');
  world.textContent='';
  const byId={};data.sections.forEach(s=>byId[s.id]=s);
  const nextOf=id=>byId[cam.order[(cam.order.indexOf(id)+1)%cam.order.length]];
  // under everything: paw trail + props (desktop board only, hidden in the mobile stack)
  world.append(trailLayer(data),propsLayer(data));
  // stack order on mobile follows the camera order
  cam.order.filter(id=>byId[id]).forEach(id=>{const s=byId[id],el=document.createElement('section');
    el.className='dg-sec';el.dataset.section=id;el.tabIndex=-1;
    for(const [k,v] of Object.entries({'--x':s.x+'px','--y':s.y+'px','--w':s.w+'px','--h':s.h+'px','--aw':s.w,'--ah':s.h}))el.style.setProperty(k,v);
    // section content from <template id="tpl-{id}">; a visible h3 in it names the section, else a hidden one does
    const tpl=document.getElementById('tpl-'+id);if(tpl)el.append(tpl.content.cloneNode(true));
    let h=el.querySelector('h3');if(!h){h=document.createElement('h3');h.className='sr';h.textContent=s.label;el.prepend(h);}
    h.id='dg-h-'+id;el.setAttribute('aria-labelledby',h.id);
    if(s.paw)el.append(pawBtn(s,nextOf(id)));
    if(s.camera){el.dataset.camY=s.camera.y;el.dataset.camH=s.camera.h;}
    world.append(el);});
  if(DEV)world.append(refImg);
  const quiz=world.querySelector('.dg-quiz');if(quiz)initQuiz(quiz);
  const hero=world.querySelector('.dg-hero');if(hero)initHero(hero);
  initCat();initWwd();
  readTokens();setMode();goTo(cam.order[0],{instant:true,focus:false});
}

/* paw button: sketchy square + arrow (#i-paw-box, #i-paw-arrow), pointing at the next section's paw; colored square behind on hover/focus */
const pawCenter=s=>({x:s.x+s.paw.x+26,y:s.y+s.paw.y+26});
function pawBtn(s,n){const a=pawCenter(s),b=pawCenter(n),b2=document.createElement('button');
  b2.type='button';b2.className='dg-paw';b2.dataset.goto=n.id;b2.setAttribute('aria-label','Go to '+n.label);
  b2.style.cssText=`--l:${s.paw.x};--t:${s.paw.y};--c:var(--dg-paw-${s.paw.color});--rot:${Math.round(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI)}deg`;
  b2.innerHTML='<svg viewBox="0 0 44 44" aria-hidden="true" focusable="false"><use href="#i-paw-box"/><use class="dg-paw-arrow" href="#i-paw-arrow"/></svg>';return b2;}

/* paw trail: prints every ~44px along a gentle curve from each paw to the next (not to the start again) */
const SVGNS='http://www.w3.org/2000/svg';
function trailLayer(data){const svg=document.createElementNS(SVGNS,'svg');svg.setAttribute('class','dg-trail');svg.setAttribute('aria-hidden','true');
  svg.setAttribute('viewBox',`0 0 ${data.board.w} ${data.board.h}`);
  const pr=parseFloat(tok('--dg-print'))||18,h=pr/2;
  const secs=data.order.map(id=>data.sections.find(s=>s.id===id)).filter(s=>s&&s.paw);
  secs.slice(0,-1).forEach((s,k)=>{const a=pawCenter(s),b=pawCenter(secs[k+1]),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),
      bend=(k%2?1:-1)*.18*len,c={x:(a.x+b.x)/2-dy/len*bend,y:(a.y+b.y)/2+dx/len*bend};
    const P=t=>({x:(1-t)**2*a.x+2*(1-t)*t*c.x+t*t*b.x,y:(1-t)**2*a.y+2*(1-t)*t*c.y+t*t*b.y});
    const n=Math.max(2,Math.round(len*1.1/44));
    for(let i=1;i<n;i++){const t=i/n,p=P(t),q=P(t+.01),ang=Math.atan2(q.y-p.y,q.x-p.x),side=i%2?7:-7;
      const u=document.createElementNS(SVGNS,'use');u.setAttribute('href','#i-print');u.setAttribute('width',pr);u.setAttribute('height',pr);
      u.setAttribute('transform',`translate(${(p.x-Math.sin(ang)*side).toFixed(1)} ${(p.y+Math.cos(ang)*side).toFixed(1)}) rotate(${(ang*180/Math.PI+90).toFixed(0)}) translate(${-h} ${-h})`);
      svg.append(u);}});
  return svg;}

/* decorative props from board.png (assets/static), world px */
function propsLayer(data){const g=document.createElement('div');g.className='dg-props';g.setAttribute('aria-hidden','true');
  data.props.forEach(p=>{g.insertAdjacentHTML('beforeend',`<img src="assets/static/${p.id}.webp" alt="" width="${p.w}" height="${p.h}" style="left:${p.x}px;top:${p.y}px" loading="lazy" decoding="async">`);
    if(p.caption)g.insertAdjacentHTML('beforeend',`<span class="dg-prop-cap" style="left:${p.caption.x}px;top:${p.caption.y}px">${p.caption.text}</span>`);});
  return g;}

/* What We Do cards: hover/focus in CSS; on touch a tap toggles .is-on and a tap anywhere else resets */
function initWwd(){const cards=[...world.querySelectorAll('.dg-wwd li')];let touch=false;
  cards.forEach(c=>{c.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse';});
    c.addEventListener('click',()=>{if(!touch)return;const on=!c.classList.contains('is-on');cards.forEach(x=>x.classList.toggle('is-on',x===c&&on));});});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.dg-wwd li'))cards.forEach(x=>x.classList.remove('is-on'));},{passive:true});}

/* playlist cat: tail wags (CSS); hover/focus rise in CSS, tap toggles .is-up and a tap elsewhere drops it */
function initCat(){const cat=world.querySelector('.dg-cat');if(!cat)return;let touch=false;
  cat.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse';});
  cat.addEventListener('click',()=>{if(touch)cat.classList.toggle('is-up');});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.dg-cat'))cat.classList.remove('is-up');},{passive:true});}

/* quiz: one radio group per question. The first pick locks the question: the right option's box gets a check,
   a wrong pick gets a sad face (assets/quiz/checkbox.svg). Arrow keys only move focus; Space or a click answers. */
const CB='assets/quiz/checkbox.svg#cb-';
function initQuiz(form){
  const sets=[...form.querySelectorAll('fieldset')],status=form.querySelector('[role="status"]'),
    score=form.querySelector('.dg-quiz-score'),reset=form.querySelector('.dg-reset');
  const labelOf=r=>r.closest('label').querySelector('span').textContent;
  const box=r=>r.nextElementSibling.firstElementChild;
  form.querySelectorAll('input').forEach(r=>r.insertAdjacentHTML('afterend',`<svg class="dg-cb" aria-hidden="true" focusable="false"><use href="${CB}empty"/></svg>`));
  function lock(fs,pick){const ans=fs.dataset.answer;fs.dataset.locked='';
    fs.querySelectorAll('input').forEach(r=>{const l=r.closest('label'),ok=r.value===ans;
      r.checked=r===pick;l.classList.toggle('is-chosen',r===pick);l.classList.add(ok?'is-right':'is-wrong');
      box(r).setAttribute('href',CB+(ok?'check':r===pick?'sad':'empty'));
      if(ok||r===pick)l.insertAdjacentHTML('beforeend',`<span class="sr">${ok?' (correct answer)':''}${r===pick?' (your answer)':''}</span>`);});
    const right=pick.value===ans,done=sets.filter(f=>'locked' in f.dataset),n=done.filter(f=>f.querySelector('.is-chosen.is-right')).length;
    let msg=right?`Correct: ${labelOf(pick)}.`:`Not quite. The answer is ${labelOf(fs.querySelector(`input[value="${ans}"]`))}.`;
    if(done.length===sets.length){score.textContent=`${n} of ${sets.length} right`;msg+=` You got ${n} of ${sets.length}`;}
    status.textContent=msg;reset.hidden=false;}
  form.addEventListener('click',e=>{const fs=e.target.closest('fieldset');if(fs&&'locked' in fs.dataset&&e.target.matches('input'))e.preventDefault();});
  form.addEventListener('change',e=>{const r=e.target,fs=r.closest('fieldset');if(!fs||'locked' in fs.dataset)return;lock(fs,r);});
  form.addEventListener('keydown',e=>{const r=e.target;if(!r.matches('input[type="radio"]'))return;
    const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;
    e.preventDefault();e.stopPropagation();const g=[...r.closest('fieldset').querySelectorAll('input')];g[(g.indexOf(r)+d+g.length)%g.length].focus({preventScroll:true});});
  reset.addEventListener('click',()=>{sets.forEach(fs=>{delete fs.dataset.locked;
      fs.querySelectorAll('label').forEach(l=>{l.classList.remove('is-chosen','is-right','is-wrong');l.querySelectorAll('.sr').forEach(n=>n.remove());});
      fs.querySelectorAll('input').forEach(r=>{r.checked=false;box(r).setAttribute('href',CB+'empty');});});
    score.textContent='';reset.hidden=true;status.textContent='Quiz reset';sets[0].querySelector('input').focus({preventScroll:true});});
}

/* hero: the intro plays once, the first time the hero is at least a third in view (never on camera returns).
   Reduced motion → final state at once. Stickers swap to their hover frame on hover/focus (CSS) once the intro is done;
   on touch a tap toggles a sticker and a tap anywhere else resets it. */
function initHero(art){
  const sec=art.closest('.dg-sec'),stickers=[...art.querySelectorAll('.dg-sticker')];
  const done=()=>{sec.dataset.intro='done';};
  if(reduceMQ.matches||!('IntersectionObserver' in window))done();
  else{sec.dataset.intro='pending';
    const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting&&e.intersectionRatio>=.35))return;io.disconnect();
      sec.dataset.intro='play';
      const t=['--dg-intro-gap','--dg-intro-in','--dg-intro-stagger','--dg-intro-draw'].map(n=>ms(tok(n)));
      // timeline: gap + subtitle + 3 staggers + last sticker + loop draw (DESIGN.md §5.7)
      setTimeout(done,reduceMQ.matches?0:t[0]+2*t[1]+3*t[2]+t[3]);},{threshold:.35});
    io.observe(sec);}
  let touch=false;
  art.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse';});
  art.addEventListener('click',e=>{const b=e.target.closest('.dg-sticker');if(!b||!touch||sec.dataset.intro!=='done')return;
    const on=!b.classList.contains('is-on');stickers.forEach(s=>s.classList.toggle('is-on',s===b&&on));});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.dg-sticker'))stickers.forEach(s=>s.classList.remove('is-on'));},{passive:true});
}

/* dev only: "G" toggles assets/ref/board.png (git-ignored) over the world, loaded on first use */
const DEV=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)||location.protocol==='file:'||new URLSearchParams(location.search).has('dev');
const refImg=document.createElement('img');refImg.className='dg-ref';refImg.alt='';refImg.hidden=true;refImg.decoding='async';
refImg.addEventListener('error',()=>console.warn('dev overlay: assets/ref/board.png not found'));
if(DEV)document.addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='g'||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable]'))return;
  if(!refImg.src)refImg.src='assets/ref/board.png';refImg.hidden=!refImg.hidden;});

function readTokens(){ease=bezier(tok('--ease-spring')||'cubic-bezier(.22,1,.36,1)');dur=ms(tok('--dur-camera')||'600ms');
  pad=parseFloat(tok('--dg-cam-pad'))||48;lostMin=parseFloat(tok('--dg-lost-min'))||.2;padTop=parseFloat(tok('--dg-cam-pad-top'))||88;step=parseFloat(tok('--dg-key-step'))||120;}
function measure(){cam.vw=board.clientWidth;cam.vh=board.clientHeight;}
// world smaller than the viewport on an axis → centre it; otherwise keep the view inside the world
const clamp=(v,size,view)=>size<=view?(size-view)/2:Math.min(Math.max(v,0),size-view);
function apply(){world.style.transform=`translate3d(${-cam.x}px,${-cam.y}px,0)`;markLost();}
// share of the viewport covered by section frames; below --dg-lost-min the Reset view button is highlighted
const resetBtn=$('#dgReset');let lostMin=.2;
// content rects in world px (pictures, text, controls), measured once per layout; section frames are mostly white space
let content=null;const CONTENT='.dg-sec img,.dg-sec svg,.dg-sec h3,.dg-sec h4,.dg-sec p,.dg-sec li,.dg-sec button,.dg-sec fieldset,.dg-props img';
function markLost(){if(!resetBtn||!cam.vw)return;let a=0;
  if(!content){content=$$(CONTENT).map(rectOf).filter(r=>r.w&&r.h);}
  for(const r of content){const ox=Math.min(r.x+r.w,cam.x+cam.vw)-Math.max(r.x,cam.x),oy=Math.min(r.y+r.h,cam.y+cam.vh)-Math.max(r.y,cam.y);if(ox>0&&oy>0)a+=ox*oy;}
  resetBtn.classList.toggle('is-lost',a/(cam.vw*cam.vh)<lostMin);}
// how far the camera can still move from here: >0 means there is room in that direction
const room=(v,size,view,d)=>size<=view?0:d>0?(size-view)-v:v;
function setCam(x,y){cam.x=clamp(x,cam.W,cam.vw);cam.y=clamp(y,cam.H,cam.vh);apply();}
function stop(){if(cam.anim){cancelAnimationFrame(cam.anim);cam.anim=0;}}
function panBy(dx,dy){stop();setCam(cam.x+dx,cam.y+dy);}
// world-space rect of any element inside the world (works for nested slots too)
function rectOf(el){const w=world.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-w.left,y:r.top-w.top,w:r.width,h:r.height};}
function targetFor(r){
  const x=r.w+2*pad>cam.vw?r.x-pad:r.x+r.w/2-cam.vw/2;
  // vertically: keep clear of the floating tab bar (padTop) and centre in the space below it
  const y=r.h+padTop+pad>cam.vh?r.y-padTop:r.y+r.h/2-(padTop+(cam.vh-padTop-pad)/2);
  return{x:clamp(x,cam.W,cam.vw),y:clamp(y,cam.H,cam.vh)};}

// keep: an element inside the section that must end up fully in view (the focused control), so keyboard focus is never off-screen
function goTo(id,{instant=false,focus=true,keep=null}={}){
  const el=world.querySelector(`[data-section="${id}"]`);if(!el)return Promise.resolve(false);
  const done=()=>{if(focus)el.focus({preventScroll:true});live.textContent=el.querySelector('h3,h4').textContent;return true;};
  if(!cam.active){if(focus)el.scrollIntoView({behavior:reduceMQ.matches||instant?'auto':'smooth',block:'start'});return Promise.resolve(done());}
  stop();measure();const r=rectOf(el);if(el.dataset.camH){r.y+=+el.dataset.camY;r.h=+el.dataset.camH;}const t=targetFor(r);
  if(keep){const k=rectOf(keep);
    if(k.x<t.x+pad)t.x=k.x-pad;else if(k.x+k.w>t.x+cam.vw-pad)t.x=k.x+k.w-cam.vw+pad;
    if(k.y<t.y+padTop)t.y=k.y-padTop;else if(k.y+k.h>t.y+cam.vh-pad)t.y=k.y+k.h-cam.vh+pad;
    t.x=clamp(t.x,cam.W,cam.vw);t.y=clamp(t.y,cam.H,cam.vh);}
  if(instant||reduceMQ.matches||dur<=0){setCam(t.x,t.y);return Promise.resolve(done());}
  const x0=cam.x,y0=cam.y,t0=performance.now();
  return new Promise(res=>{const f=now=>{const k=Math.min((now-t0)/dur,1),e=ease(k);
      setCam(x0+(t.x-x0)*e,y0+(t.y-y0)*e);
      if(k<1)cam.anim=requestAnimationFrame(f);else{cam.anim=0;res(done());}};
    cam.anim=requestAnimationFrame(f);});
}

function setMode(){cam.active=!stackMQ.matches;stop();if(!cam.active)board.classList.remove('is-active');
  if(cam.active){measure();setCam(cam.x,cam.y);}else world.style.transform='';}

/* input: wheel on both axes, drag, arrow keys; all no-ops in the mobile stack */
/* click to activate (DESIGN.md §5.7): the wheel scrolls the page until the board is activated by a click or a drag start;
   while .is-active the wheel pans the camera. Pointer leaving the board, Esc and focus leaving the board deactivate it.
   ctrl/⌘ + wheel (zoom) is always left to the browser. */
const activate=()=>{if(cam.active)board.classList.add('is-active');};
const deactivate=()=>board.classList.remove('is-active');
board.addEventListener('pointerdown',e=>{if(e.button===0)activate();});
board.addEventListener('pointerleave',deactivate);
board.addEventListener('focusout',e=>{if(!board.contains(e.relatedTarget))deactivate();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')deactivate();});
board.addEventListener('wheel',e=>{if(!cam.active||e.ctrlKey||e.metaKey||!board.classList.contains('is-active'))return;
  const k=e.deltaMode===1?16:e.deltaMode===2?cam.vh:1,dx=e.deltaX*k,dy=e.deltaY*k;
  // at the edge of the board the wheel goes back to the page, so the board can never trap the scroll
  const vert=Math.abs(dy)>=Math.abs(dx);
  if(vert?room(cam.y,cam.H,cam.vh,dy)<1:room(cam.x,cam.W,cam.vw,dx)<1){if(vert)deactivate();return;}
  e.preventDefault();panBy(dx,dy);},{passive:false});
let drag=null;
// a press on the world focuses the board (for arrow keys), never a section, so focusin doesn't re-aim the camera mid-drag
const CONTROLS='button,a,input,label,select,textarea';
board.addEventListener('mousedown',e=>{if(e.target.closest(CONTROLS))return;e.preventDefault();board.focus({preventScroll:true});});
board.addEventListener('pointerdown',e=>{if(!cam.active||e.button!==0||e.target.closest(CONTROLS))return;
  stop();drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,over:0};board.setPointerCapture(e.pointerId);board.classList.add('is-dragging');});
board.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
  const wantY=drag.cy-(e.clientY-drag.y);setCam(drag.cx-(e.clientX-drag.x),wantY);
  // touch-action:none blocks native page scroll on the board: hand the part of a touch drag the camera can't take to the page
  if(e.pointerType==='touch'){const over=wantY-cam.y-(drag.over||0);if(Math.abs(over)>0.5){scrollBy(0,over);drag.over=(drag.over||0)+over;}}});
const endDrag=e=>{if(!drag||e.pointerId!==drag.id)return;drag=null;board.classList.remove('is-dragging');};
board.addEventListener('pointerup',endDrag);board.addEventListener('pointercancel',endDrag);
const KEYS={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
// Tab into/inside the world: move focus ourselves with preventScroll, otherwise the browser scrolls the board and the page
// one tab stop per radio group (the checked radio, else the first), like the browser does
const tabbables=()=>$$('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])').filter(n=>{
  if(!n.getClientRects().length)return false;if(n.type!=='radio')return true;
  const g=$$(`input[type="radio"][name="${n.name}"]`);return n.checked||(!g.some(r=>r.checked)&&g[0]===n);});
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!cam.active||e.altKey||e.metaKey||e.ctrlKey)return;
  const cur=document.activeElement,same=n=>n===cur||(cur.type==='radio'&&n.name===cur.name),
    after=(x,y)=>x.compareDocumentPosition(y)&Node.DOCUMENT_POSITION_FOLLOWING,list=tabbables().filter(n=>!same(n));
  const next=e.shiftKey?list.filter(n=>after(n,cur)).pop():list.find(n=>after(cur,n));
  if(!next||!world.contains(next))return;
  e.preventDefault();next.focus({preventScroll:true});goTo(next.closest('[data-section]').dataset.section,{focus:false,keep:next});});
board.addEventListener('keydown',e=>{const d=KEYS[e.key];if(!cam.active||!d||e.altKey||e.metaKey||e.ctrlKey)return;
  e.preventDefault();panBy(d[0]*step,d[1]*step);});
board.addEventListener('click',e=>{const b=e.target.closest('[data-goto]');if(b)goTo(b.dataset.goto);});
// overflow:hidden still scrolls when focus lands off-screen; undo that and move the camera instead
board.addEventListener('scroll',()=>{board.scrollLeft=0;board.scrollTop=0;});
board.addEventListener('focusin',e=>{if(!cam.active||cam.anim||e.target===board||!e.target.matches(':focus-visible'))return;board.scrollLeft=0;board.scrollTop=0;
  const r=e.target.getBoundingClientRect(),b=board.getBoundingClientRect();
  if(r.left<b.left||r.top<b.top||r.right>b.right||r.bottom>b.bottom){
    const s=e.target.closest('[data-section]');if(s)goTo(s.dataset.section,{focus:false,keep:e.target});}});
new ResizeObserver(()=>{content=null;if(cam.active){measure();setCam(cam.x,cam.y);}}).observe(board);
stackMQ.addEventListener('change',setMode);

if(resetBtn)resetBtn.addEventListener('click',()=>goTo(cam.order[0]));
$('#dgClose').addEventListener('click',()=>{const h=$('#intro-title');
  $('#intro').scrollIntoView({behavior:reduceMQ.matches?'auto':'smooth',block:'start'});h.focus({preventScroll:true});});

// board.json carries digest.js's own ?v=, so a release bump also refreshes the board data
const VER=document.currentScript?new URL(document.currentScript.src).search:'';
fetch('board.json'+VER).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(build).catch(err=>{
  $('#dgStatus').textContent='Board data could not load. Serve the folder over http (file:// blocks fetch)';console.warn('board.json',err);});

window.camera={goTo,panBy,get x(){return cam.x},get y(){return cam.y},get bounds(){return{W:cam.W,H:cam.H,vw:cam.vw,vh:cam.vh}},get active(){return cam.active}};

/* ---------- glass droplet cursor (DESIGN.md §5.2), ported from prototype; off inside .digest ---------- */
const FX={dprMax:1.5,drop:{radius:{off:0,read:5,default:16,md:30,lg:72},follow:.2,grow:.12,magnet:.18,drawMin:.4,lensMin:2,settleMs:1200,box:192}};
const dc=$('#drop'),lens=$('#lens');
// the droplet is deferred (backlog #25: #drop/#lens are display:none in the page style), so don't start WebGL for a hidden canvas
const gl=(!reduceMQ.matches&&!coarse&&getComputedStyle(dc).display!=='none')?dc.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false}):null;
if(!gl)return;
const DPR=()=>Math.min(devicePixelRatio||1,FX.dprMax);
const tasks=[];let looping=false,scrolled=false;
function wake(){if(looping||document.hidden)return;looping=true;requestAnimationFrame(frame);}
function frame(t){let busy=false;for(const fn of tasks.slice())busy=fn(t)||busy;scrolled=false;
  if(busy&&!document.hidden)requestAnimationFrame(frame);else looping=false;}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();});
const ptr={x:-999,y:-999,has:false,seq:0,t:0};
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;ptr.x=e.clientX;ptr.y=e.clientY;ptr.has=true;ptr.seq++;ptr.t=performance.now();wake();},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{ptr.has=false;ptr.seq++;wake();});
addEventListener('scroll',()=>{scrolled=true;wake();},{passive:true});
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;uniform vec2 uRes;uniform float uDpr;uniform vec2 uC;uniform float uR;uniform float uTime;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
vec3 film(float t){return .5+.5*cos(6.28318*(t+vec3(0.,.33,.67)));}
void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;vec2 dv=p-uC;float d=length(dv);vec2 dir=dv/max(d,.001);float ang=atan(dir.y,dir.x);
 float wob=(noise(dir*1.7+vec2(uTime*.35,-uTime*.27))-.5)*.18+sin(ang*3.+uTime*.8)*.025;float rr=max(uR*(1.+wob),.001);float s=d/rr;
 if(uR<.5||s>1.08){gl_FragColor=vec4(0.);return;}
 float sc=clamp(s,0.,1.);float z=sqrt(max(1.-sc*sc,0.));vec2 lump=vec2(noise(dv/rr*1.4+uTime*.4),noise(dv/rr*1.4-uTime*.33+5.))-.5;
 vec3 n=normalize(vec3(dir*sc+lump*.4,z+.2));float fr=pow(sc,8.);
 vec3 irid=mix(film(ang/6.28318+uTime*.05+sc*.7+lump.x*1.2)*1.2,vec3(.3,.95,.9),.3);
 float spec=pow(max(dot(n,normalize(vec3(-.45,-.6,.9))),0.),36.);
 vec3 col=mix(vec3(.98,.99,1.),irid,fr*.9)+spec*.85;float alpha=.06+.8*fr+spec*.6;
 float aa=1.-smoothstep(1.,1.+1.6/rr,s);gl_FragColor=vec4(col*alpha*aa,alpha*aa);}`;
const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;};
const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,V));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);gl.useProgram(pr);
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U={};['uRes','uDpr','uC','uR','uTime'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));gl.clearColor(0,0,0,0);
const S=FX.drop.box;let px=1;
function rs(){dc.width=dc.height=Math.round(S*DPR());dc.style.width=dc.style.height=S+'px';px=dc.width/S;gl.viewport(0,0,dc.width,dc.height);}
rs();addEventListener('resize',()=>{rs();ptr.seq++;wake();});
// zone lookup by hit-testing on pointer move only (no per-frame layout reads)
function zoneAt(x,y){if(!ptr.has)return{z:'off'};
  const el=document.elementFromPoint(x,y);if(!el||el.closest('.digest'))return{z:'off'};
  if(el.closest('[data-read]'))return{z:'read'};
  const h=el.closest('[data-holo]');if(!h)return{z:'default'};
  const b=h.getBoundingClientRect();return{z:h.dataset.holo==='lg'?'lg':'md',c:{cx:b.left+b.width/2,cy:b.top+b.height/2}};}
const drop={x:-999,y:-999,r:0},T0=performance.now();let dSeen=-1,zone={z:'off'},frozen=false;
function render(t){const left=Math.round(drop.x-S/2),top=Math.round(drop.y-S/2);
  dc.style.transform=`translate3d(${left}px,${top}px,0)`;gl.clear(gl.COLOR_BUFFER_BIT);
  if(drop.r>FX.drop.drawMin){gl.uniform2f(U.uRes,dc.width,dc.height);gl.uniform1f(U.uDpr,px);gl.uniform2f(U.uC,drop.x-left,drop.y-top);
    gl.uniform1f(U.uR,drop.r);gl.uniform1f(U.uTime,(t-T0)/1000);gl.drawArrays(gl.TRIANGLES,0,3);}
  const on=drop.r>FX.drop.lensMin;lens.style.opacity=on?'1':'0';
  if(on){const d=drop.r*2;lens.style.width=lens.style.height=d+'px';lens.style.transform=`translate3d(${drop.x-drop.r}px,${drop.y-drop.r}px,0)`;}}
tasks.push(t=>{
  if(ptr.seq!==dSeen||scrolled){dSeen=ptr.seq;zone=zoneAt(ptr.x,ptr.y);}
  const tr=FX.drop.radius[zone.z];let tx=ptr.x,ty=ptr.y;
  if(zone.z==='lg'){tx+=(zone.c.cx-tx)*FX.drop.magnet;ty+=(zone.c.cy-ty)*FX.drop.magnet;}
  if(drop.r<FX.drop.drawMin&&tr>0){drop.x=tx;drop.y=ty;}
  drop.x+=(tx-drop.x)*FX.drop.follow;drop.y+=(ty-drop.y)*FX.drop.follow;drop.r+=(tr-drop.r)*FX.drop.grow;
  const moving=Math.abs(tx-drop.x)>.1||Math.abs(ty-drop.y)>.1||Math.abs(tr-drop.r)>.05;
  const wobble=drop.r>FX.drop.drawMin&&t-ptr.t<FX.drop.settleMs;
  if(moving||wobble||!frozen){render(t);frozen=!moving&&!wobble;}
  return moving||wobble;});
})();
