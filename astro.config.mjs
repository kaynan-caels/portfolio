// @ts-check
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

// GitHub Pages zet je site eerst op https://kaynan-caels.github.io/portfolio
// Daarom: site = het domein, base = de naam van je repository.
// Later, met je eigen domein (kaynancaels.be):
//   site: 'https://kaynancaels.be', en de regel `base` verwijderen.
export default defineConfig({
  site: 'https://kaynan-caels.github.io',
  base: '/portfolio',
  integrations: [vue()],
});
