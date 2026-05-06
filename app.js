/* ============================================================
   GELATO & CIA — Interactions
============================================================ */

/* ---------- Scroll-state nav ---------- */
const nav = document.getElementById('nav');
const onScroll = () => {
  if (window.scrollY > 60) nav.classList.add('is-scrolled');
  else nav.classList.remove('is-scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Hero text reveal on load ---------- */
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal').forEach(el => {
    const delay = parseInt(el.dataset.delay || '0', 10);
    setTimeout(() => el.classList.add('is-in'), delay);
  });
  document.querySelectorAll('.hero .reveal-word').forEach(el => {
    const delay = parseInt(el.dataset.delay || '0', 10);
    setTimeout(() => el.classList.add('is-in'), delay);
  });
});

/* ---------- IntersectionObserver reveals (below the fold) ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal-up').forEach((el, i) => {
  // Stagger by reading parent group siblings
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  io.observe(el);
});

/* Also observe .reveal elements outside the hero */
document.querySelectorAll('section:not(.hero) .reveal').forEach(el => io.observe(el));

/* ---------- Custom cursor blob ---------- */
const blob = document.querySelector('.cursor-blob');
if (blob && window.matchMedia('(hover: hover)').matches) {
  let tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
  const tick = () => {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    blob.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  };
  tick();
  document.querySelectorAll('a, button, .flavor, .testi__card, .diff, .hero__cta').forEach(el => {
    el.addEventListener('mouseenter', () => blob.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => blob.classList.remove('is-hover'));
  });
}

/* ---------- Magnetic CTA ---------- */
document.querySelectorAll('.hero__cta, .btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
  });
});

/* ---------- Subtle parallax on hero ice cream ---------- */
const cone = document.querySelector('.hero__cone');
const platter = document.querySelector('.hero__platter');
if (cone) {
  let raf = null;
  const onMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      cone.style.translate = `${x * -10}px ${y * -10}px`;
      if (platter) platter.style.translate = `${x * 6}px ${y * 6}px`;
    });
  };
  window.addEventListener('mousemove', onMove);
}

/* ---------- Scroll-based hero parallax ---------- */
const heroBg = document.querySelector('.hero__halo');
const heroSparkles = document.querySelectorAll('.hero__sparkle');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    if (heroBg) heroBg.style.transform = `translate(-50%, calc(-50% + ${y * 0.25}px))`;
    heroSparkles.forEach((s, i) => {
      s.style.transform = `translateY(${y * (0.15 + i * 0.05)}px)`;
    });
  }
}, { passive: true });

/* ---------- Smooth-scroll offset for fixed nav ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
