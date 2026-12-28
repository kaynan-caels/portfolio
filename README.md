# Portfolio — Kaynan Caels

My personal portfolio: design, code & photography.

## Built with

- [Astro](https://astro.build) — pages and components
- [Vue](https://vuejs.org) — only for interactive parts (islands)
- [Sass](https://sass-lang.com) — styles in **ITCSS** with **BEM** naming

## Getting started

```bash
npm install      # install packages (once)
npm run dev      # local server on http://localhost:4321/portfolio
npm run build    # build the site into /dist
npm run preview  # preview the build
```

## Folder structure

```
src/
├── components/   # .astro and .vue components (c-nav, c-button …)
├── layouts/      # BaseLayout.astro
├── pages/        # every file = one page
├── content/      # projects (one file per project)
├── scripts/      # small JS for animations and the form
├── assets/       # images (optimised by Astro)
└── styles/       # ITCSS
    ├── settings/    # colours, fonts, motion, breakpoints
    ├── tools/       # mixins (mq, hover, ink-line)
    ├── generic/     # reset
    ├── elements/    # bare HTML elements
    ├── objects/     # o- layout classes
    ├── components/  # c- components (BEM)
    └── utilities/   # u- helper classes
```

## Deploy

Every push to `main` is deployed to GitHub Pages by `.github/workflows/deploy.yml`.
