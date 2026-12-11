# Project architecture

## Overview

A static site generated with Astro. At build time, Astro processes all `.astro` and Markdown files and outputs plain HTML/CSS/JS into `dist/`. There is no Node.js server in production: everything is static.

```
Markdown + Astro components → [npm run build] → dist/ (HTML/CSS/JS) → Vercel CDN
```

---

## Folder structure

```
/
├── src/
│   ├── components/     # Reusable Astro components
│   ├── content/        # Content collections (blog, portfolio)
│   ├── layouts/        # Base layout (BaseLayout.astro)
│   ├── lib/            # Utilities: i18n.ts
│   ├── pages/          # Site routes (EN) + pages/es/ (ES)
│   ├── scripts/        # JS scripts for the hero (ES)
│   ├── styles/         # global.css with Tailwind + custom styles
│   └── utils/          # readingTime.ts
├── public/             # Static assets (images, favicon, SVGs, client scripts)
│   ├── images/
│   │   ├── hero/       # Animated hero images (~9)
│   │   ├── posts/      # Blog featured images
│   │   ├── running/    # Race photos (40+)
│   │   ├── profile/    # Profile picture
│   │   ├── icons/      # UI icon SVGs
│   │   └── projects/   # Project logos
│   └── scripts/        # Client scripts (hero ES, load-more)
├── blueprint/          # Project specs and backup (not part of the build)
├── docs/               # This documentation
├── astro.config.mjs    # Astro configuration
├── tailwind.config.mjs # Colors, fonts, Tailwind plugins
├── tsconfig.json       # TypeScript strict, baseUrl: "."
├── postcss.config.cjs  # PostCSS + Autoprefixer
└── vercel.json         # Build command, output dir, redirects
```

---

## Astro routing

Astro maps the structure of `src/pages/` directly to URLs:

| File | Generated URL |
|------|---------------|
| `src/pages/index.astro` | `/` |
| `src/pages/blog/index.astro` | `/blog/` |
| `src/pages/blog/[slug].astro` | `/blog/<slug>/` (one per post) |
| `src/pages/blog/tag/[tag].astro` | `/blog/tag/<tag>/` |
| `src/pages/coding.astro` | `/coding/` |
| `src/pages/literary-portfolio.astro` | `/literary-portfolio/` |
| `src/pages/interests/index.astro` | `/interests/` |
| `src/pages/interests/running.astro` | `/interests/running/` |
| `src/pages/portfolio/[...slug].astro` | `/portfolio/<slug>/` |
| `src/pages/404.astro` | 404 error page |
| `src/pages/rss.xml.ts` | `/rss.xml` |

Spanish routes mirror the same structure under `src/pages/es/`.

---

## Internationalization (i18n)

The site is bilingual (EN/ES) without using Astro's official i18n integration. The strategy is:

- **English:** routes without a prefix (`/blog/`, `/interests/`, etc.)
- **Spanish:** routes prefixed with `/es/` (`/es/blog/`, `/es/interests/`, etc.)
- **Detection:** `localStorage("preferred-locale")` stores the user's preference
- **Prompt:** `LocalePrompt.astro` detects the browser language and offers to switch to Spanish

The i18n functions are in `src/lib/i18n.ts`:
- `getLocaleFromPathname(pathname)`: detects the locale from the URL
- `switchLocalePath(pathname, targetLocale)`: builds the equivalent URL in the other language
- `localizedPath(pathname, locale)`: adds the `/es/` prefix when needed
- `toTagSlug(tag)`: normalizes tags for URLs (lowercase, no accents)

**Important rule:** every EN page has an ES equivalent. When you create an EN page, create the ES one too.

---

## Layout

There is a single layout: `src/layouts/BaseLayout.astro`.

Every page uses it. It renders:
- The full `<head>` (charset, viewport, meta description, OG tags, canonical, hreflang, RSS link, Google Fonts)
- `<SiteHeader>` with the navigation
- `<main class="content-grid py-12 md:py-16">` with the `<slot />`
- `<SiteFooter>`
- `<LocalePrompt>` (EN pages only)

Layout props:
```typescript
{
  title: string           // <title> and og:title
  description: string     // meta description and og:description
  ogType?: "website" | "article"  // default: "website"
  locale?: "en" | "es"    // document lang
  navLanguage?: "en" | "es"  // navigation language
}
```

---

## Reusable components

