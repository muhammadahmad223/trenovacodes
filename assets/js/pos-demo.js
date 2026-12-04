/* TRENOvaCodes - live POS demo (home page) */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  if (!$('#posGrid')) return;

  const ITEMS = [
    { id: 1, n: 'Chicken Burger', p: 450, c: 'Fast Food', s: 12 },
    { id: 2, n: 'Zinger Wrap', p: 380, c: 'Fast Food', s: 10 },
    { id: 3, n: 'Club Sandwich', p: 350, c: 'Fast Food', s: 9 },
    { id: 4, n: 'Pizza Slice', p: 300, c: 'Fast Food', s: 4 },
    { id: 5, n: 'Crispy Fries', p: 180, c: 'Fast Food', s: 20 },
    { id: 6, n: 'Cold Coffee', p: 250, c: 'Drinks', s: 15 },
    { id: 7, n: 'Fresh Lemonade', p: 150, c: 'Drinks', s: 14 },
    { id: 8, n: 'Masala Chai', p: 80, c: 'Drinks', s: 25 },
    { id: 9, n: 'Chocolate Cake', p: 220, c: 'Bakery', s: 6 },
    { id: 10, n: 'Croissant', p: 160, c: 'Bakery', s: 3 },
    { id: 11, n: 'Donut', p: 120, c: 'Bakery', s: 12 }
  ];
  const CATS = ['All', 'Fast Food', 'Drinks', 'Bakery'];
  const cart = {}, sold = {};
  let cat = 'All', query = '', orders = 0, sales = 0, type = 'Dine-in';
  const fmt = n => 'Rs ' + n.toLocaleString('en-PK');
  const byId = id => ITEMS.find(i => i.id === +id);

  const drawCats = () => {
    $('#posCats').innerHTML = CATS.map(c => `<button type="button" class="${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
  };
  const drawGrid = () => {
    const list = ITEMS.filter(i => (cat === 'All' || i.c === cat) && i.n.toLowerCase().includes(query));
    $('#posGrid').innerHTML = list.map(i => {
      const q = cart[i.id] || 0, left = i.s - q, init = i.n.split(' ').map(w => w[0]).slice(0, 2).join('');
      return `<button type="button" class="pos-item c-${i.c.split(' ')[0].toLowerCase()}${left <= 0 ? ' out' : ''}" data-id="${i.id}"${left <= 0 ? ' disabled' : ''}>${q ? `<span class="pos-badge">${q}</span>` : ''}<span class="pos-mono">${init}</span><b>${i.n}</b><small>${fmt(i.p)}</small><em class="stock${left <= 3 ? ' low' : ''}">${left <= 0 ? 'Out of stock' : left + ' left'}</em></button>`;
    }).join('') || '<p class="p-3 mb-0">No items found.</p>';
  };
  const totals = () => {
    const sub = Object.keys(cart).reduce((s, id) => s + byId(id).p * cart[id], 0);
    const disc = Math.round(sub * (+$('#posDisc').value) / 100);
    return { sub, disc, total: sub - disc };
  };
  const drawCart = () => {
    const ids = Object.keys(cart);
    $('#posLines').innerHTML = ids.length ? ids.map(id => {
      const i = byId(id), q = cart[id];
      return `<div class="pos-line"><div><b>${i.n}</b><small>${fmt(i.p)} each</small></div>
        <div class="pos-qty"><button type="button" data-a="dec" data-id="${id}" aria-label="Decrease quantity">\u2212</button><span>${q}</span><button type="button" data-a="inc" data-id="${id}" aria-label="Increase quantity">+</button></div><b>${fmt(i.p * q)}</b></div>`;
    }).join('') : '<div class="pos-empty">Tap an item to start an order</div>';
    const t = totals();
    $('#posSub').textContent = fmt(t.sub);
    $('#posTotal').textContent = fmt(t.total);
    $('#posCount').textContent = ids.reduce((s, id) => s + cart[id], 0);
    $('#posPay').disabled = !ids.length;
    drawGrid();
  };
  const bump = (el, from, to, f) => {
    if (window.gsap) { const o = { v: from }; gsap.to(o, { v: to, duration: .8, onUpdate: () => { el.textContent = f(Math.round(o.v)); } }); } else { el.textContent = f(to); }
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  };

  $('#posCats').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.c; drawCats(); drawGrid();
  });
  $('#posSearch').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); drawGrid(); });
  $('#posGrid').addEventListener('click', e => {
    const b = e.target.closest('.pos-item'); if (!b) return;
    const id = b.dataset.id;
    if ((cart[id] || 0) >= byId(id).s) return;
    cart[id] = (cart[id] || 0) + 1;
    drawCart();
    const nb = document.querySelector('.pos-item[data-id="' + id + '"]');
    if (nb) nb.classList.add('pop');
  });
  $('#posLines').addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    const id = b.dataset.id;
    if (b.dataset.a === 'inc') { if (cart[id] < byId(id).s) cart[id]++; } else { cart[id]--; }
    if (cart[id] <= 0) delete cart[id];
    drawCart();
  });
  $('#posTypes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    type = b.dataset.t; [...$('#posTypes').children].forEach(x => x.classList.toggle('on', x === b));
  });
  $('#posDisc').addEventListener('change', drawCart);
  $('#posClear').addEventListener('click', () => { Object.keys(cart).forEach(k => delete cart[k]); drawCart(); });

  $('#posPay').addEventListener('click', () => {
    const ids = Object.keys(cart); if (!ids.length) return;
    const t = totals(), oldSales = sales;
    orders++; sales += t.total;
    ids.forEach(id => { sold[id] = (sold[id] || 0) + cart[id]; byId(id).s -= cart[id]; });
    const best = byId(Object.keys(sold).sort((a, b) => sold[b] - sold[a])[0]);
    bump($('#stOrders'), orders - 1, orders, String);
    bump($('#stSales'), oldSales, sales, fmt);
    $('#stBest').textContent = best.n;
    const now = new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
    $('#rcBody').innerHTML = `<div class="receipt"><div class="rc-brand">TRENOvaCodes POS</div><small>Demo Cafe &middot; Bahawalnagar</small>
      <div class="rc-meta"><span>#${1000 + orders}</span><span>${now}</span></div><div class="rc-row"><span>Order type</span><span>${type}</span></div><hr>
      ${ids.map(id => `<div class="rc-row"><span>${byId(id).n} x${cart[id]}</span><span>${fmt(byId(id).p * cart[id])}</span></div>`).join('')}<hr>
      <div class="rc-row"><span>Subtotal</span><span>${fmt(t.sub)}</span></div>
      ${t.disc ? `<div class="rc-row"><span>Discount</span><span>- ${fmt(t.disc)}</span></div>` : ''}
      <div class="rc-row rc-total"><span>Total</span><span>${fmt(t.total)}</span></div>
      <p class="rc-thanks">Thank you! Visit again.</p><div class="rc-bar"></div></div>`;
    ids.forEach(k => delete cart[k]); drawCart();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('posReceipt')).show();
  });
  $('#rcPrint').addEventListener('click', () => window.print());

  drawCats(); drawGrid(); drawCart();
})();
