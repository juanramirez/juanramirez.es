# Editing content

A guide to changing the site without needing to know how to program. If something is unclear, ask a developer or an AI assistant with this repository as context.

---

## Changing page texts

Page texts are written directly in the `.astro` files in `src/pages/`.

| Page | EN file | ES file |
|------|---------|---------|
| Home | `src/pages/index.astro` | `src/pages/es/index.astro` |
| Blog (list) | `src/pages/blog/index.astro` | `src/pages/es/blog/index.astro` |
| Technical projects | `src/pages/coding.astro` | `src/pages/es/coding.astro` |
| Literary projects | `src/pages/literary-portfolio.astro` | `src/pages/es/literary-portfolio.astro` |
| Running | `src/pages/interests/running.astro` | `src/pages/es/interests/running.astro` |
| Interests | `src/pages/interests/index.astro` | `src/pages/es/interests/index.astro` |

> **Important:** the site is bilingual. Every text change in the EN version must also be made in the matching ES version.

---

## Changing images

### Profile picture (header)
Replace `public/images/profile/juan.jpeg`, keeping the same file name.

### Animated hero images
Hero images are in `public/images/hero/`. The file names in use are referenced in `src/pages/index.astro` (and `src/pages/es/index.astro`). To change an image, replace the file keeping its name, or update the reference in the hero script.

### Blog post images
Featured images go in `public/images/posts/` and are referenced in the post frontmatter with `featured_image: "/images/posts/file-name.jpg"`.

### Running photos
Slideshow photos are in `public/images/running/`. To add one, copy the JPEG/PNG into that folder and add its reference to the array used by `PhotoSlideshow.astro`.

---

## Changing the navigation

The navigation is in `src/components/SiteHeader.astro`.

- **Menu links:** look for the navigation array inside the file
- **Interests dropdown:** also in `SiteHeader.astro`
- **Mobile version:** the same file handles the hamburger menu

> **Important:** the navigation is not in a separate configuration file; it is in the component itself. Both EN and ES headers are in `SiteHeader.astro` (the component receives `navLanguage` as a prop and renders the matching texts).

---

## Changing the footer

The footer is in `src/components/SiteFooter.astro`. It contains:
- The copyright year (set automatically)
- Build credits (Astro, Tailwind, Claude Code, GitHub Copilot)
- The last update date

To change the credits or add or remove links, edit that file.

---

## Adding a new page

1. Create `src/pages/new-page.astro` (EN)
2. Create `src/pages/es/new-page.astro` (ES)
3. Use `BaseLayout.astro` as the layout with a suitable `title` and `description`
4. Add the link in `SiteHeader.astro` if it should appear in the navigation

Minimal example:
```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Page title" description="SEO description">
  <h1>Page content</h1>
</BaseLayout>
```

---

## Editing SEO metadata

Each page passes its SEO metadata as props to `BaseLayout`:

```astro
<BaseLayout
  title="Title shown in the browser and Google"
  description="Description shown in search results (150-160 chars)"
  ogType="article"
>
```

`BaseLayout` generates automatically:
- `<title>` and `og:title`
- `<meta name="description">` and `og:description`
- Twitter Card tags
- Canonical link
- hreflang alternates (EN/ES)

For blog posts, the frontmatter `title` and `excerpt` are used as the SEO title and description.

---

## Changing social links

Social links (GitHub, Strava, LinkedIn, etc.) are written directly in the pages where they appear. There is no central configuration file for them.

Use `grep -r "strava.com\|linkedin.com\|github.com" src/` to find them.

---

## Changing colors and fonts

The site's colors and fonts are defined in `tailwind.config.mjs`:

```javascript
colors: {
  ink:    "#1B1F23"   // main text
  paper:  "#F7F4EE"   // background
  accent: "#B14623"   // links and highlights
  muted:  "#5B5F65"   // secondary text
}
```

Changing a value there affects the whole site. It takes effect on the next `npm run build`.
