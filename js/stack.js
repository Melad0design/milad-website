/* أقسام الأعمال كبطاقات متراكبة: القسم يثبت عند نهايته، والتالي يطلع من تحت ويغطيه. */
(() => {
  const host = document.querySelector('#portfolio .wrap');
  const cards = Array.from(document.querySelectorAll('.work-category'));
  if (!host || cards.length < 2) return;
  const wide = matchMedia('(min-width:901px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const TOP = 110, GAP = 24;
  const raf = fn => { let t = false; return () => { if (t) return; t = true; requestAnimationFrame(() => { t = false; fn(); }); }; };
  const enabled = () => wide.matches && !calm.matches;

  const place = raf(() => {
    const on = enabled();
    host.classList.toggle('work-stack', on);
    cards.forEach(c => {
      c.style.top = on ? Math.min(TOP, innerHeight - c.offsetHeight - GAP) + 'px' : '';
      if (!on) { c.style.transform = ''; c.style.removeProperty('--dim'); }
    });
    tick();
  });

  const tick = raf(() => {
    if (!enabled()) return;
    const covered = cards.map(() => 0);
    for (let i = 0; i < cards.length - 1; i++) {
      const c = Math.min(Math.max((innerHeight - cards[i + 1].getBoundingClientRect().top) / (innerHeight * 0.75), 0), 1);
      for (let k = 0; k <= i; k++) covered[k] += c;
    }
    cards.forEach((c, i) => {
      const v = Math.min(covered[i], 3);
      c.style.transform = v ? `scale(${(1 - 0.022 * v).toFixed(4)})` : '';
      c.style.setProperty('--dim', (0.16 * v).toFixed(3));
    });
  });

  const ro = 'ResizeObserver' in window ? new ResizeObserver(place) : null;
  cards.forEach(c => ro && ro.observe(c));
  addEventListener('resize', place);
  addEventListener('scroll', tick, { passive: true });
  addEventListener('load', place);
  wide.addEventListener && wide.addEventListener('change', place);
  calm.addEventListener && calm.addEventListener('change', place);
  place();
})();
