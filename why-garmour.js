// Reveal each card once as it enters the screen. No animation library is needed.
const whySection = document.querySelector('.why-section');
const whyCards = document.querySelectorAll('.why-card');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (whySection && 'IntersectionObserver' in window && !reducedMotion.matches) {
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        cardObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -24px 0px'
  });

  whySection.classList.add('reveal-ready');
  whyCards.forEach((card) => cardObserver.observe(card));

  // Show everything immediately if the visitor switches to reduced motion.
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      whyCards.forEach((card) => card.classList.add('is-visible'));
      cardObserver.disconnect();
    }
  });
}
