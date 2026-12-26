(()=>{
IC.min=`<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>`;
IC.theater=`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M15 5v14"/>`;const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,
req=e=>(e.requestFullscreen||e.webkitRequestFullscreen).call(e),
out=()=>(document.exitFullscreen||document.webkitExitFullscreen).call(document);
function paint(){const t=S.set.theme,b=document.getElementById('thm'),f=document.getElementById('fsApp'),on=!!fsEl();
b.innerHTML=ic(t==='dark'?'moon':t==='light'?'sun':'monitor',20);b.title='Theme: '+t;b.setAttribute('aria-label','Theme: '+t+'. Tap to change');
f.innerHTML=ic(on?'min':'max',20);f.classList.toggle('on',on);f.setAttribute('aria-label',on?'Exit full screen':'Full screen');
document.querySelectorAll('.fsb').forEach(x=>{x.innerHTML=ic(fsEl()===x.parentNode?'min':'max',20)})}
document.getElementById('thm').addEventListener('click',()=>{const o=['system','light','dark'];S.set.theme=o[(o.indexOf(S.set.theme)+1)%3];
const go=()=>{theme();paint()};document.startViewTransition&&!S.set.motion?document.startViewTransition(go):go();toast('Theme: '+S.set.theme)});
document.getElementById('fsApp').addEventListener('click',()=>{try{fsEl()?out():req(document.documentElement)}catch(e){toast('Full screen is blocked here')}});
document.addEventListener('click',e=>{const b=e.target.closest('.fsb');if(!b)return;try{fsEl()===b.parentNode?out():req(b.parentNode)}catch(x){toast('Full screen is blocked here')}});
document.addEventListener('fullscreenchange',paint);document.addEventListener('webkitfullscreenchange',paint);
document.addEventListener('keydown',e=>{if(e.key==='f'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&document.querySelector('#player'))document.querySelector('#player .fsb')?.click()});
function inject(){const p=document.getElementById('player');if(p&&!p.querySelector('.fsb')){const b=document.createElement('button');b.className='fsb';b.setAttribute('aria-label','Full screen video');b.title='Full screen (F)';b.innerHTML=ic('max',20);p.appendChild(b)}
const tb=document.getElementById('thr');if(p&&!tb){const t=document.createElement('button');t.id='thr';t.className='btn gh';t.setAttribute('aria-label','Theater mode');t.title='Theater mode';t.innerHTML=ic('theater',20);t.onclick=()=>{document.body.classList.toggle('theater');t.classList.toggle('on')};document.querySelector('.hb').prepend(t)}
else if(!p&&tb){tb.remove();document.body.classList.remove('theater')}}
new MutationObserver(inject).observe(document.getElementById('app'),{childList:true,subtree:true});
const h=document.querySelector('header');addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;h.style.setProperty('--sp',m>0?scrollY/m:0)},{passive:true});
paint();inject();
})();
