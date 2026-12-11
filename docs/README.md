# juanramirez.es documentation

Personal website of Juan Ramírez: writer, adaptive runner, brain tumor survivor and former software developer.

---

## Documentation index

| File | Contents |
|------|----------|
| [architecture.md](./architecture.md) | Project structure, routing, components, integrations |
| [setup.md](./setup.md) | Installation, environment variables, available commands |
| [content-editing.md](./content-editing.md) | How to change texts, images, navigation and metadata |
| [blog-workflow.md](./blog-workflow.md) | How to write and publish blog posts |
| [deployment.md](./deployment.md) | How the site is deployed, where it is hosted, CI/CD |
| [troubleshooting.md](./troubleshooting.md) | Common errors and how to fix them |
| [decisions.md](./decisions.md) | Architecture decisions and known technical debt |
| [ai-context.md](./ai-context.md) | Context for AI assistants working on this repository |

All documentation is written in English.

---

Anything that should not be public (dashboard links, personal context) lives in the private repository `webpage-private`. Passwords do not go in any repository.

---

## Project overview

A bilingual (EN/ES) static site built with Astro. It has a personal blog, portfolios of technical and literary projects, and a section about adaptive running.

The site is deployed on Vercel as static HTML/CSS/JS: there is no server, no database and no runtime in production.

---

## Tech stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | [Astro](https://astro.build) | ^5.7.4 |
| Styles | Tailwind CSS | ^3.4.17 |
| Language | TypeScript (strict) | ^5.8.3 |
| Content | Markdown (Astro Content Collections) | — |
| Typography | @tailwindcss/typography | ^0.5.16 |
| RSS | @astrojs/rss | ^4.0.18 |
| Sitemap | @astrojs/sitemap | ^3.7.2 |
| Comments | Remark42 (self-hosted on Railway) | — |
| Hosting | Vercel (static) | — |
| Domain | juan-ramirez.es | — |

---

## Key URLs

- **Production:** https://juan-ramirez.es
- **Vercel project:** https://juanramirez-es.vercel.app
- **RSS feed:** https://juan-ramirez.es/rss.xml
- **Sitemap:** https://juan-ramirez.es/sitemap-index.xml
