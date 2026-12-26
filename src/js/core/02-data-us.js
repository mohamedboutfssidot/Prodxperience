/* ---------- data (US) ---------- */
const CAT=[{k:`Home`,ic:`armchair`,sub:[`Living room`,`Dining`,`Lighting`,`Decor`]},{k:`Fashion`,ic:`glasses`,sub:[`Eyewear`,`Bags`]},{k:`Tech`,ic:`headphones`,sub:[`Audio`,`Wearables`]},{k:`Handmade`,ic:`gem`,sub:[`Ceramics`,`Textiles`]}];
const CR=[{n:`Emma`,f:`Home & decor`,k:`48K`,c:`#be4b3b`},{n:`Jake`,f:`Tech & gadgets`,k:`112K`,c:`#2158d8`},{n:`Maya`,f:`Fashion & eyewear`,k:`76K`,c:`#7c3aed`},{n:`Tyler`,f:`Handmade & craft`,k:`31K`,c:`#047857`},{n:`Brooklyn Lamp Co.`,f:`Official brand account`,k:`12K`,c:`#a16207`,co:1,sl:1},{n:`Soundhouse Audio`,f:`Official brand account`,k:`9K`,c:`#2158d8`,co:1,sl:5}];
const SELL=[{n:`Hearth & Home`,ci:`Austin, TX`,st:`TX`,c:`#be4b3b`,v:1},{n:`Brooklyn Lamp Co.`,ci:`Brooklyn, NY`,st:`NY`,c:`#a16207`,v:1},{n:`Pacific Ceramics`,ci:`Los Angeles, CA`,st:`CA`,c:`#047857`,v:1},{n:`Loom & Lane`,ci:`Santa Fe, NM`,st:`NM`,c:`#7c3aed`,v:1},{n:`Cedar & Hide`,ci:`Denver, CO`,st:`CO`,c:`#9a5a2b`,v:0},{n:`Soundhouse Audio`,ci:`Nashville, TN`,st:`TN`,c:`#2158d8`,v:1}];
const CITIES=[[`New York`,`NY`,8.875],[`Los Angeles`,`CA`,9.5],[`Chicago`,`IL`,10.25],[`Austin`,`TX`,8.25],[`Seattle`,`WA`,10.25],[`Miami`,`FL`,7]];
const MP=`Marketplace`;
const P=[
{id:0,n:`Atlas Sofa`,p:1299,cat:`Home`,sub:`Living room`,src:MP,sl:0,r:4.7,rv:128,cr:0,w:79,h:33,d:35,ar:1,cols:[[`Sand`,`#c9b79c`],[`Olive`,`#6b705c`],[`Navy`,`#2b3a55`]],sp:`Removable washable cover, solid beech frame, seats three`,s:3},
{id:1,n:`Dune Table Lamp`,p:89,cat:`Home`,sub:`Lighting`,src:MP,sl:1,r:4.5,rv:64,cr:0,w:12,h:18,d:12,ar:1,cols:[[`Cream`,`#e8dcc2`],[`Terracotta`,`#b46a43`]],sp:`Linen shade, ceramic base, standard E26 bulb`,s:12},
{id:2,n:`Orbit Blue-Light Glasses`,p:64,cat:`Fashion`,sub:`Eyewear`,src:`Amazon`,r:4.3,rv:310,cr:2,w:5.5,h:2,d:5.9,ar:1,cols:[[`Black`,`#222`],[`Tortoise`,`#8a5a2b`]],sp:`Acetate frame, blue-light filtering lenses`,s:50},
{id:3,n:`Walnut Dining Table`,p:899,cat:`Home`,sub:`Dining`,src:`Shopify`,r:4.6,rv:41,cr:3,w:63,h:30,d:31,ar:1,cols:[[`Walnut`,`#6b4a32`],[`Oak`,`#b89a6a`]],sp:`Solid wood top, steel legs, assembly included`,s:8,shop:`Portland Woodworks`,v:0},
{id:4,n:`Nova ANC Headphones`,p:199,cat:`Tech`,sub:`Audio`,src:`Amazon`,r:4.4,rv:890,cr:1,w:7.5,h:8,d:3,ar:0,cols:[[`Graphite`,`#333`],[`White`,`#d9dde2`]],sp:`Active noise cancelling, 40-hour battery`,s:20},
{id:5,n:`Hand-Glazed Ceramic Tray`,p:48,cat:`Handmade`,sub:`Ceramics`,src:MP,sl:2,r:4.9,rv:87,cr:3,w:16,h:1.6,d:16,ar:1,cols:[[`Teal`,`#2a9d8f`],[`Cobalt`,`#2158d8`]],sp:`Stoneware glazed by hand, 16 in diameter`,s:6},
{id:6,n:`Northline S2 Smartwatch`,p:249,cat:`Tech`,sub:`Wearables`,src:`Shopify`,r:4.2,rv:152,cr:1,w:1.8,h:4.2,d:.7,ar:0,cols:[[`Steel`,`#9a9aa8`],[`Black`,`#222`]],sp:`AMOLED display, water resistant to 50 m`,s:15,shop:`Northline`,v:1},
{id:7,n:`Woven Wool Rug`,p:329,cat:`Handmade`,sub:`Textiles`,src:MP,sl:3,r:4.8,rv:59,cr:3,w:79,h:.5,d:55,ar:1,cols:[[`Cream`,`#e8dcc2`],[`Rust`,`#b5452f`]],sp:`100% wool, 79 × 55 in, hand woven`,s:4},
{id:8,n:`Cedar Lounge Chair`,p:449,cat:`Home`,sub:`Living room`,src:MP,sl:0,r:4.6,rv:33,cr:0,w:28,h:32,d:30,ar:1,cols:[[`Clay`,`#b5654a`],[`Sand`,`#c9b79c`],[`Olive`,`#6b705c`]],sp:`Cedar frame with wool seat cushion`,s:9},
{id:9,n:`Brass Round Mirror`,p:159,cat:`Home`,sub:`Decor`,src:MP,sl:1,r:4.4,rv:21,cr:0,w:24,h:24,d:1.5,ar:1,cols:[[`Brass`,`#b08d3c`],[`Black`,`#222`]],sp:`Brass frame, 24 in diameter`,s:5},
{id:10,n:`Stoneware Vase`,p:69,cat:`Handmade`,sub:`Ceramics`,src:MP,sl:2,r:4.7,rv:36,cr:3,w:8,h:16,d:8,ar:1,cols:[[`Clay`,`#c0674f`],[`Cobalt`,`#2158d8`]],sp:`Wheel-thrown stoneware, 16 in tall`,s:14},
{id:11,n:`Leather Pouf`,p:139,cat:`Home`,sub:`Living room`,src:MP,sl:4,r:4.5,rv:18,cr:3,w:18,h:13,d:18,ar:1,cols:[[`Cognac`,`#9a5a2b`],[`Natural`,`#e8dcc2`]],sp:`Full-grain leather, natural fill`,s:0},
{id:12,n:`Leather Weekender Bag`,p:189,cat:`Fashion`,sub:`Bags`,src:MP,sl:4,r:4.6,rv:44,cr:2,w:16,h:11,d:7,ar:1,cols:[[`Tan`,`#a8683a`],[`Black`,`#222`]],sp:`Full-grain leather, brass hardware, 36 L`,s:7},
{id:13,n:`Desk Speaker One`,p:129,cat:`Tech`,sub:`Audio`,src:MP,sl:5,r:4.5,rv:27,cr:1,w:5,h:8,d:5,ar:0,cols:[[`Walnut`,`#6b4a32`],[`Charcoal`,`#333`]],sp:`Bluetooth 5.3 speaker, 12-hour battery`,s:11}];
P.forEach(p=>{if(p.v===undefined)p.v=p.sl!==undefined?SELL[p.sl].v:1});
/* 3D models: [w,h,d,x,y,z,color] — m main, l light, d dark, g glass, k black */
const M={0:[[3,4,3,-34,-14.5,-14,`d`],[3,4,3,34,-14.5,-14,`d`],[3,4,3,-34,-14.5,14,`d`],[3,4,3,34,-14.5,14,`d`],[79,10,35,0,-8.5,0,`m`],[79,17,9,0,3,-13,`m`],[9,18,35,-35,-5,0,`m`],[9,18,35,35,-5,0,`m`],[59,6,26,0,-2.5,4,`l`]],
1:[[7,1.5,7,0,-8.2,0,`d`],[1,9,1,0,-2.5,0,`d`],[12,8,12,0,5,0,`m`]],
2:[[2.2,1.8,.3,-1.4,0,2.9,`m`],[2.2,1.8,.3,1.4,0,2.9,`m`],[.7,.3,.3,0,.5,2.9,`m`],[1.8,1.4,.1,-1.4,0,3,`g`],[1.8,1.4,.1,1.4,0,3,`g`],[.25,.25,5.5,-2.5,.5,.1,`m`],[.25,.25,5.5,2.5,.5,.1,`m`]],
3:[[63,2,31,0,14,0,`m`],[2.5,28,2.5,-29,0,-13,`d`],[2.5,28,2.5,29,0,-13,`d`],[2.5,28,2.5,-29,0,13,`d`],[2.5,28,2.5,29,0,13,`d`]],
4:[[6.5,.9,1.4,0,3.5,0,`d`],[.9,4,1.2,-3.1,1.3,0,`d`],[.9,4,1.2,3.1,1.3,0,`d`],[2,3.4,3,-3.4,-1.5,0,`m`],[2,3.4,3,3.4,-1.5,0,`m`],[.6,2.8,2.4,-2.2,-1.5,0,`l`],[.6,2.8,2.4,2.2,-1.5,0,`l`]],
5:[[15,.5,15,0,-.55,0,`m`],[16,1.2,.5,0,0,7.75,`m`],[16,1.2,.5,0,0,-7.75,`m`],[.5,1.2,15,-7.75,0,0,`m`],[.5,1.2,15,7.75,0,0,`m`],[10,.1,10,0,-.25,0,`l`]],
6:[[1.4,1.6,.25,0,1.4,0,`d`],[1.4,1.6,.25,0,-1.4,0,`d`],[1.8,1.8,.6,0,0,0,`m`],[1.4,1.4,.1,0,0,.33,`k`]],
7:[[79,.5,55,0,0,0,`m`],[79,.55,4,0,0,-18,`l`],[79,.55,4,0,0,18,`l`],[4,.55,55,-30,0,0,`l`],[4,.55,55,30,0,0,`l`]],
8:[[2,8,2,-11,-12,-11,`d`],[2,8,2,11,-12,-11,`d`],[2,8,2,-11,-12,11,`d`],[2,8,2,11,-12,11,`d`],[26,4,26,0,-6,0,`m`],[26,18,4,0,3,-11,`m`],[3,8,22,-13.5,-1,0,`m`],[3,8,22,13.5,-1,0,`m`],[22,3,22,0,-3.5,1,`l`]],
9:[[24,1.5,1.5,0,11.2,0,`m`],[24,1.5,1.5,0,-11.2,0,`m`],[1.5,24,1.5,-11.2,0,0,`m`],[1.5,24,1.5,11.2,0,0,`m`],[21,21,.3,0,0,0,`g`]],
10:[[8,9,8,0,-3.5,0,`m`],[4,4,4,0,4,0,`m`],[5.4,1,5.4,0,6.5,0,`l`]],
11:[[18,12,18,0,-.5,0,`m`],[16,1,16,0,6.5,0,`l`],[17,.5,17,0,-6.7,0,`d`]],
12:[[16,9,7,0,-.5,0,`m`],[16,3,7.2,0,4.5,0,`l`],[.8,5,.8,-4,8,0,`d`],[.8,5,.8,4,8,0,`d`],[8,.8,.8,0,10.5,0,`d`]],
13:[[5,8,5,0,0,0,`m`],[4,6,.2,0,0,2.6,`d`],[5,.5,5,0,4.2,0,`l`]]};
function mdl3(p,o={}){const ci=(o.col||0)%p.cols.length,k=Math.max(p.w,p.h,p.d),s=(o.size||100)/k*(o.z||1),C=p.cols[ci][1],
face=(W,H,t,b,c,op)=>`<i style="--c:${c};width:${W}px;height:${H}px;margin:${-H/2}px 0 0 ${-W/2}px;transform:${t};filter:brightness(${b})${op?`;opacity:${op}`:``}"></i>`;
const parts=M[p.id].map(([w,h,d,x,y,z,t])=>{w*=s;h*=s;d*=s;const c=t===`m`||t===`l`?C:t===`d`?`#3a3d44`:t===`g`?`#bcd6e6`:`#111`,b=t===`l`?1.22:1,op=t===`g`?.55:0;
return `<b style="transform:translate3d(${x*s}px,${-y*s}px,${z*s}px)">${face(w,h,`translateZ(${d/2}px)`,b,c,op)}${face(w,h,`rotateY(180deg) translateZ(${d/2}px)`,.7*b,c,op)}${face(d,h,`rotateY(90deg) translateZ(${w/2}px)`,.85*b,c,op)}${face(d,h,`rotateY(-90deg) translateZ(${w/2}px)`,.75*b,c,op)}${face(w,d,`rotateX(90deg) translateZ(${h/2}px)`,1.15*b,c,op)}${face(w,d,`rotateX(-90deg) translateZ(${h/2}px)`,.6*b,c,op)}</b>`}).join(``);
const rx=o.rx===undefined?-20:o.rx,ry=o.ry===undefined?`var(--ry,32deg)`:o.ry+`deg`;
return `<div class="mdl ${o.hv?`hv`:``}" ${o.id?`id="${o.id}"`:``} style="${o.id?`--ry:${o.ry}deg;`:``}transform:rotateX(${rx}deg) rotateY(${o.id?`var(--ry)`:ry})">${parts}</div>`}
const FX={threeD:false,ar:false}; /* mettre true pour réactiver la 3D et l’AR */
const catIcon=p=>CAT.find(c=>c.k===p.cat).ic;
const flat=(p,o)=>{const s=Math.max(36,o.size||100);return `<div class="flatv" style="width:${s}px;height:${s}px">${S.ph[p.id]?`<img alt="${esc(p.n)}" src="${S.ph[p.id]}">`:ic(catIcon(p),Math.round(s*.4))}</div>`};
function mdl(p,o={}){return FX.threeD?mdl3(p,o):flat(p,o)}
const tn=(p,o={})=>FX.threeD?tn3(p,o):`<div class="tn ${p.cat.toLowerCase()} ${o.cls||``}">${S.ph[p.id]?`<img alt="${esc(p.n)}" src="${S.ph[p.id]}">`:`<span class="phi">${ic(catIcon(p),o.size&&o.size<60?22:40)}</span>`}</div>`;
const tn3=(p,o={})=>`<div class="tn ${p.cat.toLowerCase()} ${o.cls||``}">${o.spin?`<div class="spin">${mdl(p,{size:o.size||100,col:o.col,rx:-14,ry:0})}</div>`:mdl(p,{size:o.size||100,col:o.col,hv:1})}</div>`;
const av=(c,n,s)=>`<span class="av" style="background:${c};width:${s}px;height:${s}px;font-size:${Math.round(s*.4)}px">${n[0]}</span>`;
const MODE={solo:`Single product`,cat:`Same category`,mix:`Mixed categories`},SZ=[[`Standard`,1,1],[`Compact`,.85,.9],[`Large`,1.15,1.15]];
const LV=[{cr:0,p:[0,1,9,8],m:`cat`,v:1284,t0:34,obj:`discover`},{cr:1,p:[4,6,13],m:`cat`,v:2210,t0:12,obj:`offers`},{cr:3,p:[5,7,10],m:`cat`,v:642,t0:58,obj:`auction`},{cr:2,p:[12,2],m:`cat`,v:388,t0:6,obj:`launch`},{cr:4,p:[1,9],m:`cat`,v:526,t0:21,obj:`support`}];
const S={page:`home`,pid:0,lv:0,fp:0,pause:0,cr:0,ct:`Products`,cat:`All`,sub:``,q:``,sort:`rel`,f:{max:1500,src:[MP,`Amazon`,`Shopify`],ar:0,st:0},cart:{},orders:[],tab:`Reviews`,col:0,sz:0,vm:`3D`,rot:[-16,30],chat:[],ai:[],fav:[],cmp:[],fol:[],pt:`Orders`,cm:`mix`,pp:`Overview`,nf:`All`,hcol:0,al:{},ap:[],rv:[],poll:[3,5,2],voted:-1,img:null,sr:0,srSel:-1,srTour:0,srStyle:`studio`,vf:[0,0,0],rvw:[],alo:0,ok:0,lf:`all`,lsort:`viewers`,lview:`grid`,lfol:0,lh:0,lt:`Chat`,rd:0,rxn:{heart:0,thumb:0,flame:0},faq:0,
tr:{view:0,rot:0,ar:0,add:0,out:0,order:0},mk:{sl:-1,max:1500,ver:0,st:0,ar:0,sort:`rel`,view:`grid`},
set:{theme:`system`,motion:0,units:`in`,city:0,n:{cmd:1,live:1,msg:1,prix:1}},
up:[{cr:1,t:`Tomorrow, 8:00 PM ET`,ti:`Audio & wearables`,p:[4,6],rem:0},{cr:2,t:`Saturday, 6:00 PM ET`,ti:`Eyewear of the season`,p:[2],rem:0},{cr:5,t:`Friday, 7:00 PM ET`,ti:`New arrival: Desk Speaker One`,p:[13],rem:0}],
N:[{t:`Emma went live: Home & decor`,ty:`live`,u:1,g:`live:0`},{t:`Price drop: Dune Table Lamp`,ty:`prix`,u:1,g:`product:1`},{t:`Welcome to ProdXperience`,ty:`sys`,u:0,g:`home`}],
qa:[{id:1,pid:0,q:`Is the cover machine washable?`,a:`Yes. The cover is removable and washable at 86°F (30°C).`},{id:2,pid:3,q:`What is the clearance under the tabletop?`,a:`25 inches.`}]};
Object.assign(S,{hold:[],watch:[],rep:[
{id:1,cr:0,ti:`Cozy living room, start to finish`,date:`Nov 28`,view:3120,peak:1480,carts:214,ord:96,rev:14820,hold:31,ret:[100,86,78,71],q:[`Does the cover come in a darker color?`,`Can I get the lamp without the shade?`],by:[{pid:0,rev:6240},{pid:1,rev:2310},{pid:9,rev:1980},{pid:8,rev:4290}],ch:[{pid:0,at:`0:00`},{pid:1,at:`6:00`},{pid:9,at:`12:00`},{pid:8,at:`18:00`}],pub:true},
{id:2,cr:1,ti:`Desk & audio setup under $500`,date:`Nov 25`,view:4580,peak:2210,carts:301,ord:128,rev:21640,hold:44,ret:[100,82,69],q:[`Does the headset work with two devices at once?`],by:[{pid:4,rev:9120},{pid:6,rev:7480},{pid:13,rev:5040}],ch:[{pid:4,at:`0:00`},{pid:6,at:`6:00`},{pid:13,at:`12:00`}],pub:true}],
hostLive:-1,qid:100,cam:null,rsel:0,rpv:0,view:0,browse:0,plan:{ti:``,mode:`mix`,ids:[],mins:{},notes:{},must:{}},pp:`Plan`,lt:`Chat`});
Object.assign(S.tr,{join:0,ask:0,hold:0});S.set.calm=0;S.set.budget=0;
const TITLES=[`Cozy living room, start to finish`,`Desk & audio setup under $500`,`Handmade finds: live auction`,`New arrivals: weekender bags & frames`,`Ask the brand: lighting & mirrors`];
LV.forEach((l,i)=>{l.id=i+1;l.title=TITLES[i];l.cur=0;l.mins=l.p.map(()=>6);l.hands=[];l.q=[{id:i*10+1,t:`Is it comfortable for long sessions?`,by:`Olivia`,votes:12,a:``,st:`open`},{id:i*10+2,t:`How long does shipping take?`,by:`Noah`,votes:7,a:`Most orders ship within 2 business days.`,st:`done`}];l.req=[];l.met={v:l.v,cart:0,ord:0,rev:0,hold:0,wait:0,save:0};l.reward={pct:5,min:2};l.mod={on:true,links:true,words:`scam,fake`};l.held=[];l.heldN=0});
Object.assign(LV[0],{goal:80,pinMsg:`Ask anything about sizing. I answer the top-voted questions first.`,poll:{q:`Which room should we style next?`,opts:[{t:`Bedroom`,v:41},{t:`Home office`,v:58},{t:`Entryway`,v:22}],open:true,voted:false}});
Object.assign(LV[1],{goal:50,pinMsg:`Offers end when they sell out. You can also hold any price for 24 hours.`,offers:{13:{pct:20,qty:20,claimed:7}}});
Object.assign(LV[2],{goal:3,aucDur:40,pinMsg:`Open auction. Bids are binding, late bids add 15 seconds, winners have 24 hours to pay.`,auc:{cur:0,lots:[{pid:5,start:20,inc:2,res:30,state:`open`,bid:24,bidder:`Bidder 12`,hist:[{who:`Bidder 12`,amt:24},{who:`Bidder 31`,amt:22}],end:Date.now()+40000,going:0},{pid:7,start:120,inc:10,res:180,state:`ready`,bid:0,bidder:``,hist:[],end:0,going:0},{pid:10,start:25,inc:3,res:35,state:`ready`,bid:0,bidder:``,hist:[],end:0,going:0}]}});
Object.assign(LV[3],{goal:100,rev:[true,false],pinMsg:`Fresh arrivals, revealed one at a time. Join the waitlist to hear first.`});
Object.assign(LV[4],{goal:20,pinMsg:`Official brand account. Ask about sizing, care and warranty, and I’ll show it on camera.`});
LV[4].q=[{id:41,t:`Can the lamp shade be replaced?`,by:`Ava`,votes:9,a:``,st:`open`},{id:42,t:`Does the mirror come with wall anchors?`,by:`Liam`,votes:6,a:`Yes. Wall anchors and a template are included in the box.`,st:`done`}];
Object.assign(S,{maxbid:{},tickets:[],hostAs:0});Object.assign(S.plan,{obj:`discover`,goal:0,offers:{},auc:{},dur:45,rw:{pct:5,min:5}});Object.assign(S,{coupons:[],stay:{},rewarded:{},added:{},sheet:``,min:0,hidePin:{},hideBundle:{},rwFlash:0,recapHtml:``});
S.rep.forEach((r,i)=>Object.assign(r,i?{obj:`offers`,goal:60,got:71}:{obj:`discover`,goal:80,got:96}));
S.ph={};
const KEY=`px9`,save=()=>{try{localStorage.setItem(KEY,JSON.stringify({c:S.cart,o:S.orders,f:S.fav,l:S.fol,n:S.N,q:S.qa,a:S.al,p:S.ap,pr:P.map(x=>x.p),st:P.map(x=>x.s),v:S.vf,rv:S.rvw,u:S.up,vp:P[3].v,set:S.set,ph:S.ph,hold:S.hold,watch:S.watch,rep:S.rep,tk:S.tickets,cp:S.coupons}))}catch(e){}};
try{const d=JSON.parse(localStorage.getItem(KEY)||`null`);if(d){S.cart=d.c;S.orders=d.o;S.fav=d.f;S.fol=d.l;S.N=d.n;S.qa=d.q;S.al=d.a;S.ap=d.p;S.vf=d.v;S.rvw=d.rv;S.up=d.u;P[3].v=d.vp;S.set=Object.assign(S.set,d.set||{});S.ph=d.ph||{};S.hold=d.hold||[];S.watch=d.watch||[];S.rep=d.rep||S.rep;S.tickets=d.tk||[];S.coupons=d.cp||[];P.forEach((x,i)=>{if(d.pr[i]!==undefined){x.p=d.pr[i];x.s=d.st[i]}})}}catch(e){}
const QS=[`How fast does it ship?`,`Does the color match the photos?`,`Can I pay in installments?`,`Love this one, adding to my cart`,`Are the dimensions exact?`,`Thanks for the demo`],NM=[`Sophia`,`Liam`,`Olivia`,`Noah`,`Ava`,`Ethan`];
const PG=[`home`,`lives`,`live`,`product`,`categories`,`creators`,`creator`,`cart`,`studio`,`notifications`,`profile`,`showroom`,`marketplace`,`settings`,`schedule`,`replays`,`replay`];
if(!FX.threeD)PG.splice(PG.indexOf(`showroom`),1);
const NAV=[[`home`,`Live`,`live`],[`schedule`,`Schedule`,`cal`],[`replays`,`Replays`,`play`],[`creators`,`Hosts`,`users`],[`studio`,`Studio`,`chart`]];
const NI={cmd:`package`,live:`live`,msg:`msg`,prix:`tag`,sys:`bell`};
