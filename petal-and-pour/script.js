// Petal & Pour — interactions

document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const burger = document.getElementById('navBurger');
const mobile = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  const open = mobile.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobile.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}
