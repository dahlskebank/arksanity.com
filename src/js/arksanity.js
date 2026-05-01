(function () {
  // ── Legal Modal ──────────────────────────────────────────────────────────
  var LEGAL_SRC = 'https://www.youtube.com/embed/HAWIZMHL4EQ?autoplay=1&controls=0&rel=0&iv_load_policy=3&disablekb=1&modestbranding=1';
  var modal      = document.getElementById('ark-legal-modal');
  var iframe     = document.getElementById('ark-legal-iframe');
  var legalClose = document.getElementById('ark-legal-close');

  function openLegal(e) {
    e.preventDefault();
    iframe.src = LEGAL_SRC;
    modal.style.pointerEvents = 'auto';
    modal.classList.remove('opacity-0');
    modal.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('ark-overlay-open');
  }

  function closeLegal() {
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0');
    modal.style.pointerEvents = 'none';
    iframe.src = '';
    document.body.style.overflow = '';
    document.body.classList.remove('ark-overlay-open');
  }

  document.querySelectorAll('[data-legal-modal]').forEach(function (el) {
    el.addEventListener('click', openLegal);
  });

  legalClose.addEventListener('click', closeLegal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeLegal();
  });

  // ── Mobile Menu ──────────────────────────────────────────────────────────
  var menuBtn   = document.getElementById('ark-mobile-btn');
  var menuClose = document.getElementById('ark-mobile-close');
  var panel     = document.getElementById('ark-mobile-menu');
  var backdrop  = document.getElementById('ark-mobile-backdrop');

  function isMenuOpen() {
    return !panel.classList.contains('-translate-x-full');
  }

  function openMenu() {
    panel.classList.remove('-translate-x-full');
    backdrop.classList.remove('opacity-0', 'pointer-events-none');
    backdrop.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('ark-overlay-open');
  }

  function closeMenu() {
    panel.classList.add('-translate-x-full');
    backdrop.classList.remove('opacity-100');
    backdrop.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
    document.body.classList.remove('ark-overlay-open');
  }

  menuBtn.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (isMenuOpen()) closeMenu();
    closeLegal();
  });
})();
