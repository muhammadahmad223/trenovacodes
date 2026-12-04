/* TRENOvaCodes - premium.js (frontend only). Edit CLIENTS below with your real client names. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var page = location.pathname.split('/').pop() || 'index.html';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Replace these with your real clients (name, business type). */
  var CLIENTS = [
    ['Al-Madina Restaurant', 'Restaurant POS'], ['City Mart', 'Retail POS'], ['Noor Public School', 'School ERP'],
    ['Fresh Bakers', 'Bakery POS'], ['Star Pharmacy', 'Retail POS'], ['Model Town Traders', 'Custom Software'],
    ['Green Valley Academy', 'School ERP'], ['Royal Garments', 'Inventory ERP']
  ];

  /* preloader (once per session, short) */
  var seen = false; try { seen = sessionStorage.getItem('tc-pl'); sessionStorage.setItem('tc-pl', '1'); } catch (e) {}
  if (!seen && !calm) {
    var pl = document.createElement('div'); pl.id = 'preload';
    pl.innerHTML = '<div class="pl"><img src="assets/images/logo-icon.png" alt="" width="64" height="64"><span>TRENOVA <b style="color:var(--brand)">CODES</b></span><i></i></div>';
    document.body.appendChild(pl);
    var hide = function () { pl.classList.add('out'); setTimeout(function () { pl.remove(); }, 700); };
    addEventListener('load', function () { setTimeout(hide, 450); }); setTimeout(hide, 2500);
  }

  /* scroll progress */
  var bar = document.createElement('div'); bar.id = 'scrollBar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  }, { passive: true });

  /* whatsapp button */
  var wa = document.createElement('a'); wa.className = 'wa-float'; wa.target = '_blank'; wa.rel = 'noopener';
  wa.href = 'https://wa.me/923336308274?text=' + encodeURIComponent('Hello TRENOvaCodes, I want to discuss a project.');
  wa.setAttribute('aria-label', 'Chat on WhatsApp');
  wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.2.1.8-.1 1.3z"/></svg><span>WhatsApp</span>';
  document.body.appendChild(wa);

  /* soft gold cursor glow (mouse devices only) */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calm) {
    var g = document.createElement('div'); g.className = 'glow-cur'; g.setAttribute('aria-hidden', 'true'); document.body.appendChild(g);
    addEventListener('mousemove', function (e) { g.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, { passive: true });
  }

  /* hero visuals for inner pages */
  var L = '<svg class="line" viewBox="0 0 320 120" aria-hidden="true"><defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b82f6" stop-opacity=".35"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/></linearGradient></defs><path class="area" d="M0 98 C40 88 60 64 100 70 S160 100 200 56 S270 30 320 14 L320 120 L0 120Z"/><path class="draw" d="M0 98 C40 88 60 64 100 70 S160 100 200 56 S270 30 320 14"/><circle class="dot" cx="320" cy="14" r="6"/></svg>';
  var bars = function (n) { var v = [38, 55, 44, 70, 60, 82, 74, 96].slice(0, n || 8); return '<div class="hv-bars">' + v.map(function (h, i) { return '<i style="height:' + h + '%;--i:' + i + '"></i>'; }).join('') + '</div>'; };
  var ring = function (p) { return '<svg class="hv-ring" viewBox="0 0 84 84" aria-hidden="true"><circle class="tr" cx="42" cy="42" r="36"/><circle class="pg" cx="42" cy="42" r="36" style="stroke-dashoffset:' + (226 - 226 * p / 100) + '"/></svg>'; };
  var row = function (l, v, w, i) { return '<div class="hv-row"><span>' + l + '</span><b>' + v + '</b><u><s style="width:' + w + '%;--i:' + i + '"></s></u></div>'; };
  var VIZ = {
    'about.html': '<div class="hv"><span class="hv-chip a">Sales +24%</span><div class="hv-head"><span>Business overview</span><em>Live</em></div>' + L +
      '<div class="hv-kpis"><div><small>Sales</small><b>Rs <span data-n="48500">0</span></b></div><div><small>Orders</small><b data-n="128">0</b></div><div><small>Low stock</small><b data-n="12">0</b></div></div>' + bars(8) + '<span class="hv-chip b">Reports in 1 click</span></div>',
    'services.html': '<div class="hv-stack"><div class="hv"><span class="hv-chip a">POS online</span><div class="hv-head"><span>Restaurant POS</span><em>Live</em></div><div class="hv-flex">' + ring(82) + '<div><small>Tables in use</small><br><b style="font-size:1.5rem;color:var(--ink)"><span data-n="14">0</span> / 18</b></div></div></div>' +
      '<div class="hv"><div class="hv-head"><span>Retail stock</span><span>This week</span></div>' + row('Sold', '860 items', 86, 0) + row('Restocked', '540 items', 54, 1) + row('Low stock', '12 items', 18, 2) + '<span class="hv-chip b">Auto invoices</span></div></div>',
    'blog.html': '<div class="hv"><span class="hv-chip a">New every week</span><div class="hv-head"><span>Popular topics</span><em>Trending</em></div>' + row('Restaurant POS', '92%', 92, 0) + row('Inventory', '78%', 78, 1) + row('School ERP', '64%', 64, 2) + row('Automation', '51%', 51, 3) + L + '</div>'
  };
  var hero = $('.page-hero .glass');
  if (hero && VIZ[page]) {
    var copy = document.createElement('div'); copy.className = 'hero-copy';
    while (hero.firstChild) copy.appendChild(hero.firstChild);
    hero.classList.add('hero-split'); hero.appendChild(copy);
    var wrap = document.createElement('div'); wrap.className = 'hero-viz'; wrap.innerHTML = VIZ[page]; hero.appendChild(wrap);
  }

  /* clients marquee */
  $$('[data-clients]').forEach(function (m) {
    var item = function (c) { var ini = c[0].split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); return '<div class="client"><i>' + ini + '</i><span><b>' + c[0] + '</b><small>' + c[1] + '</small></span></div>'; };
    var html = CLIENTS.map(item).join('');
    m.innerHTML = '<div class="mq-track">' + html + html + '</div>';
  });

  /* count-up + start animations when visible (works on touch devices too) */
  var count = function (el) {
    var n = +el.dataset.n; if (calm) { el.textContent = n.toLocaleString(); return; }
    var t0 = performance.now();
    (function step(t) { var p = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString(); if (p < 1) requestAnimationFrame(step); })(t0);
  };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add('go'); $$('[data-n]', e.target).forEach(count); io.unobserve(e.target); });
  }, { threshold: .2 });
  $$('.hv').forEach(function (h) { io.observe(h); });

  /* magnetic buttons (mouse only) */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !calm) {
    $$('.btn-glow').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .15) + 'px,' + ((e.clientY - r.top - r.height / 2) * .25) + 'px)'; });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }
})();
