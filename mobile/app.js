// Coque « application » : navigation, barre du haut, live plein écran
(() => {
  const phone = matchMedia('(max-width: 860px)').matches
    || (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 600);
  if (!phone) return;
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = 'app.css';
  document.head.appendChild(css);
  const splash = document.createElement('div');
  splash.className = 'splash';
  splash.innerHTML = '<i>▶</i><b>ProdXperience</b>';
  document.body.appendChild(splash);
  setTimeout(() => splash.remove(), 1500);
  const add = (k, v) => { if (!IC[k]) IC[k] = v; };
  add('home', '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/>');
  add('share', '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>');
  add('user', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>');

  const TITLES = { home: 'ProdXperience', livenow: '', following: 'Following', offers: 'Shop', auctions: 'Shop', launches: 'Shop', events: 'Shop', cart: 'Cart', me: 'Me', profile: 'Profile', product: 'Product', replays: 'Replays', replay: 'Replay', schedule: 'Schedule', creators: 'Hosts', creator: 'Host', hub: 'Host space', studio: 'Studio', settings: 'Settings', notifications: 'Notifications', marketplace: 'Marketplace', workspace: 'Team' };
  const ROOTS = ['home', 'offers', 'hub', 'cart', 'me'];
  const PARENT = { auctions: 'offers', launches: 'offers', events: 'offers' };

  NAV.splice(0, NAV.length, ['home', 'Explore', 'live'], ['offers', 'Shop', 'tag'],
    ['hub', 'Studio', 'play'], ['cart', 'Cart', 'cart'], ['me', 'Profile', 'user']);
  // Accueil d'application : recherche, onglets, grandes cartes live
  const webHome = home;
  let tab = 'you';
  // Vignettes dessinées (pas de vraies vidéos dans la démo)
  const SCENES = {
    discover: ['#3b2f63', '#c06a4a', '<rect x="60" y="96" width="200" height="52" rx="16" fill="#f1d9c4"/><rect x="44" y="112" width="232" height="44" rx="14" fill="#d9b59a"/><rect x="262" y="52" width="5" height="100" fill="#2b2238"/><path d="M244 56h42l-8-26h-26z" fill="#ffd98a"/>'],
    offers: ['#101d4a', '#2f7de1', '<rect x="78" y="48" width="164" height="94" rx="8" fill="#0b1024"/><rect x="86" y="56" width="148" height="78" fill="#4cc3ff" opacity=".55"/><rect x="36" y="146" width="248" height="10" rx="4" fill="#c9d4ff"/><path d="M252 124a20 20 0 0 1 40 0v18h-9v-16a11 11 0 0 0-22 0v16h-9z" fill="#fff"/>'],
    auction: ['#0f3b33', '#d9a35b', '<path d="M92 84h48l-8 24c18 10 18 46-4 52h-24c-22-6-22-42-4-52z" fill="#f4e3c8"/><ellipse cx="208" cy="142" rx="54" ry="14" fill="#8fc7b5"/><rect x="194" y="92" width="28" height="48" rx="12" fill="#e9b98a"/>'],
    support: ['#3a2410', '#f0a43a', '<path d="M128 56h64l18 46h-100z" fill="#fff0c9"/><rect x="156" y="102" width="8" height="48" fill="#2b1a0a"/><rect x="130" y="148" width="60" height="9" rx="4" fill="#2b1a0a"/><circle cx="160" cy="104" r="64" fill="#ffd27a" opacity=".18"/>'],
    launch: ['#2c1052', '#d24a8f', '<path d="M108 92h104l12 62H96z" fill="#f6c9a8"/><path d="M132 92V78a28 28 0 0 1 56 0v14" fill="none" stroke="#f6c9a8" stroke-width="9"/><circle cx="250" cy="52" r="5" fill="#fff"/><circle cx="72" cy="74" r="4" fill="#fff"/>']
  };
  const art = o => { const s = SCENES[o] || SCENES.discover; return `<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g-${o}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${s[0]}"/><stop offset="1" stop-color="${s[1]}"/></linearGradient></defs><rect width="320" height="190" fill="url(#g-${o})"/>${s[2]}<rect y="156" width="320" height="34" fill="#000" opacity=".22"/></svg>`; };
  const card = ([l, i]) => { const c = CR[l.cr]; return `<article class="vc" data-a="live" data-i="${i}" tabindex="0" role="link">
    <div class="vt">${art(l.obj)}<span class="vtag">${OBJL[l.obj] || l.obj}</span><span class="vw"><i></i>${(l.v / 1000 >= 1 ? (l.v / 1000).toFixed(1) + 'k' : l.v)} watching</span><span class="vl">LIVE</span></div>
    <div class="vm">${av(c.c, c.n, 36)}<div><b>${esc(l.title)}</b><span>${c.n} · ${c.f}</span><em>Started ${l.t0} min ago</em></div></div></article>`; };
  home = function () {
    if (S.q) return webHome();
    let list = LV.map((l, i) => [l, i]);
    if (tab === 'now') list.sort((a, b) => b[0].v - a[0].v);
    if (tab === 'follow') list = list.filter(([l]) => S.fol.includes(l.cr));
    return `<div class="vtabs">${[['follow', 'Following'], ['you', 'For you'], ['now', `Live now <small>${LV.length}</small>`], ['replays', 'Replays']].map(([k, t]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      ${list.map(card).join('') || '<div class="card mut">Follow a host to see their lives here.</div>'}`;
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab]');
    if (!t) return;
    if (t.dataset.tab === 'replays') { go('replays'); return; }
    tab = t.dataset.tab; render();
  });
  // Thème sombre, comme une application vidéo
  S.set.theme = 'dark'; theme();
  window.PX.me = () => `<div class="me-list">${[['profile', 'user', 'Orders and profile'], ['following', 'heart', 'Following'], ['notifications', 'bell', 'Notifications'], ['schedule', 'cal', 'Schedule'], ['replays', 'play', 'Replays'], ['creators', 'users', 'Hosts'], ['marketplace', 'store', 'Marketplace'], ['hub', 'package', 'Host space'], ['studio', 'chart', 'Studio'], ['settings', 'sliders', 'Settings']]
    .map(([p, i, t]) => `<button data-a="go" data-i="${p}">${ic(i, 20)}<span>${t}</span>›</button>`).join('')}</div>`;
  PG.push('me');

  const bar = document.createElement('div');
  bar.className = 'mtop';
  document.querySelector('header').prepend(bar);
  const find = document.createElement('button');
  find.className = 'mbtn2';
  find.setAttribute('aria-label', 'Search');
  find.style.marginLeft = 'auto';
  find.innerHTML = ic('search', 22);
  bar.after(find);
  find.onclick = () => document.body.classList.toggle('search');

  const live = document.createElement('button');
  live.className = 'golive';
  live.innerHTML = '• Go live';
  live.onclick = () => openCamera();
  const bell = document.createElement('button');
  bell.className = 'mbtn2 bell';
  bell.setAttribute('aria-label', 'Notifications');
  bell.innerHTML = ic('bell', 22);
  bell.onclick = () => go('notifications');
  find.after(live, bell);
  let page = '';
  function actions() {
    const p = document.getElementById('player');
    if (!p || p.querySelector('.acts')) return;
    p.insertAdjacentHTML('beforeend', `<div class="acts">
      <button class="x" data-m="close" aria-label="Close live">${ic('x', 22)}</button>
      <button data-m="like" aria-label="Like">${ic('heart', 24)}</button>
      <button data-m="chat" aria-label="Chat and lineup">${ic('msg', 24)}</button>
      <button data-m="cart" aria-label="Cart">${ic('cart', 24)}</button>
      <button data-m="poll" aria-label="Host poll">${ic('chart', 24)}</button>
      <button data-m="share" aria-label="Share">${ic('share', 24)}</button>
      <button data-m="tools" aria-label="Tools">${ic('sliders', 24)}</button></div>`);
  }
  function sync() {
    if (S.page !== page) {
      page = S.page;
      document.body.dataset.p = page;
      document.body.classList.remove('search', 'chat-open', 'poll');
      bar.innerHTML = (ROOTS.includes(page) ? '' : '<button class="mbtn2" data-m="back" aria-label="Back">‹</button>') + `<b>${TITLES[page] || ''}</b>`;
    }
    const cur = document.querySelector(`#side [data-i="${PARENT[page] || page}"]`);
    if (cur && cur.getAttribute('aria-current') !== 'page') cur.setAttribute('aria-current', 'page');
    actions();
    if (page === 'hub' && !document.querySelector('.camgo')) {
      const b = document.createElement('button');
      b.className = 'camgo'; b.textContent = 'Camera check before going live';
      b.onclick = () => openCamera();
      document.getElementById('app').prepend(b);
    }
    const c = document.querySelector('#side [data-i="cart"]');
    const n = Object.values(S.cart).reduce((a, b) => a + b, 0);
    let badge = c && c.querySelector('.badge-c');
    if (c && n && !badge) { badge = document.createElement('em'); badge.className = 'badge-c'; c.appendChild(badge); }
    if (badge && badge.textContent !== String(n || '')) badge.textContent = n || '';
  }
  // L'onglet central ouvre le live le plus regardé
  document.addEventListener('click', e => {
    if (!e.target.closest('#side [data-i="livenow"]')) return;
    e.stopPropagation(); e.preventDefault();
    go('live:' + LV.map((l, i) => [l.v, i]).sort((a, b) => b[0] - a[0])[0][1]);
  }, true);
  new MutationObserver(sync).observe(document.getElementById('app'), { childList: true, subtree: true });
  new MutationObserver(sync).observe(document.getElementById('side'), { childList: true });

  const step = d => go('live:' + ((S.lv + d + LV.length) % LV.length));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-m]');
    if (!b) {
      if (document.body.classList.contains('chat-open') && !e.target.closest('#lpanel')) document.body.classList.remove('chat-open');
      return;
    }
    e.stopPropagation();
    const p = document.getElementById('player');
    const m = b.dataset.m;
    if (m === 'back') history.back();
    if (m === 'close') go('home');
    if (m === 'like') p.querySelector('.ov-rail [data-a="rx"]')?.click();
    if (m === 'chat') document.body.classList.toggle('chat-open');
    if (m === 'share') share(document.getElementById('app').querySelector('h2')?.textContent || 'ProdXperience');
    if (m === 'poll') document.body.classList.toggle('poll');
    if (m === 'tools') p.querySelector('.ytools')?.click();
    if (m === 'cart') {
      const t = document.createElement('button');
      t.dataset.a = 'sheet'; t.dataset.i = 'cart';
      document.body.appendChild(t); t.click(); t.remove();
    }
  }, true);

  // Balayage vertical : live suivant ou précédent
  let y0 = null, x0 = 0;
  document.addEventListener('touchstart', e => {
    const ok = e.target.closest('#player') && !e.target.closest('.glass,.sheet,.radial,.acts,button,input');
    y0 = ok ? e.touches[0].clientY : null;
    x0 = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (y0 === null) return;
    const dy = e.changedTouches[0].clientY - y0, dx = e.changedTouches[0].clientX - x0;
    y0 = null;
    if (Math.abs(dy) > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) step(dy < 0 ? 1 : -1);
  }, { passive: true });

  // Partage natif du téléphone, avec copie du lien en secours
  async function share(title) {
    const data = { title, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); toast('Link copied'); }
    } catch (e) { if (e.name !== 'AbortError') toast('Sharing is not available here'); }
  }

  // Aperçu caméra réel avant un live (rien n'est diffusé ni enregistré)
  let stream = null;
  async function openCamera(facing = 'user') {
    closeCamera();
    const box = document.createElement('div');
    box.className = 'cam';
    box.innerHTML = '<video autoplay playsinline muted></video><p></p><nav><button data-c="flip">Flip camera</button><button data-c="studio">Open Studio</button><button data-c="close">Close</button></nav>';
    document.body.appendChild(box);
    box.onclick = e => {
      const c = e.target.dataset.c;
      if (c === 'flip') openCamera(facing === 'user' ? 'environment' : 'user');
      if (c === 'close') closeCamera();
      if (c === 'studio') { closeCamera(); go('studio'); }
    };
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
      if (!box.isConnected) { s.getTracks().forEach(t => t.stop()); return; }
      stream = s;
      const v = box.querySelector('video');
      v.srcObject = s;
      v.classList.toggle('front', facing === 'user');
      box.querySelector('p').textContent = '';
    } catch (e) {
      box.querySelector('p').textContent = 'Camera access was refused or is not available. Allow the camera in your browser settings, then try again.';
    }
  }
  function closeCamera() {
    stream?.getTracks().forEach(t => t.stop());
    stream = null;
    document.querySelector('.cam')?.remove();
  }
  addEventListener('hashchange', closeCamera);

  // Vibration courte sur les actions d'achat et le like
  document.addEventListener('click', e => {
    if (e.target.closest('[data-a="add"],[data-a="bid"],[data-m="like"]')) navigator.vibrate?.(15);
  }, true);

  // Glisser vers le bas pour fermer le chat
  let top0 = null;
  document.addEventListener('touchstart', e => {
    const panel = e.target.closest('#lpanel');
    top0 = panel && panel.scrollTop === 0 ? e.touches[0].clientY : null;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (top0 !== null && e.changedTouches[0].clientY - top0 > 90) document.body.classList.remove('chat-open');
    top0 = null;
  }, { passive: true });

  render();
  sync();
})();
