/* ===================================
   MOBILE MENU
=================================== */
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');

navToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on anchor click
navMenu?.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ===================================
   SMOOTH SCROLL
=================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id     = anchor.getAttribute('href');
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ===================================
   SCROLL REVEAL
=================================== */
const revealSelectors = [
  '.hero-text',
  '.hero-visual',
  '.service-card',
  '.feature-item',
  '.fv-card',
  '.fv-num-card',
  '.course-card',
  '.cta-text',
  '.cta-btns',
  '.footer-brand',
  '.fl-col',
];

revealSelectors.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger siblings within same parent
    const siblings = Array.from(el.parentElement.querySelectorAll(sel));
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${idx * 0.1}s`;
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
