// Clínica Goes — protótipo / interações básicas

(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  // Sticky header
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 60) header.classList.add('is-stuck');
    else header.classList.remove('is-stuck');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function toggleMenu(open) {
    if (!mobileNav || !mobileOverlay) return;
    const isOpen = typeof open === 'boolean' ? open : !mobileNav.classList.contains('is-open');
    mobileNav.classList.toggle('is-open', isOpen);
    mobileOverlay.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
  if (mobileToggle) mobileToggle.addEventListener('click', () => toggleMenu());
  if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleMenu(false));

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // ===== Carousel manual (navega só por clique) =====
  document.querySelectorAll('.carousel').forEach((root) => {
    const track = root.querySelector('.carousel-track');
    const prev  = root.querySelector('.carousel-btn.prev');
    const next  = root.querySelector('.carousel-btn.next');
    if (!track || !prev || !next) return;

    function step() {
      const first = track.firstElementChild;
      if (!first) return 0;
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap || '0');
      return first.getBoundingClientRect().width + gap;
    }
    function update() {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    }
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left:  step(), behavior: 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // ===== Marquee infinito: duplica filhos para loop seamless =====
  document.querySelectorAll('.marquee-track').forEach((track) => {
    const items = Array.from(track.children);
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  });

  // Set active nav link based on current page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-page]').forEach((link) => {
    const slug = path.replace('.html', '') || 'index';
    if (link.dataset.page === slug ||
        ((slug === '' || slug === 'index') && link.dataset.page === 'index')) {
      link.classList.add('is-active');
    }
  });
})();
