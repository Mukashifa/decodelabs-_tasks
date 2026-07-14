/* ==========================================================
   EMBER & OAK — script.js
   Nav toggle, scroll effects, reveal-on-scroll, form validation
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header shrink + shadow on scroll ---------- */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Hamburger / mobile nav ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Backdrop element for mobile menu
  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  const openMenu = () => {
    navLinks.classList.add('open');
    backdrop.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    navLinks.classList.remove('open');
    backdrop.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });
  backdrop.addEventListener('click', closeMenu);

  // Close menu when a link is tapped, and set active link
  const navAnchors = document.querySelectorAll('.nav-link');
  navAnchors.forEach(link => {
    link.addEventListener('click', () => {
      navAnchors.forEach(l => l.classList.remove('active-link'));
      link.classList.add('active-link');
      closeMenu();
    });
  });

  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
  });

  /* ---------- Active nav link on scroll (scrollspy) ---------- */
  const sections = document.querySelectorAll('section[id]');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => spyObserver.observe(section));

  /* ---------- Scroll reveal animations ---------- */
  const revealTargets = document.querySelectorAll(
    '.about-copy, .about-media, .menu-card, .gallery-item, .testimonial-card, .contact-copy, .contact-form, .section-title'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  // Slight stagger for card grids
  const staggerGroups = [
    document.querySelectorAll('.menu-card'),
    document.querySelectorAll('.testimonial-card'),
    document.querySelectorAll('.gallery-item')
  ];
  staggerGroups.forEach(group => {
    group.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 4) * 90}ms`;
    });
  });

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
    date: (v) => v.trim().length > 0 || 'Please choose a date.',
    guests: (v) => v.trim().length > 0 || 'Please select a party size.'
  };

  const showError = (fieldName, message) => {
    const input = form.elements[fieldName];
    const field = input.closest('.form-field');
    const errorEl = document.getElementById(`${fieldName}Error`);
    if (message) {
      field.classList.add('invalid');
      errorEl.textContent = message;
    } else {
      field.classList.remove('invalid');
      errorEl.textContent = '';
    }
  };

  Object.keys(validators).forEach(fieldName => {
    const input = form.elements[fieldName];
    input.addEventListener('blur', () => {
      const result = validators[fieldName](input.value);
      showError(fieldName, result === true ? '' : result);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    Object.keys(validators).forEach(fieldName => {
      const input = form.elements[fieldName];
      const result = validators[fieldName](input.value);
      if (result !== true) {
        isValid = false;
        showError(fieldName, result);
      } else {
        showError(fieldName, '');
      }
    });

    if (!isValid) return;

    // No backend wired up — simulate a successful booking request.
    successMsg.textContent = `Thanks! We'll confirm your table for ${form.elements.guests.value} on ${form.elements.date.value} by email shortly.`;
    successMsg.classList.add('show');
    form.reset();

    setTimeout(() => successMsg.classList.remove('show'), 6000);
  });

});
