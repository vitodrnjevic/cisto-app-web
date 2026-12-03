/* čisto.app · interakcije */
(function () {
  'use strict';

  /* ---------- Navigacija: pozadina pri pomicanju ---------- */
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Hamburger izbornik ---------- */
  var burger = document.querySelector('.nav__burger');
  var menu = document.getElementById('mobile-menu');
  var burgerIcon = burger.querySelector('use');

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Zatvori izbornik' : 'Otvori izbornik');
    burgerIcon.setAttribute('href', open ? '#i-x' : '#i-menu');
    menu.hidden = !open;
    menu.classList.toggle('is-anim', open);
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
    if (mq.matches) setMenu(false);
  });

  /* ---------- Animacije pri pomicanju ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Česta pitanja (harmonika) ---------- */
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq__item');
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      item.classList.toggle('is-open', open);
    });
  });

  /* ---------- Mali „živi“ detalji u mockupu ---------- */
  document.querySelectorAll('[data-chips] .chip').forEach(function (chip) {
    chip.addEventListener('click', function () { chip.classList.toggle('is-on'); });
  });
  document.querySelectorAll('[data-take]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var taken = btn.classList.toggle('is-taken');
      btn.textContent = taken ? 'Preuzeto' : 'Uzimam';
    });
  });

  /* ---------- Gumbi koji unaprijed biraju ulogu u obrascu ---------- */
  document.querySelectorAll('[data-role]').forEach(function (link) {
    link.addEventListener('click', function () {
      var radio = document.querySelector('input[name="uloga"][value="' + link.dataset.role + '"]');
      if (radio) radio.checked = true;
    });
  });

  /* ---------- Obrazac za kontakt ---------- */
  var form = document.getElementById('contact-form');
  var thanks = document.getElementById('thanks');
  var thanksName = document.getElementById('thanks-name');

  function validateField(input) {
    var field = input.closest('.field');
    if (!field) return true;
    var ok = input.checkValidity();
    field.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }

  form.querySelectorAll('input, textarea').forEach(function (input) {
    input.addEventListener('blur', function () {
      if (input.value) validateField(input);
    });
    input.addEventListener('input', function () {
      if (input.closest('.field') && input.closest('.field').classList.contains('is-invalid')) validateField(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    form.querySelectorAll('.field input, .field textarea').forEach(function (input) {
      if (!validateField(input) && !firstBad) firstBad = input;
    });
    if (firstBad) { firstBad.focus(); return; }

    // Podaci se zasad nikamo ne šalju: samo prikazujemo zahvalu.
    var name = (form.elements.ime.value || '').trim().split(/\s+/)[0];
    thanksName.textContent = name ? ', ' + name : '';
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });

  document.getElementById('thanks-reset').addEventListener('click', function () {
    form.reset();
    form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('is-invalid'); });
    thanks.hidden = true;
    form.hidden = false;
    form.elements.ime.focus();
  });
})();
