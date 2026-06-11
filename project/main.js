// ============================
// Maven Group — Navigation JS
// ============================

function setNavTheme(theme) {
  const nav = document.getElementById('main-nav');
  const logoText = document.getElementById('nav-logo-text');
  const links = document.querySelectorAll('#nav-links a');
  if (!nav) return;
  if (theme === 'light') {
    nav.style.background = 'rgba(255,255,255,0.93)';
    nav.style.borderBottom = '1px solid rgba(0,0,0,0.08)';
    if (logoText) logoText.style.color = '#0a2540';
    links.forEach(l => { if (!l.classList.contains('nav-cta')) l.style.color = '#444'; });
  } else {
    nav.style.background = 'rgba(10,13,20,0.85)';
    nav.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
    if (logoText) logoText.style.color = '#f0f4ff';
    links.forEach(l => { if (!l.classList.contains('nav-cta')) l.style.color = '#8892a4'; });
  }
}

function updateNavForPage(pageId) {
  const ctaBtn = document.getElementById('nav-cta-btn');
  if (pageId === 'page-maven') {
    setNavTheme('dark');
    if (ctaBtn) { ctaBtn.textContent = 'Get Started'; ctaBtn.onclick = null; }
  } else if (pageId === 'page-fixit') {
    setNavTheme('light');
    if (ctaBtn) { ctaBtn.textContent = 'View Demo'; ctaBtn.onclick = openDemo; }
  } else if (pageId === 'page-aqua') {
    setNavTheme('light');
    if (ctaBtn) { ctaBtn.textContent = 'View Demo'; ctaBtn.onclick = openAquaDemo; }
  } else if (pageId === 'page-lms') {
    setNavTheme('light');
    if (ctaBtn) { ctaBtn.textContent = 'Start Free Trial'; ctaBtn.onclick = openLMSTrial; }
  } else if (pageId === 'page-biznus') {
    setNavTheme('light');
    if (ctaBtn) { ctaBtn.textContent = 'Try Biznuscard Free'; ctaBtn.onclick = () => window.open('https://biznuscard.com','_blank'); }
  }
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) { target.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  updateNavForPage(pageId);
}

function goToFixIT()       { showPage('page-fixit'); }
function goToMaven()       { showPage('page-maven'); }
function goToAqua()        { showPage('page-aqua');  }
function goToLMS()         { showPage('page-lms');   }
function goToBiznuscard()  { showPage('page-biznus'); }

function openDemo()       { window.open('https://fixit.mavenerp.in/admin/auth/login', '_blank'); }
function openAquaDemo()   { window.open('https://aquaexpress.in/admin-login', '_blank'); }
function openAquaAdmin()  { window.open('https://aquaexpress.in/admin-login', '_blank'); }
function openLMSDemo()    { window.open('https://demo.mavenlms.com', '_blank'); }
function openLMSTrial()   { window.open('https://mavenlms.com', '_blank'); }

// Scroll animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// Counter animation
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    const step = target / (1800 / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { counter.textContent = target.toLocaleString(); clearInterval(timer); }
      else counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  showPage('page-maven');
  initScrollAnimations();
  const stats = document.querySelector('.stats-section');
  if (stats) {
    new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) animateCounters(); });
    }, { threshold: 0.3 }).observe(stats);
  }
});
