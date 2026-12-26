// Coque « application » : navigation, barre du haut, live plein écran
(() => {
  const phone = matchMedia('(max-width: 860px)');
  if (!phone.matches) return;
  const add = (k, v) => { if (!IC[k]) IC[k] = v; };
  add('home', '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/>');
  add('user', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>');

  const TITLES = { home: 'ProdXperience', following: 'Following', offers: 'Shop', auctions: 'Shop', launches: 'Shop', events: 'Shop', cart: 'Cart', me: 'Me', profile: 'Profile', product: 'Product', replays: 'Replays', replay: 'Replay', schedule: 'Schedule', creators: 'Hosts', creator: 'Host', hub: 'Host space', studio: 'Studio', settings: 'Settings', notifications: 'Notifications', marketplace: 'Marketplace', workspace: 'Team' };
  const ROOTS = ['home', 'following', 'offers', 'cart', 'me'];
  const PARENT = { auctions: 'offers', launches: 'offers', events: 'offers' };

  NAV.splice(0, NAV.length, ['home', 'Home', 'home'], ['following', 'Following', 'heart'],
    ['offers', 'Shop', 'tag'], ['cart', 'Cart', 'cart'], ['me', 'Me', 'user']);
  window.PX.me = () => `<div class="me-list">${[['profile', 'user', 'Orders and profile'], ['notifications', 'bell', 'Notifications'], ['schedule', 'cal', 'Schedule'], ['replays', 'play', 'Replays'], ['creators', 'users', 'Hosts'], ['marketplace', 'store', 'Marketplace'], ['hub', 'package', 'Host space'], ['studio', 'chart', 'Studio'], ['settings', 'sliders', 'Settings']]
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

  let page = '';
  function actions() {
    const p = document.getElementById('player');
    if (!p || p.querySelector('.acts')) return;
    p.insertAdjacentHTML('beforeend', `<div class="acts">
      <button class="x" data-m="close" aria-label="Close live">${ic('x', 22)}</button>
      <button data-m="like" aria-label="Like">${ic('heart', 24)}</button>
      <button data-m="chat" aria-label="Chat and lineup">${ic('msg', 24)}</button>
      <button data-m="cart" aria-label="Cart">${ic('cart', 24)}</button>
      <button data-m="tools" aria-label="Tools">${ic('sliders', 24)}</button></div>`);
  }
  function sync() {
    if (S.page !== page) {
      page = S.page;
      document.body.dataset.p = page;
      document.body.classList.remove('search', 'chat-open');
      bar.innerHTML = (ROOTS.includes(page) ? '' : '<button class="mbtn2" data-m="back" aria-label="Back">‹</button>') + `<b>${TITLES[page] || ''}</b>`;
    }
    const cur = document.querySelector(`#side [data-i="${PARENT[page] || page}"]`);
    if (cur && cur.getAttribute('aria-current') !== 'page') cur.setAttribute('aria-current', 'page');
    actions();
  }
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

  render();
  sync();
})();
