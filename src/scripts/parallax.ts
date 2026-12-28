// Parallax (het "3D"-effect in de hero):
// elk element met data-parallax="0.2" schuift mee met de scroll,
// aan zijn eigen snelheid. Negatief = de andere kant op.
// Alleen op desktop, en niet als iemand minder beweging wil.
// We gebruiken de CSS-eigenschap `translate`, zodat die niet botst
// met een `transform` of animatie die het element al heeft.
const items = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const desktop = window.matchMedia('(min-width: 64rem)');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

if (items.length) {
  let ticking = false;

  const update = () => {
    ticking = false;
    const on = desktop.matches && !reduce.matches;
    // na anderhalve schermhoogte zie je de hero niet meer: dan stoppen we
    const y = Math.min(window.scrollY, window.innerHeight * 1.5);

    items.forEach((item) => {
      const speed = Number(item.dataset.parallax);
      item.style.translate = on ? `0 ${(y * speed).toFixed(1)}px` : '';
    });
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', request, { passive: true });
  desktop.addEventListener('change', request);
  reduce.addEventListener('change', request);
  update();
}
