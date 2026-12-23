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
    $('pill').textContent = `Your order: ${list.length} ${list.length === 1 ? 'item' : 'items'}`;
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
    const old = list.find(x => same(x.name, name));
    if (!old) { list.push({ name, qty }); fresh = name; }
    else if (qty) old.qty = qty;
    draw();
    return true;
  }
  function remove(name) { list = list.filter(x => !same(x.name, name)); draw(); }

  document.querySelectorAll('[data-item]').forEach(b => b.onclick = () => has(b.dataset.item) ? remove(b.dataset.item) : add(b.dataset.item));
  $('ask').onsubmit = e => {
    e.preventDefault();
    if (add($('want').value)) { $('want').value = ''; $('order').scrollIntoView(); } else $('want').focus();
  };
  $('add').onsubmit = e => { e.preventDefault(); if (add($('more').value)) $('more').value = ''; $('more').focus(); };
  fields.forEach(f => $(f).addEventListener('input', sync));

  // Example requests type themselves into the empty hero field.
  const examples = ['20 office chairs', '50 bags of cement', 'A laptop and a printer', 'Uniforms for our staff', '100 printed bags', 'Tea, coffee and cups'];
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

  const menu = document.querySelector('.menu'), nav = $('nav');
  const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });

  // The floating buttons step aside while the order form is on screen.
  new IntersectionObserver(([e]) => document.querySelector('.float').style.visibility = e.isIntersecting ? 'hidden' : '', { rootMargin: '-35% 0px -35% 0px' }).observe($('order'));

  draw();
}
