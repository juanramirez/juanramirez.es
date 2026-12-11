# Deployment

## How it works

The site is deployed automatically by **Vercel** on every push to the repository's `main` branch. There is no manual deploy script.

Flow:
1. `git push origin main`
2. Vercel detects the push and runs `npm run build`
3. Vercel serves the contents of `dist/` globally

---

## Hosting

| Item | Detail |
|------|--------|
| Platform | Vercel |
| Type | Static (no server, no runtime) |
| Production URL | https://juan-ramirez.es |
| Vercel project URL | https://juanramirez-es.vercel.app |
| Output directory | `dist/` |
| Build command | `npm run build` |

---

## Domain

The main domain is `juan-ramirez.es`, configured in Vercel to point to the `juanramirez-es` project.

---

## Production environment variables

Environment variables are set in the Vercel dashboard (Settings → Environment Variables of the `juanramirez-es` project), not in the repository.

Required in production:

| Variable | Description |
|----------|-------------|
| `PUBLIC_REMARK42_HOST` | Remark42 server URL: `https://remark42-production-7145.up.railway.app` |
| `PUBLIC_REMARK42_SITE_ID` | Site ID in Remark42: `juan-ramirez.es` |

---

## Remark42 (comments)

Comments are hosted on a self-hosted **Remark42** server on **Railway**.

- **Railway dashboard:** the link is in the private repository `webpage-private`.
- The service must be running for comments to load on the site.
- If comments do not appear, first check that the Railway service is running.
- On the free plan the service shows as "Sleeping" when idle; it wakes up by itself.

### Server variables (on Railway)

| Variable | Value |
|----------|-------|
| `REMARK_URL` | Public URL of the server |
| `SITE` | `juan-ramirez.es` |
| `SECRET` | Random string (`openssl rand -hex 32`). Do not store it in the repository |
| `AUTH_ANON` | `true` (allows commenting without an account) |

After changing a variable you must **apply the pending changes** with the "Deploy" button on the project canvas. "Redeploy" reuses the previous variables.

---

## CI/CD

There are no GitHub Actions. Vercel is the CI/CD:

- **Push to `main`** → automatic production deploy
- **Pull requests** → Vercel creates a preview deployment with its own URL (e.g. `juanramirez-es-git-feature-xxx.vercel.app`)

Preview deployments are useful for reviewing changes before merging into `main`.

---

## Configured redirects

`vercel.json` has permanent (301) redirects for old routes, among them:

| Old source | Current destination |
|------------|---------------------|
| `/portfolio` | `/interests` |
| `/portfolio/` | `/interests` |
| `/es/portfolio` | `/es/interests` |
| `/es/portfolio/` | `/es/interests` |

These exist because the section was renamed from "Portfolio" to "Interests".

---

## Sitemap and RSS

Generated automatically on every build:
- Sitemap: https://juan-ramirez.es/sitemap-index.xml
- RSS (EN only): https://juan-ramirez.es/rss.xml

No extra configuration is needed; Astro generates them during the build.
