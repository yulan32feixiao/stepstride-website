/* StepStride — Version H. Small, dependency-free interactions. */
(() => {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.site-nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header state + active section */
  const targets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    const marker = window.scrollY + (header ? header.offsetHeight : 0) + 120;
    let current = '';
    for (const s of targets) if (s.offsetTop <= marker) current = s.id;
    for (const a of navLinks) a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* Mobile nav */
  if (nav && navToggle) {
    const setOpen = (open) => { nav.dataset.open = String(open); navToggle.setAttribute('aria-expanded', String(open)); };
    setOpen(false);
    navToggle.addEventListener('click', () => setOpen(nav.dataset.open !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target instanceof Element && e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.dataset.open === 'true') { setOpen(false); navToggle.focus(); } });
  }

  /* Reveal on scroll (bars grow when their block becomes visible) */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  }

  /* Tooltips for chart marks: hover and keyboard focus */
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  let active = null;
  function place(x, y) {
    const r = tip.getBoundingClientRect();
    let left = x + 14, top = y + 14;
    if (left + r.width > window.innerWidth - 8) left = x - r.width - 14;
    if (top + r.height > window.innerHeight - 8) top = y - r.height - 14;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
  }
  function show(el, x, y) {
    active = el;
    tip.textContent = el.getAttribute('data-tip');
    tip.classList.add('on');
    place(x, y);
  }
  function hide() { active = null; tip.classList.remove('on'); }
  document.querySelectorAll('[data-tip]').forEach((el) => {
    el.addEventListener('mouseenter', (e) => show(el, e.clientX, e.clientY));
    el.addEventListener('mousemove', (e) => { if (active === el) place(e.clientX, e.clientY); });
    el.addEventListener('mouseleave', hide);
    el.addEventListener('focus', () => { const r = el.getBoundingClientRect(); show(el, r.left + r.width / 2, r.bottom); });
    el.addEventListener('blur', hide);
  });
  window.addEventListener('scroll', () => { if (active && document.activeElement !== active) hide(); }, { passive: true });

  /* LinkPod 3D viewer: load only when asked (keeps the page light) */
  document.querySelectorAll('.viewer-play[data-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.viewer');
      const frame = document.createElement('iframe');
      frame.src = btn.getAttribute('data-src');
      frame.title = 'LinkPod 3D concept model — interactive deconstruction';
      frame.allow = 'autoplay; fullscreen';
      frame.setAttribute('allowfullscreen', '');
      box.appendChild(frame);
      box.classList.add('is-live');
      frame.focus();
    });
  });
})();
