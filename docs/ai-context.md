# Context for AI assistants

This file helps an AI assistant (Claude, Copilot, Cursor, etc.) understand the project's conventions and constraints before changing anything. Read it before proposing or implementing any change.

---

## What the project is

Personal site of **Juan Ramírez**: brain tumor survivor with an acquired brain injury (ABI), writer, adaptive runner. The tone is personal, reflective and honest. It is not a corporate portfolio.

The author's story (brain tumor in 2020, three neurosurgeries, rehabilitation) is part of the blog content. Treat it with respect and consistency.

---

## Stack and fundamental constraints

- **Astro 5 with `static` output:** no server, no SSR, no API routes. Everything is generated at build time.
- **Tailwind CSS 3:** no CSS-in-JS, no CSS modules, no styled-components.
- **TypeScript strict:** all new code must pass `astro check`.
- **No React/Vue/Svelte:** components are `.astro`. Do not add UI frameworks without a clear reason.
- **No database:** content lives in Markdown files in `src/content/`.

---

## Design system (do not change without agreement)

Design tokens are in `tailwind.config.mjs`. **Do not hardcode colors except in justified, exceptional cases.**

```javascript
ink:    "#1B1F23"   // main text, header background
paper:  "#F7F4EE"   // page background
accent: "#B14623"   // links, highlights, interactive elements
muted:  "#5B5F65"   // secondary text, metadata
```

**Fonts:**
- Special Elite (uppercase) → titles and hero; applied in `global.css` to `h1`–`h4` and `.title-font`
- `font-serif` and `font-sans` (Literata) → body text
- `font-nav` (Karla) → menu
- `font-footer` (IBM Plex Sans) → footer

The visual style is minimalist and editorial, with plenty of white space. Avoid unnecessary decoration.

---

## Bilingual rule (critical)

**Every page has an EN and an ES version.** If you change one, check whether the change applies to the other.

| Version | Location |
|---------|----------|
| English | `src/pages/*.astro`, `src/pages/blog/`, etc. |
| Spanish | `src/pages/es/*.astro`, `src/pages/es/blog/`, etc. |

The code of both versions is usually almost identical except for the texts. There is no automatic translation: translations are manual.

When adding a feature to an EN page, **always ask whether it should also go into ES** before assuming it should.

---

## Documentation

Write all documentation in English.

---

## Naming conventions

| Element | Convention | Example |
|---------|------------|---------|
| Astro components | PascalCase | `SiteHeader.astro`, `ProjectCard.astro` |
| Astro pages | kebab-case | `literary-portfolio.astro` |
| Blog files | `YYYY-MM-DD-slug.md` | `2026-05-23-my-post.md` |
| Hero CSS IDs | kebab-case with `hero-` prefix | `#hero-intro`, `#hero-alive` |
| Hero CSS classes | kebab-case with `hero-` prefix | `.hero-title`, `.hero-added-word` |
| Public environment variables | `PUBLIC_` prefix | `PUBLIC_REMARK42_HOST` |
| TS utilities | camelCase | `readingTime()`, `getLocaleFromPathname()` |

---

## Preferred patterns

### Components
```astro
---
// Props with an explicit interface
interface Props {
  title: string;
  locale?: 'en' | 'es';
}
const { title, locale = 'en' } = Astro.props;
---
```

### i18n
Always use the functions in `src/lib/i18n.ts`. Do not build localized routes by hand.

```typescript
import { localizedPath, switchLocalePath } from '../lib/i18n';
```

### New images
For new (non-legacy) images, use Astro's `<Image>` component:
```astro
import { Image } from 'astro:assets';
<Image src={imageFile} alt="description" width={800} height={600} />
```

For images in `/public/` (legacy), use absolute paths from the root: `/images/posts/name.jpg`.

### Markdown content
Post frontmatter must follow the schema in `src/content/config.ts`. Required blog fields: `title`, `date`, `excerpt`. Do not invent new fields without updating the Zod schema.

---

## Things NOT to do

### Do not add unnecessary client JavaScript
Astro sends no JS to the client unless you use a `client:*` directive or a `<script>`. Most components need no client JS.

### Do not use UI frameworks without a reason
Do not add React, Vue, Svelte or similar for components that can be plain Astro. Only if the interactivity cannot be done in vanilla JS.

### Do not create EN-only or ES-only routes
When creating a page, create both versions. If for some reason only the EN one is created, leave an explicit TODO.

### Do not hardcode routes with or without `/es/`
Use the functions in `src/lib/i18n.ts` to build localized routes.

### Do not change `src/styles/global.css` lightly
The hero styles (`.hero-*`, `#hero-*`, cursor keyframes) live there and are part of the most complex animation on the site. Changes can break the hero.

### Do not remove `translationKey` from existing posts
It links the EN and ES versions of a post. Removing it breaks the hreflang alternates and the `LanguageSwitcher`.

### Do not rename published image files
Existing posts reference images by path. Renaming a file without updating every reference breaks images.

### Do not assume `blueprint/ARCHITECTURE.yaml` is current
The blueprint may be outdated. The code in `src/` is the source of truth.

---

## How to add features without breaking consistency

### New static page
1. Create `src/pages/new-page.astro` with `BaseLayout` and title/description props
2. Create `src/pages/es/new-page.astro` with the ES version
3. Add it to the navigation in `SiteHeader.astro` (both versions of the nav)
4. Check hreflang in BaseLayout (generated automatically if `locale` and `navLanguage` are passed correctly)

### New content collection
1. Add the collection in `src/content/config.ts` with a Zod schema
2. Create the folder `src/content/new-collection/`
3. Create the index and detail pages in `src/pages/`
4. Mirror them in `src/pages/es/`

### New component
1. Create it in `src/components/ComponentName.astro`
2. Type the props with `interface Props`
3. If it needs i18n, take `locale` as a prop and use it for texts

### New blog frontmatter field
1. Add it to the Zod schema in `src/content/config.ts`
2. Make it `.optional()` so existing posts do not break
3. Update `blog-workflow.md` in this documentation

### New external integration (analytics, CMS, etc.)
1. If it needs environment variables, add them to `.env.local`, with the `PUBLIC_` prefix if they reach the browser
2. Document the variables needed on Vercel in `deployment.md`
3. Update the external integrations table in `architecture.md`

---

## Key files

| File | Why it matters |
|------|----------------|
| `src/layouts/BaseLayout.astro` | All SEO `<head>` and page structure goes through it |
| `src/lib/i18n.ts` | Bilingual routing functions; do not build routes without it |
| `src/content/config.ts` | Schema for all content; change with care |
| `src/styles/global.css` | Global styles + animated hero CSS |
| `tailwind.config.mjs` | Design tokens (colors, fonts); source of truth for the design system |
| `src/pages/index.astro` | Animated hero (~500 lines of JS); complex, handle with care |
| `src/components/SiteHeader.astro` | Full EN+ES navigation, dropdown, mobile menu |
| `vercel.json` | Redirects for old routes; do not remove |

---

## Working with the author

Be explicit and clear, and confirm before making big changes. Prefer proposing and asking for confirmation before structural changes. There is more context in the private repository `webpage-private`.

Preferred code style: no unnecessary comments, clean and self-explanatory code, no over-engineering.
