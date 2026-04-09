/* ============================================================
   PISANG NUGGET — script.js
   Fitur:
   - Navbar shadow saat scroll
   - Mobile menu toggle
   - Scroll Reveal dengan IntersectionObserver
   - Smooth scroll untuk anchor link
   ============================================================ */

/* ── 1. NAVBAR SHADOW ON SCROLL ── */
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
});

/* ── 2. MOBILE MENU TOGGLE ── */
function toggleMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    mobileMenu.classList.toggle('open');
  }
}

function closeMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    mobileMenu.classList.remove('open');
  }
}

/* Tutup mobile menu ketika klik di luar area nav/menu */
document.addEventListener('click', function (e) {
  const mobileMenu = document.getElementById('mobileMenu');
  const navbar     = document.getElementById('navbar');
  if (
    mobileMenu &&
    mobileMenu.classList.contains('open') &&
    !mobileMenu.contains(e.target) &&
    navbar && !navbar.contains(e.target)
  ) {
    mobileMenu.classList.remove('open');
  }
});

/* ── 3. SCROLL REVEAL (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); /* Animasi hanya 1x */
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

/* Observe semua elemen dengan class .reveal */
document.querySelectorAll('.reveal').forEach(function (el) {
  revealObserver.observe(el);
});

/* ── 4. SMOOTH SCROLL untuk anchor link ── */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const targetSelector = anchor.getAttribute('href');
    const targetEl = document.querySelector(targetSelector);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      /* Tutup mobile menu jika sedang terbuka */
      closeMenu();
    }
  });
});

/* ── 5. ACTIVE LINK HIGHLIGHT saat scroll ── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function setActiveLink() {
    let current = '';
    sections.forEach(function (sec) {
      const secTop = sec.getBoundingClientRect().top;
      if (secTop <= 120) {
        current = '#' + sec.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active-nav', link.getAttribute('href') === current);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
})();
