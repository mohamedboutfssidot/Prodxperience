/* v13: Shop grouping */
{const sub=[['offers','tag','Deals'],['auctions','award','Mazad'],['launches','sparkles','Drops'],['events','cal','Events']],ids=sub.map(s=>s[0]);
for(const [id] of sub){const f=window.PX[id];window.PX[id]=()=>`<div class="pills" aria-label="Shop sections" style="margin-bottom:16px">${sub.map(([k,i,t])=>`<button class="pill ${k===id?'on':''}" data-a="go" data-i="${k}">${ic(i,15)}${t}</button>`).join('')}</div>${f()}`}
for(let i=NAV.length-1;i>=0;i--){if(['auctions','launches','events'].includes(NAV[i][0]))NAV.splice(i,1);else if(NAV[i][0]==='offers')NAV[i]=['offers','Shop','tag']}
const mark=()=>{if(ids.includes(S.page)){const b=document.querySelector('#side [data-i="offers"]');if(b)b.setAttribute('aria-current','page')}};new MutationObserver(mark).observe(document.getElementById('side'),{childList:true});
const st=document.createElement('style');st.textContent='@media(max-width:860px){#side [data-i="replays"],#side [data-i="schedule"]{display:flex!important}}';document.head.appendChild(st);render();mark()}
