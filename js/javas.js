// =========================
// script.js (FINAL)
// =========================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const revealElements = document.querySelectorAll('.reveal');

/* Mobile menu toggle */
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

/* Scroll-based reveal animations */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -60px 0px"
  }
);

revealElements.forEach(el => observer.observe(el));
