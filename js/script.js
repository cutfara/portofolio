/* ================================================
   PORTFOLIO — Cut Fara Farisya
   script.js — Shared JavaScript
   ================================================ */

/* ================================================
   1. LOADING SCREEN
   ================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('hidden');
  }, 1700);
});

/* ================================================
   2. CUSTOM CURSOR
   ================================================ */
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0,  ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (cursorDot) {
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }
});

// Smooth ring follow
(function animateRing() {
  if (cursorRing) {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
  }
  requestAnimationFrame(animateRing);
})();

// Hover effect on interactive elements
document.querySelectorAll('a, button, [data-cursor="hover"]').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing?.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorRing?.classList.remove('hovered'));
});

/* ================================================
   3. DARK MODE
   ================================================ */
const html       = document.documentElement;
const darkToggle = document.getElementById('darkToggle');
const darkIcon   = document.getElementById('darkIcon');

// Restore saved preference
const savedTheme = localStorage.getItem('fara-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateDarkIcon(savedTheme);

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('fara-theme', next);
    updateDarkIcon(next);
  });
}

function updateDarkIcon(theme) {
  if (darkIcon) {
    darkIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/* ================================================
   4. HAMBURGER MENU
   ================================================ */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
}

/* ================================================
   5. ACTIVE NAV LINK
   Highlights current page in navbar
   ================================================ */
(function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ================================================
   6. SCROLL REVEAL
   Elements with class "reveal" animate when visible
   ================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skill bars if present inside revealed element
      const bar = entry.target.querySelector('.skill-bar-fill');
      if (bar) {
        const pct = bar.dataset.pct || '0';
        setTimeout(() => { bar.style.width = pct + '%'; }, 250);
      }
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ================================================
   7. SCROLL TO TOP BUTTON
   ================================================ */
const scrollTopBtn = document.getElementById('scroll-top-btn');

window.addEventListener('scroll', () => {
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }
}, { passive: true });

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ================================================
   8. CONTACT FORM HANDLER
   ================================================ */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.btn-submit');
    const original = btn.innerHTML;

    // Show loading
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> &nbsp;Mengirim...';
    btn.disabled = true;

    // Simulate send (replace with real backend / EmailJS)
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> &nbsp;Pesan Terkirim!';
      btn.style.background = 'linear-gradient(135deg, #5cb85c, #4cae4c)';
      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

/* ================================================
   9. TYPING ANIMATION (Hero only)
   ================================================ */
const typingEl = document.getElementById('typingText');
if (typingEl) {
  const roles = [
    'UI/UX Designer 🎨',
    'Web Developer 💻',
    'Graphic Designer 🖌️',
    'Creative Thinker ✨'
  ];
  let rIdx = 0, cIdx = 0, deleting = false;

  function tick() {
    const word = roles[rIdx];
    typingEl.textContent = deleting ? word.slice(0, cIdx - 1) : word.slice(0, cIdx + 1);
    deleting ? cIdx-- : cIdx++;

    if (!deleting && cIdx === word.length) {
      deleting = true;
      setTimeout(tick, 1800);
      return;
    }
    if (deleting && cIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
    setTimeout(tick, deleting ? 48 : 85);
  }

  setTimeout(tick, 1200);
}

/* ================================================
   10. SMOOTH PAGE TRANSITIONS
   ================================================ */
document.querySelectorAll('a[href]:not([href^="#"]):not([href^="mailto"]):not([href^="tel"]):not([target])').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('//')) return;

    e.preventDefault();
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.25s ease';

    setTimeout(() => {
      window.location.href = href;
    }, 260);
  });
});

// Fade in on load
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.35s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
});