| Component | Location | Purpose |
|-----------|----------|---------|
| `SiteHeader` | `src/components/SiteHeader.astro` | Sticky header with nav, dropdown, mobile menu, profile picture |
| `SiteFooter` | `src/components/SiteFooter.astro` | Footer with copyright and credits |
| `LanguageSwitcher` | `src/components/LanguageSwitcher.astro` | EN/ES toggle in the header |
| `LocalePrompt` | `src/components/LocalePrompt.astro` | "¿Prefieres español?" card (EN only) |
| `ProjectCard` | `src/components/ProjectCard.astro` | Project card (technical or literary) |
| `Remark42Comments` | `src/components/Remark42Comments.astro` | Remark42 comments widget |
| `PhotoSlideshow` | `src/components/PhotoSlideshow.astro` | Photo slideshow (used on /running/) |
| `RunningIntro` | `src/components/RunningIntro.astro` | Intro of the running section |
| `PostList` | `src/components/PostList.astro` | Post list for the blog and tag pages |
| `UnrollText` | `src/components/UnrollText.astro` | Reveals a post's text as you scroll |

In addition, `src/lib/heroHover.ts` makes the hero sentences interactive on both home pages.

### Navigation without reloads

`BaseLayout` includes `<ClientRouter />`. Because of this, client scripts must initialize on `astro:page-load` and clean up on `astro:before-swap`.

---

## Styles

**Design system defined in `tailwind.config.mjs`:**

```javascript
colors: {
  ink:    "#1B1F23"   // main text, header background
  paper:  "#F7F4EE"   // page background
  accent: "#B14623"   // links, highlights (terracotta)
  muted:  "#5B5F65"   // secondary text
}
fontFamily: {
  serif:  ["Literata", "Georgia", "serif"]              // body text
  sans:   ["Literata", "Georgia", "serif"]              // body text
  nav:    ["Karla", "Arial", "sans-serif"]              // menu
  footer: ["'IBM Plex Sans'", "Arial", "sans-serif"]    // footer
}
```

**`src/styles/global.css`** contains:
- `@tailwind base/components/utilities` directives
- Body styles (background with subtle radial gradients)
- Global link styles
- `.content-grid` class (centered max-w-5xl container)
- `.prose-body` class (article typography, based on @tailwindcss/typography)
- Animated hero CSS (`.hero-*` classes, cursor keyframes)
- Titles in Special Elite, uppercase
- Duration of the page transition

---

## Static generation vs SSR

This site is **100% static** (`output: "static"` in `astro.config.mjs`).

- No API endpoints
- No server middleware
- No request-time rendering
- All content is generated at build time

Dynamic pages (`[slug].astro`, `[tag].astro`, `[...slug].astro`) use `getStaticPaths()` to generate every possible route at build time.

---

## How the blog works

1. Posts are written in Markdown in `src/content/blog/` (EN) and `src/content/blog/es/` (ES)
2. The frontmatter schema is validated with Zod in `src/content/config.ts`
3. `src/pages/blog/[slug].astro` generates one HTML page per post at build time
4. `src/utils/readingTime.ts` estimates the reading time (225 words per minute)
5. Tags generate pages through `src/pages/blog/tag/[tag].astro`
6. The RSS feed (`src/pages/rss.xml.ts`) only includes English posts

---

## Content collections

Defined in `src/content/config.ts`. There are two collections:

### `blog`
- **EN location:** `src/content/blog/*.md`
- **ES location:** `src/content/blog/es/*.md`
- **Key fields:** `title`, `date`, `lang`, `translationKey`, `excerpt`, `tags`, `featured_image`, `comments`

### `portfolio`
- **Technical projects:** `src/content/portfolio/coding/`
- **Literary projects:** `src/content/portfolio/literature/`
- **Key fields:** `name`, `lang`, `category`, `status`, `description`, `stack`, `image`, `url`

In both collections, `translationKey` links the EN and ES versions of the same content.

---

## External integrations

| Integration | Type | Configuration |
|-------------|------|---------------|
| Remark42 | Comments (self-hosted) | `PUBLIC_REMARK42_HOST`, `PUBLIC_REMARK42_SITE_ID` in `.env.local` |
| Google Fonts | Typography | Loaded in `BaseLayout.astro` via `<link>` with preconnect |
| @astrojs/sitemap | Automatic sitemap | `astro.config.mjs` |
| @astrojs/rss | RSS feed | `src/pages/rss.xml.ts` |
| Vercel | Hosting | `vercel.json` + Vercel dashboard |

There is currently no analytics.

---

## Key dependencies

| Package | Why it is there |
|---------|-----------------|
| `astro` | Main framework; generates the static site |
| `tailwindcss` | Utility CSS |
| `@tailwindcss/typography` | Prose styles for blog content |
| `@astrojs/sitemap` | Generates `/sitemap-index.xml` |
| `@astrojs/rss` | Generates `/rss.xml` for RSS readers |
| `marked` | Parses inline Markdown in blog excerpts |
| `typed.js` | Installed but **not used** in production (the hero uses custom JS) |
| `@astrojs/check` | Type checking for `.astro` files |
