// In beeld: elk element met data-in-view krijgt de class is-in-view
// zodra het in beeld scrolt. De CSS doet de animatie.
// Zonder JavaScript is alles gewoon zichtbaar (has-js komt van hier).
const items = document.querySelectorAll<HTMLElement>('[data-in-view]');

if (items.length && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-js');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in-view');
        observer.unobserve(entry.target); // maar één keer
      });
    },
    { rootMargin: '0px 0px -12% 0px' },
  );

  items.forEach((item) => observer.observe(item));
}
