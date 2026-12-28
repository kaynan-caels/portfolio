// Gegevens die op meerdere plekken terugkomen (nav, footer, contact).
// Pas ze hier één keer aan, dan veranderen ze overal.
export const site = {
  name: 'Kaynan Caels',
  // TODO: vul je eigen LinkedIn-link in
  linkedin: 'https://www.linkedin.com/',
  // je cv: zet het bestand in public/cv.pdf
  cv: '/cv.pdf',
};

// De pagina's in je navigatie (volgorde = volgorde in de nav)
export const navItems = [
  { label: 'Work', path: '/work/' },
  { label: 'About', path: '/about/' },
  { label: 'Contact', path: '/contact/' },
];

// Maakt een link met de juiste base ('/portfolio') ervoor
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
