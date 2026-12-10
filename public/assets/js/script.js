// Toast notification helper
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2400);
}

// Shared clipboard button handler with 2s inline feedback
function bindCopyButton(button, value, toastLabel) {
  if (!button || !value) return;
  const defaultLabel = button.dataset.defaultLabel || button.textContent.trim();
  let resetTimer;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'Tersalin ✓';
      button.classList.add('is-copied');
      showToast(`${toastLabel} disalin: ${value}`);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        button.textContent = defaultLabel;
        button.classList.remove('is-copied');
      }, 2000);
    } catch {
      showToast(`Gagal menyalin ${toastLabel.toLowerCase()}`);
    }
  });
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
bindCopyButton(copyEmailBtn, copyEmailBtn?.dataset.email || 'halo@syahfiq.my.id', 'Email');

const copyDiscordBtn = document.getElementById('copyDiscordBtn');
bindCopyButton(copyDiscordBtn, copyDiscordBtn?.dataset.discord || 'yukinasluwx', 'ID Discord');

// Live Local Time locked to WITA (Asia/Makassar)
const liveTimeEl = document.getElementById('liveTime');
const witaFormatter = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'Asia/Makassar',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
});

function updateTime() {
  if (!liveTimeEl) return;
  liveTimeEl.textContent = `${witaFormatter.format(new Date())} WITA`;
}
updateTime();
setInterval(updateTime, 30000);

// Sticky Navbar scroll state
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Smooth Anchor Scrolling with sticky navbar offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  });
});

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navBackdrop = document.getElementById('navBackdrop');

function toggleMenu(show) {
  if (!navToggle || !navLinks) return;
  const isOpen = show !== undefined ? show : !navLinks.classList.contains('active');
  navToggle.classList.toggle('active', isOpen);
  navLinks.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if (navBackdrop) navBackdrop.classList.toggle('active', isOpen);
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => toggleMenu(false));
  }

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      toggleMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      toggleMenu(false);
      navToggle.focus();
    }
  });
}

// Scroll Reveal
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.12 });

document.querySelectorAll('.content-section, .project-showcase, .status-bar, .footer-grid').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});
