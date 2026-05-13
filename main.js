/* ============================================================
   IRON & FLOW — JavaScript
   Vanilla JS · Intersection Observer · Form Validation
   Mesma estrutura do Vanguard Shield — substitua diretamente
   ============================================================ */

'use strict';

/* ── NAVIGATION: scroll & mobile toggle ──────────────────── */
(function initNav() {
  const nav      = document.querySelector('.nav');
  const toggle   = document.getElementById('navToggle');
  const menu     = document.getElementById('navMenu');
  const navLinks = menu.querySelectorAll('a');

  const handleScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ── INTERSECTION OBSERVER: fade-up animations ───────────── */
(function initFadeAnimations() {
  const targets = document.querySelectorAll('.fade-up');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
})();

/* ── COUNTER ANIMATION: hero stats ───────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat__num[data-target]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animateCounter = (el) => {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const statsEl = document.querySelector('.hero__stats');
  if (!statsEl) return;

  const statsObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        counters.forEach(animateCounter);
        statsObserver.disconnect();
      }
    },
    { threshold: 0.5 }
  );
  statsObserver.observe(statsEl);
})();

/* ── FORM VALIDATION & SUBMISSION ────────────────────────── */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  const fields = {
    name: {
      el:       form.querySelector('#name'),
      errEl:    form.querySelector('#nameError'),
      validate: (v) => v.trim().length >= 2 ? '' : 'Informe seu nome completo.',
    },
    email: {
      el:       form.querySelector('#email'),
      errEl:    form.querySelector('#emailError'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
        ? '' : 'Informe um e-mail válido.',
    },
    message: {
      el:       form.querySelector('#message'),
      errEl:    form.querySelector('#messageError'),
      validate: (v) => v.trim().length >= 10 ? '' : 'Conte-nos seu objetivo (mín. 10 caracteres).',
    },
  };

  Object.values(fields).forEach(({ el, errEl, validate }) => {
    el.addEventListener('blur', () => {
      const msg = validate(el.value);
      errEl.textContent = msg;
      el.classList.toggle('error', !!msg);
    });
    el.addEventListener('input', () => {
      if (el.classList.contains('error') && !validate(el.value)) {
        el.classList.remove('error');
        errEl.textContent = '';
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let isValid = true;
    Object.values(fields).forEach(({ el, errEl, validate }) => {
      const msg = validate(el.value);
      errEl.textContent = msg;
      el.classList.toggle('error', !!msg);
      if (msg) isValid = false;
    });

    if (!isValid) {
      const firstError = form.querySelector('.form__input.error, .form__textarea.error');
      if (firstError) firstError.focus();
      return;
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      await new Promise(resolve => setTimeout(resolve, 1800));
      form.reset();
      successMsg.hidden = false;
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => { successMsg.hidden = true; }, 6000);
    } catch {
      const errEl = document.createElement('p');
      errEl.style.cssText = 'color:#ef4444;font-size:.85rem;text-align:center;margin-top:.5rem;';
      errEl.textContent = 'Algo deu errado. Ligue para (11) 9 9999-9999 ou tente novamente.';
      form.appendChild(errEl);
      setTimeout(() => errEl.remove(), 5000);
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
})();

/* ── SMOOTH ANCHOR SCROLL (offset para nav fixa) ─────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10
      ) || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── MOD-CARD HOVER: imagem zoom no teclado também ───────── */
(function initCardFocus() {
  document.querySelectorAll('.mod-card').forEach(card => {
    const link = card.querySelector('.mod-card__link');
    if (!link) return;
    link.addEventListener('focus', () => card.classList.add('focus-within'));
    link.addEventListener('blur',  () => card.classList.remove('focus-within'));
  });
})();

/* ── PAUSE MARQUEE on reduced motion ─────────────────────── */
(function respectMotionPreference() {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.querySelector('.strip__track');
  if (!track) return;
  const apply = () => {
    track.style.animationPlayState = mq.matches ? 'paused' : 'running';
  };
  apply();
  mq.addEventListener('change', apply);
})();
