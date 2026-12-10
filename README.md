# Kostiantyn Prodan — Portfolio

Personal portfolio website of Kostiantyn Prodan, a freelance web developer who builds business websites, landing pages, online stores and web apps.

**Live site:** https://kostiasav.github.io/portfolio-fullstack/

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, featured case studies, pricing |
| About | `about.html` | Background, skills and work process |
| Last Projects | `projects.html` | 13 projects from the Fiverr portfolio |
| Freelance | `freelance.html` | Services, pricing and freelance platform profiles |
| Contact | `contact.html` | Email, social links and contact form |
| Legal | `privacy-policy.html`, `terms-of-use.html`, `cookie-policy.html`, `accessibility.html` | Policy pages |
| Other | `404.html`, `coming-soon.html` | Error and placeholder pages |

## Tech stack

- HTML with [gulp-file-include](https://www.npmjs.com/package/gulp-file-include) partials (`@include`)
- SCSS with BEM naming
- Vanilla JavaScript bundled with webpack
- Gulp 5 build: image optimization and WebP, SVG sprites, minification, typograf
- GitHub Actions deploy to GitHub Pages

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # dev server with live reload
npx gulp build     # production build into app/
```

`npm run build` runs the same build but first runs stylelint and editorconfig checks, and it stops if either check fails.

## Project structure

```
├── .github/workflows/deploy.yml  # builds and deploys to GitHub Pages on push to main
├── gulp/                         # Gulp tasks and config
├── src/
│   ├── *.html                    # pages
│   ├── partials/                 # shared parts: head, header, footer, hero,
│   │                             # pricing, featured projects, contact modal, schema
│   ├── scss/
│   │   ├── main.scss             # entry point
│   │   └── components/           # one file per block (header, hero, pricing, …)
│   ├── js/
│   │   ├── main.js               # entry point
│   │   └── components/           # header menu, contact modal, pricing tabs,
│   │                             # cursor particles
│   ├── img/                      # images (converted to WebP at build time)
│   └── resources/                # favicon, fonts, robots.txt, sitemap.xml, mail.php
├── gulpfile.js
└── package.json
```

The build output goes to `app/`, which is not committed.

## Working with the code

- **Page meta:** each page passes `title`, `description`, `robots` and `path` to `partials/head.html`.
- **Images:** put `.jpg` / `.png` files in `src/img/` and reference them as `.webp` in the markup. The build creates the WebP versions.
- **Spacing:** on screens 768px and narrower, vertical spacing between sections is 1.5× smaller than on desktop.

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`. It runs `npx gulp build` on Node 24 and publishes the `app/` folder to GitHub Pages.

## Contact

- Email: prodan.konstantin.dev@gmail.com
- Fiverr: https://www.fiverr.com/kostya_prodan
- Upwork: https://www.upwork.com/freelancers/~0104f494f7979e5f1f
