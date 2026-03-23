// ── Scroll Reveal ───────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.07, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Trigger hero reveals immediately on load (above-the-fold)
setTimeout(() => {
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 80 + i * 130);
  });
}, 100);

// ── Device Switcher ─────────────────────────────────────────────
const deviceImages = [
  './public/images/computer.png',
  './public/images/tablets.png',
  './public/images/mobile.png',
];

function switchDevice(btn, index) {
  document.querySelectorAll('.device-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const img = document.getElementById('multidevice-img');
  img.classList.add('changing');

  setTimeout(() => {
    img.src = deviceImages[index];
    img.classList.remove('changing');
  }, 300);
}

// ── Nav Shadow on Scroll ────────────────────────────────────────
const navEl = document.getElementById('nav');
window.addEventListener('scroll', () => {
  navEl.style.boxShadow = window.scrollY > 50
    ? '0 2px 24px rgba(0,0,0,0.07)'
    : 'none';
}, { passive: true });

// ── Hero Keyboard Parallax Tilt (mouse-only) ───────────────────────────────
const heroVisual = document.querySelector('.hero-visual');
const heroKb     = document.querySelector('.hero-keyboard');
const isTouch    = window.matchMedia('(hover: none)').matches;

if (heroVisual && heroKb && !isTouch) {
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    heroKb.style.transform =
      `perspective(1100px) rotateY(${-9 + x * 8}deg) rotateX(${6 - y * 6}deg) scale(1.02)`;
  });

  heroVisual.addEventListener('mouseleave', () => {
    heroKb.style.transform =
      'perspective(1100px) rotateY(-9deg) rotateX(6deg) scale(1)';
  });
}

// ── Mobile Menu ───────────────────────────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavEl   = document.getElementById('mobile-nav');

if (mobileMenuBtn && mobileNavEl) {
  const openMenu = () => {
    mobileNavEl.classList.add('open');
    mobileMenuBtn.classList.add('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    mobileNavEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    mobileNavEl.classList.remove('open');
    mobileMenuBtn.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNavEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  mobileMenuBtn.addEventListener('click', () => {
    mobileNavEl.classList.contains('open') ? closeMenu() : openMenu();
  });

  mobileNavEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fechar com Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavEl.classList.contains('open')) closeMenu();
  });
}
