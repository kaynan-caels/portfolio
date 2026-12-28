// Teller: getallen in een .js-count tellen op (of af) als je ernaartoe scrolt.
// <dd data-from="0">8</dd>  → telt van 0 naar 8
// <dd data-from="99">0</dd> → telt af van 99 naar 0
// Zonder JavaScript, of met minder beweging, staat het eindgetal er meteen.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lists = document.querySelectorAll<HTMLElement>('.js-count');

if (!reduce && 'IntersectionObserver' in window) {
  lists.forEach((list) => {
    const numbers = [...list.querySelectorAll<HTMLElement>('[data-from]')].map((el) => ({
      el,
      from: Number(el.dataset.from),
      to: Number(el.textContent),
    }));
    numbers.forEach(({ el, from }) => (el.textContent = String(from)));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();

        const step = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - t, 3); // snel beginnen, zacht stoppen
          numbers.forEach(({ el, from, to }) => {
            el.textContent = String(Math.round(from + (to - from) * eased));
          });
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(list);
  });
}
