{
  const PHONE = '923058560868', EMAIL = 'almahmoodgroup1@gmail.com', KEY = 'almahmood-order';
  const $ = id => document.getElementById(id);
  const fields = ['who', 'city', 'note'];
  let list = [], fresh = '';

  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (Array.isArray(saved.list)) list = saved.list.filter(x => x && typeof x.name === 'string');
    fields.forEach(f => { if (typeof saved[f] === 'string') $(f).value = saved[f]; });
  } catch (e) { /* storage unavailable: the list still works for this visit */ }

  // Lines that start with # in products.js are headings, everything else is an item.
  const goods = c => c.items.filter(n => n[0] !== '#');
  const known = new Map(window.PRODUCTS.flatMap(goods).map(n => [n.toLowerCase(), n]));
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  const has = name => list.some(x => same(x.name, name));

  function message() {
    const out = ['Assalam o Alaikum, I need a quote from Al-Mahmood Enterprises.'];
    if (list.length) out.push('', ...list.map((x, i) => `${i + 1}. ${x.name}${x.qty ? ` - Qty: ${x.qty}` : ''}`));
    const v = f => $(f).value.trim();
    if (v('who') || v('city') || v('note')) out.push('');
    if (v('who')) out.push('Name: ' + v('who'));
    if (v('city')) out.push('Delivery city: ' + v('city'));
    if (v('note')) out.push('Note: ' + v('note'));
    return out.join('\n');
  }

  // Links are kept up to date so they work as ordinary links.
  function sync() {
    const text = encodeURIComponent(message());
    $('wa').href = `https://wa.me/${PHONE}?text=${text}`;
    $('mail').href = `mailto:${EMAIL}?subject=${encodeURIComponent('Quote request')}&body=${text.replace(/%0A/g, '%0D%0A')}`;
    const data = { list };
    fields.forEach(f => data[f] = $(f).value);
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }

  function draw() {
    $('lines').replaceChildren(...list.map(x => {
      const li = document.createElement('li');
      if (x.name === fresh) li.className = 'new';
      const name = document.createElement('span');
      name.textContent = x.name;
      const qty = document.createElement('label');
      qty.className = 'qty';
      const input = document.createElement('input');
      input.value = x.qty || '';
      input.maxLength = 20;
      input.placeholder = 'Qty';
      input.setAttribute('aria-label', 'Quantity of ' + x.name);
      input.oninput = () => { x.qty = input.value.trim(); sync(); };
      qty.append(input);
      const rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'rm'; rm.textContent = '×';
      rm.setAttribute('aria-label', 'Remove ' + x.name);
      rm.onclick = () => { remove(x.name); $('more').focus({ preventScroll: true }); };
      li.append(name, qty, rm);
      return li;
    }));
    fresh = '';
    $('empty').hidden = list.length > 0;
    $('pill').hidden = !list.length;
    $('pill').lastElementChild.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;
    $('pill').setAttribute('aria-label', `Your order: ${list.length} items`);
    $('cgo').textContent = list.length ? `Go to order (${list.length})` : 'Go to order';
    document.querySelectorAll('[data-item]').forEach(b => b.setAttribute('aria-pressed', has(b.dataset.item)));
    sync();
  }

  function add(name) {
    name = name.trim();
    if (!name) return false;
    // "20 office chairs" becomes the item "office chairs" with quantity 20.
    const m = name.match(/^(\d[\d,]*)\s+(.{2,})$/);
    const qty = m ? m[1] : '';
    if (m) name = m[2][0].toUpperCase() + m[2].slice(1);
    name = known.get(name.toLowerCase()) || name;
    const old = list.find(x => same(x.name, name));
    if (!old) { list.push({ name, qty }); fresh = name; }
    else if (qty) old.qty = qty;
    draw();
    return true;
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimer;
  function toast(text) {
    const t = $('toast');
    if ($('cat').open) $('cat').append(t); else document.body.append(t);
    t.textContent = text; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 1800);
  }
  // The chosen item flies into the order button.
  function fly(from, name) {
    if (calm || !from.animate) return;
    const a = from.getBoundingClientRect(), goal = $('cat').open ? $('cgo') : $('pill'), b = goal.getBoundingClientRect();
    const f = document.createElement('div');
    f.className = 'fly'; f.textContent = name;
    f.style.left = a.left + 'px'; f.style.top = a.top + 'px';
    ($('cat').open ? $('cat') : document.body).append(f);
    const dx = b.left + b.width / 2 - a.left - f.offsetWidth / 2, dy = b.top - a.top;
    f.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${Math.min(0, dy) - 60}px) rotate(-6deg)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: .4 }], { duration: 650, easing: 'cubic-bezier(.4,.1,.5,1)' })
      .onfinish = () => { f.remove(); goal.classList.remove('hit'); void goal.offsetWidth; goal.classList.add('hit'); };
  }
  function remove(name) { list = list.filter(x => !same(x.name, name)); draw(); }

  // One listener covers every product button: belt, category windows and search results.
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-item]');
    if (!b) return;
    const name = b.dataset.item;
    if (has(name)) { remove(name); toast(name + ' removed'); }
    else { add(name); fly(b, name); toast(name + ' added to your order'); }
  });
  $('ask').onsubmit = e => {
    e.preventDefault();
    if (add($('want').value)) { $('want').value = ''; $('order').scrollIntoView(); } else $('want').focus();
  };
  $('add').onsubmit = e => { e.preventDefault(); if (add($('more').value)) $('more').value = ''; $('more').focus(); };
  fields.forEach(f => $(f).addEventListener('input', sync));

  // Example requests type themselves into the empty hero field.
  const examples = ['20 office chairs', '50 bags of cement', 'A laptop and a printer', 'Uniforms for our staff', '100 printed bags', 'Tea, coffee and cups'];
  if (!calm) {
    let i = 0, n = 0, back = false;
    const tick = () => {
      const s = examples[i];
      n += back ? -1 : 1;
      $('want').placeholder = s.slice(0, n) || ' ';
      let wait = back ? 28 : 65;
      if (!back && n === s.length) { back = true; wait = 1900; }
      else if (back && n <= 0) { back = false; i = (i + 1) % examples.length; wait = 250; }
      setTimeout(tick, document.hidden ? 1500 : wait);
    };
    setTimeout(tick, 1600);
  }

  /* ---------- catalogue ---------- */
  const P = window.PRODUCTS, el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const chip = name => { const b = el('button', { type: 'button', textContent: name }); b.dataset.item = name; b.setAttribute('aria-pressed', has(name)); return b; };
  const picture = c => c.image ? `img/${c.image}.webp` : 'img/logo-mark.svg';

  P.forEach((c, i) => {
    const img = el('img', { src: picture(c), alt: '', loading: 'lazy', width: 1200, height: 900 });
    if (!c.image) img.className = 'nologo';
    const b = el('button', { type: 'button' }, img, el('span', { textContent: c.name }, el('small', { textContent: goods(c).length + ' items' })));
    b.setAttribute('aria-haspopup', 'dialog');
    b.onclick = () => openCat(i);
    $('quilt').append(b);
  });
  {
    const input = el('input', { id: 'other', maxLength: 120, autocomplete: 'off', placeholder: 'Type any item' });
    const form = el('form', {}, el('b', { textContent: 'Need something else?' }), el('div', { className: 'addline' }, input, el('button', { textContent: 'Add to order' })));
    input.setAttribute('aria-label', 'Any other item you need');
    [4, 3].forEach(n => form.style.setProperty('--s' + n, n - P.length % n));
    form.onsubmit = e => { e.preventDefault(); own(input, form); };
    $('quilt').append(form);
  }
  function own(input, from) {
    const name = input.value.trim();
    if (!name) return input.focus();
    add(name); fly(from.querySelector('button') || from, name); toast(name + ' added to your order');
    input.value = ''; input.focus();
  }

  let current = 0;
  function showCat(i) {
    current = (i + P.length) % P.length;
    const c = P[current];
    $('cname').textContent = c.name;
    $('cimg').src = picture(c); $('cimg').style.objectFit = c.image ? '' : 'contain';
    $('cown').value = ''; $('cown').placeholder = 'Search, or add your own item';
    fillCat();
    $('citems').closest('.in').scrollTop = 0; $('citems').closest('.pane').scrollTop = 0;
  }
  // Shows the category under its headings. Typing in the box narrows it down.
  function fillCat() {
    const c = P[current], q = $('cown').value.trim().toLowerCase(), out = [];
    const mine = list.filter(x => x.cat === c.name && !known.has(x.name.toLowerCase())).map(x => x.name);
    let head = '', row = null;
    const put = n => {
      if (n[0] === '#') { head = n.slice(1).trim(); row = null; return; }
      if (q && !(n + ' ' + head).toLowerCase().includes(q)) return;
      if (!row) { if (head) out.push(el('h3', { textContent: head })); out.push(row = el('div', { className: 'chips' })); }
      row.append(chip(n));
    };
    (mine.length ? ['# Added by you', ...mine] : []).concat(c.items).forEach(put);
    $('citems').replaceChildren(...out);
    $('cnone').hidden = out.length > 0;
  }
  $('cown').oninput = fillCat;
  function openCat(i) { showCat(i); $('cat').showModal(); }
  $('cx').onclick = () => $('cat').close();
  $('cprev').onclick = () => showCat(current - 1);
  $('cnext').onclick = () => showCat(current + 1);
  $('cgo').onclick = () => $('cat').close();
  $('cat').addEventListener('click', e => { if (e.target === $('cat')) $('cat').close(); });
  $('cat').addEventListener('close', () => document.body.append($('toast')));
  $('cadd').onsubmit = e => {
    e.preventDefault();
    const name = $('cown').value.trim();
    own($('cown'), $('cadd'));
    const x = name && list.find(y => same(y.name, name.replace(/^\d[\d,]*\s+/, '')));
    if (x) { x.cat = P[current].name; sync(); }
    fillCat();
  };

  /* ---------- search and A to Z ---------- */
  const every = P.flatMap(c => goods(c).map(name => ({ name, cat: c.name })));
  let letter = '';
  function find(all) {
    const q = $('q').value.trim(), low = q.toLowerCase(), box = $('found');
    document.querySelectorAll('#az button').forEach(b => b.setAttribute('aria-pressed', b.textContent === letter));
    box.hidden = !q && !letter;
    if (box.hidden) return box.replaceChildren();
    const words = low.split(/\s+/), hits = every.filter(x => letter ? x.name[0].toUpperCase() === letter : words.every(w => (x.name + ' ' + x.cat).toLowerCase().includes(w)));
    const names = [...new Set(hits.map(x => x.name))].sort((a, b) => (!letter && b.toLowerCase().includes(low)) - (!letter && a.toLowerCase().includes(low)) || a.localeCompare(b));
    const chips = el('div', { className: 'chips' }, ...names.slice(0, all === true ? names.length : 60).map(chip));
    if (q && !every.some(x => same(x.name, q))) chips.append(chip(q));
    box.replaceChildren(el('h3', { textContent: letter ? `${names.length} items starting with ${letter}` : names.length ? `${names.length} found for “${q}”` : `“${q}” isn’t listed yet. Add it and we’ll check it for you.` }), chips);
    if (names.length > 60 && all !== true) { const more = el('button', { type: 'button', className: 'ctl more', textContent: `Show all ${names.length}` }); more.onclick = () => find(true); box.append(more); }
  }
  for (let i = 65; i < 91; i++) {
    const L = String.fromCharCode(i), b = el('button', { type: 'button', textContent: L });
    b.disabled = !every.some(x => x.name[0].toUpperCase() === L);
    b.onclick = () => { letter = letter === L ? '' : L; $('q').value = ''; find(); };
    $('az').append(b);
  }
  $('q').oninput = () => { letter = ''; find(); };

  /* ---------- conveyor belt ---------- */
  for (const copy of [0, 1]) for (const [pic, name, h] of window.BELT) {
    const img = el('img', { src: `img/s-${pic}.webp`, alt: '' });
    img.style.height = h + 'px';
    const b = el('button', { type: 'button' }, img, el('span', { textContent: name }));
    b.dataset.item = name;
    const li = el('li', {}, b);
    if (copy) { li.setAttribute('aria-hidden', 'true'); b.tabIndex = -1; }
    $('run').append(li);
  }
  $('beltstop').onclick = () => { const off = $('belt').classList.toggle('off'); $('beltstop').textContent = off ? 'Start belt' : 'Stop belt'; };
  $('beltstop').removeAttribute('aria-pressed');

  /* ---------- warehouse pictures ---------- */
  {
    const s = $('slides'), move = d => s.scrollBy({ left: d * (s.firstElementChild.offsetWidth + 20), behavior: calm ? 'auto' : 'smooth' });
    const ends = () => { $('wprev').disabled = s.scrollLeft < 10; $('wnext').disabled = s.scrollLeft > s.scrollWidth - s.clientWidth - 10; };
    $('wprev').onclick = () => move(-1); $('wnext').onclick = () => move(1);
    s.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } });
    s.addEventListener('scroll', ends, { passive: true }); ends();
  }

  /* ---------- headline board ---------- */
  {
    const words = ['GENERATOR', 'LAPTOP', 'TRACTOR', 'SOFA SET', 'BANQUET', 'RICE SACK', 'FOOTBALL', 'WARDROBE', 'FORKLIFT'], abc = 'ABCDEFGHIJKLMNOPRSTUVWZ', board = $('flap');
    const cells = Array.from({ length: 9 }, () => board.appendChild(document.createElement('i')));
    const put = w => cells.forEach((c, i) => c.textContent = w[i] || '');
    put('FORKLIFT');
    const turn = word => cells.forEach((c, i) => {
      let n = 3 + i;
      const step = () => { c.textContent = n ? abc[Math.random() * abc.length | 0] : (word[i] || '').trim(); c.classList.remove('t'); void c.offsetWidth; c.classList.add('t'); if (n--) setTimeout(step, 55); };
      if (c.textContent !== (word[i] || '').trim() || word[i]) step();
    });
    // One pass through the words, then the board rests on FORKLIFT.
    if (!calm) { let k = 0; const next = () => { if (document.hidden) return setTimeout(next, 1000); turn(words[k++]); if (k < words.length) setTimeout(next, 2700); }; setTimeout(next, 1400); }
  }

  /* ---------- map ---------- */
  {
    const map = $('map'), NS = 'http://www.w3.org/2000/svg', full = [-30, -20, 1060, 860];
    const pins = [...map.querySelectorAll('.pin')], routes = [...map.querySelectorAll('.route')], regs = [...map.querySelectorAll('.reg')];
    let view = full.slice(), run = 0, area = '', touring = !calm, seen = false, timer;
    const setView = v => {
      view = v;
      map.setAttribute('viewBox', v.map(n => n.toFixed(1)).join(' '));
      map.style.setProperty('--p', Math.max(v[2] / map.clientWidth, v[3] / map.clientHeight) || 1);
      map.classList.toggle('small', map.clientWidth < 560);
    };
    const target = r => {
      if (r === 'all') return full;
      const b = regs.find(x => x.dataset.r === r).getBBox();
      let w = Math.max(b.width * 1.3, 190), h = w * 860 / 1060;
      if (h < b.height * 1.25) { h = b.height * 1.25; w = h * 1060 / 860; }
      return [b.x + b.width / 2 - w / 2, b.y + b.height / 2 - h / 2, w, h];
    };
    const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
    function show(r) {
      const id = ++run, from = view, to = target(r);
      area = r;
      map.classList.toggle('zoom', r !== 'all');
      regs.forEach(x => x.classList.toggle('on', x.dataset.r === r));
      document.querySelectorAll('#provs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === r));
      const mine = x => r === 'all' || x.dataset.r === r;
      pins.forEach(p => p.classList.toggle('up', p.dataset.c === 'Islamabad'));
      const go = routes.filter(mine);
      routes.forEach(x => x.style.strokeDashoffset = 1);
      const cities = pins.filter(p => mine(p) && (r !== 'all' || p.classList.contains('main'))).map(p => p.dataset.c);
      $('cities').replaceChildren(...cities.map((c, i) => { const b = el('button', { type: 'button', textContent: c }); b.style.animationDelay = i * 60 + 'ms'; b.setAttribute('aria-pressed', $('city').value === c); b.onclick = () => choose(c); return b; }));
      const land = x => pins.find(p => p.dataset.c === x.dataset.c).classList.add('up');
      $('parcels').replaceChildren();
      if (calm) { setView(to); go.forEach(x => { x.style.strokeDashoffset = 0; land(x); }); return; }
      const boxes = go.map(() => $('parcels').appendChild(document.createElementNS(NS, 'rect')));
      const len = go.map(x => x.getTotalLength()), gap = Math.min(130, 1800 / go.length), start = performance.now(), done = new Set();
      const frame = now => {
        if (id !== run) return;
        const t = now - start, z = Math.min(1, t / 900), e = ease(z);
        if (z < 1 || view !== to) setView(z < 1 ? from.map((v, i) => v + (to[i] - v) * e) : to);
        const p = parseFloat(map.style.getPropertyValue('--p')) || 1, s = 11 * p;
        go.forEach((x, i) => {
          const q = Math.min(1, Math.max(0, (t - 450 - i * gap) / 900)), k = ease(q);
          x.style.strokeDashoffset = 1 - k;
          const pt = x.getPointAtLength(len[i] * k), b = boxes[i];
          b.setAttribute('x', pt.x - s / 2); b.setAttribute('y', pt.y - s / 2); b.setAttribute('width', q > 0 && q < 1 ? s : 0); b.setAttribute('height', s);
          if (q === 1 && !done.has(i)) { done.add(i); land(x); }
        });
        if (done.size < go.length || z < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
    function choose(c) {
      stop();
      $('city').value = c; sync();
      pins.forEach(p => p.classList.toggle('sel', p.dataset.c === c));
      document.querySelectorAll('#cities button').forEach(b => b.setAttribute('aria-pressed', b.textContent === c));
      toast('Delivery city set to ' + c);
    }
    const order = ['all', 'punjab', 'sindh', 'balochistan', 'kp', 'gb', 'ajk'];
    const label = () => $('tour').textContent = touring ? 'Stop tour' : 'Play tour';
    function step() { clearTimeout(timer); if (!touring || !seen) return; show(order[(order.indexOf(area) + 1) % order.length]); timer = setTimeout(step, area === 'all' ? 5600 : 4600); }
    function stop() { touring = false; clearTimeout(timer); label(); }
    $('tour').removeAttribute('aria-pressed');
    $('tour').onclick = () => { touring = !touring; label(); step(); };
    $('provs').onclick = e => { const b = e.target.closest('button'); if (b) { stop(); show(b.dataset.r); } };
    map.addEventListener('click', e => {
      const p = e.target.closest('.pin'), g = e.target.closest('.reg');
      if (p) choose(p.dataset.c); else if (g) { stop(); show(g.dataset.r === area ? 'all' : g.dataset.r); }
    });
    label(); setView(full);
    if (calm) show('all');
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { if (touring) step(); else if (!area) show('all'); } else clearTimeout(timer); }, { threshold: .3 }).observe(map);
    new ResizeObserver(() => setView(view)).observe(map);
  }

  /* ---------- truck follows the scroll ---------- */
  {
    const road = document.querySelector('.road'), truck = $('truck'), steps = [...$('steps').children];
    const drive = () => {
      const r = road.getBoundingClientRect(), t = calm ? 1 : Math.min(1, Math.max(0, (innerHeight * .92 - r.top) / (innerHeight * .72)));
      const w = truck.offsetWidth, end = Math.max(road.clientWidth - w - 24, 0), start = -w * .75;
      truck.style.setProperty('--tx', start + (end - start) * t + 'px');
      steps.forEach((li, i) => li.classList.toggle('on', t >= [.18, .45, .7, .96][i]));
    };
    addEventListener('scroll', () => requestAnimationFrame(drive), { passive: true });
    addEventListener('resize', drive); truck.addEventListener('load', drive); drive();
  }

  const menu = document.querySelector('.menu'), nav = $('nav');
  const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });

  // The floating buttons step aside while the order form is on screen.
  new IntersectionObserver(([e]) => document.querySelector('.float').style.visibility = e.isIntersecting ? 'hidden' : '', { rootMargin: '-35% 0px -35% 0px' }).observe($('order'));

  draw();
}
