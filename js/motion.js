/* حركة وتفاعل — ميلاد. يعمل بدون أي مكتبات، ويحترم "تقليل الحركة". */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const raf = fn => { let t = false; return () => { if (t) return; t = true; requestAnimationFrame(() => { t = false; fn(); }); }; };

  /* 1) انتقال بين الصفحات */
  addEventListener('pageshow', () => document.body.classList.remove('leaving'));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = u.href; }, 230);
  });

  /* 2) شريط التقدّم + حالة الهيدر + حركة الشعار */
  const bar = document.createElement('div');
  bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const header = document.querySelector('header');
  const heroImg = document.querySelector('.hero-arabic-logo img');
  const onScroll = raf(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? Math.min(scrollY / max, 1).toFixed(4) : 0);
    if (header) header.classList.toggle('scrolled', scrollY > 40);
    if (heroImg && scrollY < innerHeight) heroImg.style.translate = `0 ${Math.min(scrollY * 0.1, 60)}px`;
  });
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  if (!('IntersectionObserver' in window)) return;

  /* 3) ظهور تدريجي للأقسام الباقية */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  }), { threshold: .08, rootMargin: '0px 0px -5% 0px' });
  $$('.about > div, .about-copy p, .about-bottom, .contact-copy > *, #contact-form, .case > *, footer .wrap').forEach((el, i) => {
    if (el.classList.contains('reveal-ready')) return;
    const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
    el.style.setProperty('--reveal-delay', `${(sibs.indexOf(el) % 4) * 80}ms`);
    el.classList.add('reveal-ready');
    io.observe(el);
  });

  /* 4) عدّاد الأرقام */
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    co.unobserve(en.target);
    const el = en.target, end = parseInt(el.dataset.final, 10), t0 = performance.now(), dur = 1200;
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1), v = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * v);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('.about-bottom strong').forEach(el => {
    const n = parseInt(el.textContent, 10);
    if (!isNaN(n)) { el.dataset.final = n; co.observe(el); }
  });

  /* 5) سكرول سباي للقائمة العلوية */
  const links = $$('nav a[href^="#"]').filter(a => a.getAttribute('href').length > 1);
  if (links.length) {
    const map = new Map(links.map(a => [document.querySelector(a.getAttribute('href')), a]).filter(([s]) => s));
    const so = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
      const a = map.get(en.target); if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, s) => so.observe(s));
  }

  /* بطاقات الخدمات المتراكبة: اللي ينغطّى منها يصغر ويخفت شوي */
  const stack = $$('.stack-card');
  if (stack.length > 1) {
    const mq = matchMedia('(min-width:901px)');
    const layout = raf(() => {
      if (!mq.matches) { stack.forEach(c => { c.style.transform = ''; c.style.filter = ''; }); return; }
      const covered = stack.map(() => 0);
      for (let i = 0; i < stack.length - 1; i++) {
        const next = stack[i + 1];
        const stickyTop = parseFloat(getComputedStyle(next).top) || 0;
        const dist = next.getBoundingClientRect().top - stickyTop;
        const t = Math.min(Math.max(1 - dist / (innerHeight * 0.55), 0), 1);
        for (let k = 0; k <= i; k++) covered[k] += t;
      }
      stack.forEach((c, i) => {
        const v = covered[i];
        c.style.transform = v ? `scale(${(1 - 0.035 * v).toFixed(4)})` : '';
        c.style.filter = v ? `brightness(${(1 - 0.12 * v).toFixed(3)})` : '';
      });
    });
    addEventListener('scroll', layout, { passive: true });
    addEventListener('resize', layout);
    layout();
  }

  if (!fine) return;

  /* 6) ميلان البطاقات + إضاءة تتبع المؤشر */
  $$('.category-grid .project').forEach(el => {
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || !el.classList.contains('visible')) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      el.classList.add('tilting');
      el.style.transform = `perspective(900px) rotateX(${((.5 - y) * 4).toFixed(2)}deg) rotateY(${((x - .5) * 4).toFixed(2)}deg) translateY(-5px)`;
    });
    el.addEventListener('pointerleave', () => { el.classList.remove('tilting'); el.style.transform = ''; });
  });

  /* 7) أزرار مغناطيسية */
  $$('.button').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(((e.clientX - r.left) / r.width - .5) * 10).toFixed(1)}px ${(((e.clientY - r.top) / r.height - .5) * 8).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
})();
;(function(){document.querySelectorAll('.icon-btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px');});});})();
