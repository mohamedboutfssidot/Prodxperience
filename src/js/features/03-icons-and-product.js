(()=>{
IC.help=`<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>`;IC.type=`<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>`;
const MAP=[[/^Add to cart/i,'cart'],[/^Following/i,'check'],[/^Follow$/i,'plus'],[/^(Remind|Notify)/i,'bell'],[/^Join/i,'play'],[/^Watch/i,'eye']];
let raf=0;function enh(){raf=0;
document.querySelectorAll('.btn:not([data-e]),.ptabs button:not([data-e])').forEach(b=>{b.dataset.e=1;
if(!b.querySelector('svg')&&b.matches('.btn')){const m=MAP.find(x=>x[0].test(b.textContent.trim()));if(m)b.insertAdjacentHTML('afterbegin',ic(m[1],16))}
const tn=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
if(tn&&b.querySelector('svg')){let t=tn.textContent.trim(),c='';const q=t.match(/^(.*?)\s*\((\d+)\)$/);if(q&&b.closest('.ptabs')){t=q[1];c=q[2]}
const s=document.createElement('span');s.className='lbl';s.textContent=t;tn.replaceWith(s);if(c)s.insertAdjacentHTML('afterend',`<em class="cnt">${c}</em>`);
if(!b.title)b.title=t;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',t+(c?` (${c})`:''))}});
const by=document.querySelector('.buy [data-a="add"]');if(by&&!document.querySelector('.trust2'))by.insertAdjacentHTML('afterend',`<div class="trust2">${[['truck','Tracked'],['package','30-day returns'],['shield','Buyer protection']].map(x=>`<span>${ic(x[0],20)}${x[1]}</span>`).join('')}</div>`)}
new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(enh)}).observe(document.getElementById('app'),{childList:true,subtree:true});enh();
let on=false;
const ib=document.createElement('button');ib.className='btn gh';ib.id='ico';ib.title='Icons only';ib.setAttribute('aria-label','Icons only');ib.innerHTML=ic('type',20);document.querySelector('.hb').prepend(ib);
function set(){document.body.classList.toggle('iconly',on);ib.classList.toggle('on',on);ib.setAttribute('aria-pressed',on);try{localStorage.setItem('pxi',on?'1':'0')}catch(e){}}
ib.onclick=()=>{on=!on;set();toast(on?'Icons only':'Icons and text')};set();
})();
