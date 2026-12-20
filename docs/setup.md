# Setup and local development

## Requirements

- **Node.js** ≥ 18 (current LTS recommended, Node 20+)
- **npm** (ships with Node.js)
- Git

No external service is needed for local development. Remark42 comments will not appear locally unless you set the environment variables.

---

## Installation

```bash
git clone <repo>
cd webpage
npm install
```

---

## Environment variables

Create a `.env.local` file in the project root (it is in `.gitignore` and never committed):

```env
PUBLIC_REMARK42_HOST=https://remark42-production-7145.up.railway.app
PUBLIC_REMARK42_SITE_ID=juan-ramirez.es
```

> **Note:** if `.env.local` has `PUBLIC_CUSDIS_APP_ID`, it is left over from an earlier integration (Cusdis). It is no longer used and can be removed.

Only variables prefixed with `PUBLIC_` are exposed to the browser. These are needed for the Remark42 widget to load on blog and portfolio pages.

---

## Local development

```bash
npm run dev
```

Starts the development server at `http://localhost:4321` (or the next free port).

Changes to `.astro`, `.md` and `.ts` files hot-reload automatically.

---

## Available commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Previews the local build before deploying |
| `npm run check` | Type-checks with `astro check` |
| `node --test tests/*.test.mjs` | Tests on the build output (run `npm run build` first) |
| `npm run test:live` | Smoke test of the published apps (on-duty and HillPace); needs internet, not part of the build tests |

---

## Build

```bash
npm run build
```

Builds the whole site into `dist/`, a folder of static files (HTML + CSS + JS + images) that can be deployed to any CDN or static host.

To preview it locally before pushing:

```bash
npm run preview
```

This serves `dist/` at `http://localhost:4321`.

---

## Production environment

Production environment variables are set directly in Vercel (dashboard of the `juanramirez-es` project). See [deployment.md](./deployment.md) for details.
