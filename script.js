(() => {
  'use strict';

  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('siteHeader');
  const toTopBtn = document.getElementById('toTop');

  const onScroll = () => {
    const scrolled = window.scrollY > 12;
    header.classList.toggle('scrolled', scrolled);
    toTopBtn.classList.toggle('visible', window.scrollY > 480);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  const closeNav = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('open');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  /* ---------- Language toggle (KR / EN emphasis only — content stays bilingual) ---------- */
  const langToggle = document.getElementById('langToggle');
  langToggle.addEventListener('click', () => {
    const pressed = langToggle.getAttribute('aria-pressed') === 'true';
    langToggle.setAttribute('aria-pressed', String(!pressed));
    document.body.classList.toggle('lang-en-priority', !pressed);
  });

  /* ---------- Scroll-reveal for tour cards ---------- */
  const revealTargets = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything immediately if IO isn't supported
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Card track scroll hint (mobile only, hides after first swipe) ---------- */
  const cardTrack = document.getElementById('cardTrack');
  const trackHint = document.getElementById('trackHint');

  if (cardTrack && trackHint) {
    let hinted = false;
    cardTrack.addEventListener(
      'scroll',
      () => {
        if (!hinted) {
          hinted = true;
          trackHint.style.opacity = '0';
          trackHint.style.transition = 'opacity .4s ease';
        }
      },
      { passive: true }
    );
  }

  /* ---------- Smooth-scroll offset for sticky header on in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
