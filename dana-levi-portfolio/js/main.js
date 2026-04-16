/**
 * main.js — Animations, scroll effects, form handling
 */

/* ── NAV SCROLL EFFECT ── */
function initNavScroll() {
  const nav = document.getElementById('main-nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(e => obs.observe(e));
}

/* ── CONTACT FORM ── */
function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // ✏️ INTEGRATE: Replace this block with your form backend.
    // Options: Formspree (formspree.io), Netlify Forms, EmailJS, or a custom endpoint.
    // Example with Formspree:
    //   const data = new FormData(form);
    //   fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: data })
    //     .then(() => { form.reset(); success.classList.add('show'); });

    // Placeholder: show success message after brief delay
    const btn = form.querySelector('.btn-send');
    const orig = btn.textContent;
    btn.textContent = 'שולח...';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = orig;
      btn.disabled = false;
      if (success) success.classList.add('show');
      setTimeout(() => success?.classList.remove('show'), 5000);
    }, 800);
  });
}

/* ── SMOOTH HOVER PARALLAX ON HERO IMAGES ── */
function initHeroParallax() {
  const hero = document.querySelector('#hero .hero-right');
  if (!hero || window.innerWidth < 768) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    hero.querySelectorAll('.img-block').forEach((block, i) => {
      const factor = (i + 1) * 4;
      block.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
  hero.addEventListener('mouseleave', () => {
    hero.querySelectorAll('.img-block').forEach(b => {
      b.style.transform = '';
    });
  });
}

/* ── CATEGORY ITEM HOVER (keyboard accessible) ── */
function initCatItems() {
  document.querySelectorAll('.cat-item').forEach(item => {
    item.setAttribute('tabindex', '0');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') item.click();
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initReveal();
  initContactForm();
  initHeroParallax();
  initCatItems();
});

// Re-run reveal when page changes (called from router.js)
// initReveal is called from router.js after showPage()
