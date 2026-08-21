// Pops each article card in with a bounce as it scrolls into view
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.article-card');

  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // slight stagger so cards don't all pop at once
        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, i * 90);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach((card) => observer.observe(card));
});