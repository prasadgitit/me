// =========================
// NAV: Mobile toggle (overlay)
// =========================
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links){
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    const willOpen = !expanded;
    toggle.setAttribute('aria-expanded', String(willOpen));
    links.classList.toggle('open', willOpen);
    document.body.classList.toggle('menu-open', willOpen);
  });
  // Close the overlay when a link is clicked (nice UX)
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}
// =========================
/* Smooth scroll for in-page anchors */
// =========================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1){
      const el = document.querySelector(id);
      if (el){
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
// =========================
// Footer year
// =========================
const yearEl = document.getElementById('year');
if (yearEl){ yearEl.textContent = new Date().getFullYear(); }
// =========================
// Sticky header: merge with hero (transparent at top, solid on scroll)
// =========================
const header = document.querySelector('.site-header');
function onScroll(){
  const scrolled = window.scrollY > 10;
  if (header){ header.classList.toggle('scrolled', scrolled); }
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
// =========================
// PAGE LOAD ANIMATIONS: hero + navbar
// =========================
window.addEventListener('load', () => {
  document.body.classList.add('hero-loaded');
  document.body.classList.add('nav-loaded');
});
// =========================
/* SCROLL REVEAL for sections and grids */
// =========================
const revealTargets = document.querySelectorAll('.section, .card-grid, .timeline, .skill-grid');
revealTargets.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
revealTargets.forEach(el => observer.observe(el));
// =========================
// ADVANCED CURSOR SYSTEM (unchanged behavior, retuned colors in CSS)
// =========================
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);
const trail = document.createElement('div');
trail.classList.add('cursor-trail');
document.body.appendChild(trail);
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;
// Move cursor to mouse
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.top = `${mouseY}px`;
  cursor.style.left = `${mouseX}px`;
});
// Smooth trailing glow
function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  trail.style.top = `${trailY}px`;
  trail.style.left = `${trailX}px`;
  requestAnimationFrame(animateTrail);
}
animateTrail();
// Hover grow / magnet on interactive elements
const hoverables = document.querySelectorAll(
  'a, button, .btn, .card, .skill-card, .tl-content'
);
hoverables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('cursor-grow');
    trail.classList.add('cursor-magnet');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('cursor-grow');
    trail.classList.remove('cursor-magnet');
  });
});
// Click ripple
document.addEventListener('click', () => {
  cursor.classList.add('cursor-click');
  setTimeout(() => cursor.classList.remove('cursor-click'), 400);
});
