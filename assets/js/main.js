/* TRENOvaCodes - main.js */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const page = location.pathname.split('/').pop() || 'index.html';
  const root = document.documentElement;

  /* ---------- theme toggle (light / dark) ---------- */
  $('#themeToggle').addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t; root.dataset.bsTheme = t;
    try { localStorage.setItem('tc-theme', t); } catch (e) { /* ignore */ }
  });

  /* ---------- active navigation ---------- */
  $$('.site-header .nav-link').forEach(a => {
    const h = a.getAttribute('href');
    const on = h === page || (page === 'service-details.html' && h === 'services.html') || (page === 'blog-details.html' && h === 'blog.html');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
  });

  /* ---------- back to top + smooth anchors ---------- */
  const top = $('#backTop');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 500), { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  }));

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  const watch = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));

  /* ---------- contact form validation ---------- */
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;
    $('#formOk').classList.remove('d-none');
    form.reset(); form.classList.remove('was-validated');
    setTimeout(() => $('#formOk').classList.add('d-none'), 6000);
  });

  /* ---------- service details (reusable page) ---------- */
  if (page === 'service-details.html' && typeof SERVICES !== 'undefined') {
    const s = SERVICES.find(x => x.slug === params.get('service')) || SERVICES[0];
    document.title = s.title + ' | TRENOvaCodes Services';
    $('meta[name="description"]').content = s.short;
    $('#sdTitle').textContent = s.title;
    $('#sdIntro').textContent = s.intro;
    $('#sdCrumb .active').textContent = s.title;
    const slides = s.imgs.map((f, i) => `<div class="carousel-item${i ? '' : ' active'}"><img src="assets/images/${f}" class="d-block w-100" alt="${s.alts[i]}"></div>`).join('');
    $('#sdMedia').innerHTML = s.imgs.length > 1
      ? `<div id="sdCar" class="carousel slide" data-bs-ride="carousel"><div class="carousel-inner">${slides}</div>
         <button class="carousel-control-prev" type="button" data-bs-target="#sdCar" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span><span class="visually-hidden">Previous</span></button>
         <button class="carousel-control-next" type="button" data-bs-target="#sdCar" data-bs-slide="next"><span class="carousel-control-next-icon"></span><span class="visually-hidden">Next</span></button></div>`
      : s.imgs.length ? `<img src="assets/images/${s.imgs[0]}" alt="${s.alts[0]}">` : `<div class="shot">${s.mock}</div>`;
    $('#sdFeatures').innerHTML = s.features.map(f => `<div class="col-sm-6 col-lg-4 reveal"><div class="feature-item glass">${f}</div></div>`).join('');
    $('#sdBenefits').innerHTML = BENEFITS.map(b => `<div class="col-sm-6 reveal"><div class="benefit-item glass"><b>${b[0]}</b>${b[1]}</div></div>`).join('');
    $('#sdOthers').innerHTML = SERVICES.filter(x => x !== s).map(x => `<li><a href="service-details.html?service=${x.slug}">${x.title}</a></li>`).join('');
  }

  /* ---------- blog search + category filter ---------- */
  const bSearch = $('#blogSearch');
  if (bSearch) {
    let cat = 'All';
    const apply = () => {
      const q = bSearch.value.trim().toLowerCase();
      let shown = 0;
      $$('.blog-item').forEach(el => {
        const ok = (cat === 'All' || el.dataset.cat === cat) && el.textContent.toLowerCase().includes(q);
        el.dataset.match = ok ? '1' : '0';
        el.classList.toggle('d-none', !ok);
        if (ok) shown++;
      });
      $('#blogEmpty').classList.toggle('d-none', shown > 0);
      const reset = q === '' && cat === 'All';
      $('#blogPages').parentElement.classList.toggle('d-none', !reset);
      if (reset && window.tcBlogDraw) window.tcBlogDraw();
    };
    bSearch.addEventListener('input', apply);
    $$('#blogCats button').forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.c;
      $$('#blogCats button').forEach(x => x.classList.toggle('on', x === b));
      apply();
    }));
  }

  /* ---------- blog pagination ---------- */
  const items = $$('.blog-item');
  if (items.length) {
    const per = 3, pages = Math.ceil(items.length / per), nav = $('#blogPages');
    let p = 1;
    const draw = () => {
      if ($('#blogSearch') && ($('#blogSearch').value || $('#blogCats .on').dataset.c !== 'All')) return;
      items.forEach((el, i) => el.classList.toggle('d-none', Math.floor(i / per) + 1 !== p));
      nav.innerHTML = `<li class="page-item${p === 1 ? ' disabled' : ''}"><a class="page-link" href="#" data-p="${p - 1}">Previous</a></li>`
        + Array.from({ length: pages }, (_, i) => `<li class="page-item${p === i + 1 ? ' active' : ''}"><a class="page-link" href="#" data-p="${i + 1}">${i + 1}</a></li>`).join('')
        + `<li class="page-item${p === pages ? ' disabled' : ''}"><a class="page-link" href="#" data-p="${p + 1}">Next</a></li>`;
    };
    nav.addEventListener('click', e => {
      const a = e.target.closest('a[data-p]');
      if (!a) return;
      e.preventDefault(); p = +a.dataset.p; draw();
      $('#blogList').scrollIntoView({ behavior: 'smooth' });
    });
    window.tcBlogDraw = draw;
    draw();
  }

  /* ---------- blog details (reusable page) ---------- */
  if (page === 'blog-details.html' && typeof POSTS !== 'undefined') {
    const b = POSTS.find(x => x.slug === params.get('post')) || POSTS[0];
    document.title = b.title + ' | TRENOvaCodes Blog';
    $('meta[name="description"]').content = b.desc;
    $('#bdTitle').textContent = b.title;
    $('#bdCrumb .active').textContent = b.title;
    $('#bdMeta').textContent = 'By TRENOvaCodes Team  \u00b7  ' + b.date + '  \u00b7  ' + b.cat;
    $('#bdImg').src = 'assets/images/' + b.img; $('#bdImg').alt = b.alt;
    $('#bdBody').innerHTML = b.body.map(x => x[0] === 'ul' ? `<ul>${x[1].map(li => `<li>${li}</li>`).join('')}</ul>` : `<${x[0]}>${x[1]}</${x[0]}>`).join('');
    $('#bdRelated').innerHTML = POSTS.filter(x => x !== b).slice(0, 3).map(x => `<div class="col-md-4 reveal"><a class="card blog-card glass text-decoration-none h-100" href="blog-details.html?post=${x.slug}"><div class="blog-thumb"><img src="assets/images/${x.img}" width="800" height="500" alt="${x.alt}" loading="lazy"></div><div class="card-body"><span class="badge badge-cat mb-2">${x.cat}</span><h3 class="h6 text-body-emphasis">${x.title}</h3></div></a></div>`).join('');
  }
  watch();

  /* ---------- footer brand text fill (all pages, no GSAP needed) ---------- */
  const giant = $('.giant');
  if (giant) new IntersectionObserver(es => es.forEach(e => giant.classList.toggle('in', e.isIntersecting)), { threshold: .35 }).observe(giant);

  /* ---------- GSAP animations (home + about) ---------- */
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  if ($('.stage')) {
    const MOB = matchMedia('(max-width:991px)').matches;
    /* same 3D animation on desktop and mobile (smaller depth values on phones) */
    const D = MOB ? { ry: -12, rx: 4, pos: 10, erp: 50, rec: 90, recEnd: 140 } : { ry: -18, rx: 6, pos: 20, erp: 90, rec: 170, recEnd: 300 };
    gsap.set('.scene', { rotationY: D.ry, rotationX: D.rx });
    gsap.set('.panel-pos', { z: D.pos });
    gsap.set('.panel-erp', { z: D.erp });
    gsap.set('.panel-receipt', { z: D.rec });
    const heroScroll = () => {
      const st = { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1 };
      gsap.to('.scene', { rotationY: MOB ? 5 : 8, rotationX: -4, y: -30, ease: 'none', scrollTrigger: st });
      gsap.to('.panel-pos', { z: -40, ease: 'none', scrollTrigger: st });
      gsap.to('.panel-receipt', { z: D.recEnd, y: -30, ease: 'none', scrollTrigger: st });
    };
    const tot = { v: 0 };
    gsap.timeline({ delay: .2, onComplete: heroScroll })
      .from('.hero-title .ln span', { yPercent: 115, rotationX: -80, stagger: .14, duration: 1.1, ease: 'power4.out' })
      .from('.h-in', { y: 30, opacity: 0, stagger: .15, duration: .8 }, '-=.6')
      .from('.depth-layer', { z: MOB ? -350 : -600, opacity: 0, rotationY: 60, stagger: .2, duration: 1.4, ease: 'expo.out' }, '-=1.2')
      .from('.bars i', { scaleY: 0, stagger: .1, duration: .9, ease: 'back.out(1.6)' }, '-=.8')
      .to(tot, { v: 4450, duration: 2, ease: 'power2.out', onUpdate: () => { $('#tot').textContent = Math.round(tot.v).toLocaleString(); } }, '-=1.4');
    const words = ['Restaurant POS', 'Retail POS', 'School ERP', 'Mobile Apps', 'Custom Software']; let wi = 0;
    setInterval(() => {
      wi = (wi + 1) % words.length;
      const w = $('#rot');
      gsap.to(w, { yPercent: -100, opacity: 0, duration: .3, onComplete: () => { w.textContent = words[wi]; gsap.fromTo(w, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .35 }); } });
    }, 2400);
    $$('.cn').forEach(e => { const o = { v: 0 }; gsap.to(o, { v: +e.dataset.n, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: e, start: 'top 90%' }, onUpdate: () => e.textContent = Math.round(o.v) }); });
    gsap.from('.process-steps .ln', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.process-steps', start: 'top 70%', end: 'bottom 70%', scrub: 1 } });
  }

  /* leadership scene (about page): short pin, crisp switch between two people */
  if ($('.leadership-section')) {
    const F = $$('.leader-photo'), TX = $$('.leader-info'), tabs = $$('.leader-tabs button');
    let cur = -1, zi = 1;
    const show = i => {
      if (i === cur) return;
      const prev = cur; cur = i; zi++;
      const f = F[i], t = TX[i], dir = i > prev ? 1 : -1;
      gsap.killTweensOf([f, $('img', f), t, ...t.children]);
      gsap.set(f, { zIndex: zi });
      gsap.fromTo(f, { clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)', duration: .8, ease: 'power3.inOut' });
      gsap.fromTo($('img', f), { scale: 1.3 }, { scale: 1, duration: 1.3, ease: 'power2.out' });
      if (prev >= 0) { const pt = TX[prev]; gsap.killTweensOf(pt); gsap.to(pt, { opacity: 0, y: -30, duration: .3, onComplete: () => gsap.set(pt, { visibility: 'hidden' }) }); }
      gsap.set(t, { visibility: 'visible', opacity: 1, y: 0 });
      gsap.fromTo(t.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: .09, duration: .65, ease: 'power3.out', delay: prev >= 0 ? .2 : .1 });
      gsap.to('.ghost-word', { x: i ? -180 : 0, duration: 1.2, ease: 'power3.out' });
      tabs.forEach((b, k) => b.classList.toggle('on', k === i));
      $('#leaderNo').textContent = '0' + (i + 1);
    };
    tabs.forEach(b => b.addEventListener('click', () => show(+b.dataset.i)));
    gsap.matchMedia()
      .add('(min-width: 992px)', () => {
        ScrollTrigger.create({ trigger: '.leadership-section', start: 'top 70%', once: true, onEnter: () => show(0) });
        ScrollTrigger.create({ trigger: '.leadership-section', start: 'top top', end: '+=900', pin: true, anticipatePin: 1, onUpdate: s => show(s.progress > .5 ? 1 : 0) });
      })
      .add('(max-width: 991px)', () => {
        let on = false;
        ScrollTrigger.create({ trigger: '.leadership-section', start: 'top 75%', end: 'bottom top', onEnter: () => show(0), onToggle: s => on = s.isActive });
        const id = setInterval(() => { if (on) show(cur === 0 ? 1 : 0); }, 4500);
        return () => clearInterval(id);
      });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
