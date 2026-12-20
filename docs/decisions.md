# Architecture decisions

A record of the decisions made while building the site, with the reasoning behind each. Useful for understanding why the code is the way it is.

---

## Why Astro

**Decision:** Use Astro instead of Next.js, Gatsby, Hugo or other alternatives.

**Reasons:**
- The site is mostly static content (blog, portfolio): it needs neither server rendering nor React
- Astro outputs plain HTML by default, with no unnecessary client JavaScript
- Astro Content Collections with Zod schemas give type safety for Markdown content without extra complexity
- The islands architecture adds interactivity only where needed (animated hero, slideshow)
- Gentler learning curve than full-stack frameworks, for a personal site maintained with AI help

---

## Manual i18n instead of Astro's official integration

**Decision:** Handle both languages with a manual path prefix (`/es/`) and the functions in `src/lib/i18n.ts`, instead of `@astrojs/i18n`.

**Reasons:**
- Astro's official i18n did not exist, or was not mature, when the base of the site was built
- The path-prefix strategy is simple, predictable and easy to debug
- Language detection (localStorage + `navigator.language`) is fully under our control
- Moving to `@astrojs/i18n` is possible but means refactoring every ES page and the functions in `i18n.ts`

**Technical debt:** EN and ES pages are separate files that must be kept in sync by hand. A new section needs its ES file, and someone has to remember it.

---

## A single layout (BaseLayout.astro)

**Decision:** One layout for the whole site instead of specialized layouts per section.

**Reason:** The site looks consistent across sections. A single layout centralizes the `<head>`, SEO meta tags, hreflang and base styles.

**Consequence:** Layout props are necessarily generic (`title`, `description`, `ogType`, `locale`). A more specialized page (such as a landing page) might need a second layout.

---

## Remark42 instead of a commenting SaaS

**Decision:** Self-hosted Remark42 on Railway instead of Disqus, Cusdis or another commercial service.

**Reasons:**
- Full control over comment data
- No third-party tracking or advertising scripts
- The site migrated from Cusdis (`PUBLIC_CUSDIS_APP_ID` in `.env.local` is a leftover)
- Railway's free plan is enough for the site's volume of comments

**Risk:** If the Railway service goes down or is deleted, comments stop working without notice. Remark42 makes a daily backup in `./var/backup`, inside the same Railway volume; there is no copy outside it.

---

## Custom JavaScript hero instead of typed.js

**Decision:** The hero animation (`src/pages/index.astro`) uses about 500 lines of vanilla JavaScript instead of the `typed.js` library, which is installed as a dependency.

**Reason:** The animation is very specific: several phases, synchronized images, simultaneous opacity and scale changes, and text inserted at precise positions. `typed.js` only does simple typewriting.

**Technical debt:** `typed.js` is in `package.json` but unused. It could be removed, although it does not affect the bundle because Astro only includes what is imported.

---

## Images in `/public/` without automatic optimization

**Decision:** Running photos (`public/images/running/`, 40+ of them) and other legacy images are in `/public/` and skip Astro's image optimizer.

**Reason:** The slideshow and old posts point to `/assets/` or `/images/` directly. Moving them into Astro's optimizer means updating every reference.

**Technical debt:** Images in `/public/` are served as they are: no WebP conversion, no multiple sizes for `srcset`. This hurts loading performance, especially on mobile.

**Recommendation:** For new images, use Astro's `<Image>` component with imports. Migrate existing ones gradually.

---

## Folder structure inside `src/content/`

**Decision:** Spanish posts are in `src/content/blog/es/` (a subfolder) instead of a separate folder at the `src/content/` level.

**Reason:** Astro allows collections with subfolders and filtering by the `lang` frontmatter field. Keeping the whole blog under `src/content/blog/` groups content naturally.

**Consequence:** ES post slugs include the `es/` prefix internally, which `getLocalizedContentSlug()` in `src/lib/i18n.ts` removes.

---

## Blog list: large image and excerpt (December 2026)

**Decision:** Each entry in the list shows, in this order: date, title, large image, excerpt, "Read more" link ("Leer más") and tags. The `PostList.astro` component is shared by the blog and the tag pages in both languages.

**Reason:** Give images more room, and show more text.

**Height limit:** In the list, images are at most 384 px tall (`max-h-96`) so that moving from one post to the next does not take long. Taller images are scaled down whole (not cropped) and centered; images are not enlarged beyond their own size. On the post page they stay full width.

---

## The blog index is paginated (December 2026)

**Decision:** Five posts per page. "More posts" replaces the visible ones with the next five; "Newer posts" goes back. It replaces the earlier behaviour that revealed posts one by one while scrolling.

- All posts are in the HTML; `src/lib/blogPagination.ts` shows one page at a time. Without JavaScript the whole list is visible.
- The page is kept in the URL (`?page=2`), so the browser's back button and "Back to blog" return to it. The "Blog" link in the header goes to the newest posts.
- Tag pages are not paginated.

---

## "Read more" navigates to the post, with an animation (December 2026)

**Decision:** Use Astro's `<ClientRouter />`. When a post is opened, its date, title, image and tags move from their place in the list to their place on the post page (0.7 s), without reloading the page.

**Rejected alternative:** Expanding the full text and comments inside the list. Navigating keeps one URL per post.

**Consequences:**
- Scripts no longer run again on every page. Every client script must initialize on `astro:page-load` and clean up on `astro:before-swap`.
- Scripts cannot use `define:vars`; data is passed through `data-*` attributes.
- With "reduce motion" enabled there is no animation.
- "Back to blog" always goes to the index (on the page the reader was on), even when coming from a tag page.

---

## The post text unrolls as you scroll (December 2026)

**Decision:** When arriving from the list, the post body is revealed like a scroll of parchment as you scroll down (`UnrollText.astro`). What has been revealed is never hidden again.

**Consequence:** When opening the URL directly, or with "reduce motion", the full text is visible.

---

## Fonts (December 2026)

| Use | Font |
|-----|------|
| Titles (`h1`–`h4`, `.title-font`) and the whole hero | Special Elite, uppercase |
| Body text | Literata |
| Menu | Karla |
| Footer | IBM Plex Sans |

**Reason:** Titles should look typewritten; paragraphs should have character without losing legibility; and the menu should be sans-serif.

**Details:**
- Special Elite has no bold: titles use weight 400 so the browser does not fake it.
- The name in the header is shifted down by `0.15em`. The font reserves room for descenders, so in uppercase the text looked off-center.

---

## Interactive hero (December 2026)

**Decision:** As soon as a sentence has been typed, it shows its photo and its text is tinted slightly (`src/lib/heroHover.ts`), even while the rest is still being revealed; the hovered photo wins over the animation. With a mouse, on hover (on leaving, the animation's current photo returns, the beach one at the end); on a touch screen, on tap; with a keyboard, on focus.

**Reason:** To be able to see the photo for each facet again.

The footnote explaining ABI shows the same photo as the "I have an ABI" sentence.

**Note:** The hero sits at the top of the page rather than vertically centered. This is intentional: it is liked that way.

---

## Header links light up like buttons (December 2026)

**Decision:** On hover or keyboard focus, the header links (menu and language switcher) get a light background with a slightly raised look, like a button. On screens 768 px and wider the button fills the whole height of the bar; on smaller ones it is a small rounded rectangle. Neither moves the text or changes the height of the bar.

---

## The footer stays at the bottom of the window (December 2026)

**Decision:** On screens 640 px and wider the footer is always visible, in a more compact form. On phones it stays at the end of the page.

**Reason for the phone exception:** There it is about 130 px tall and would cover part of the screen, including the hero while it is being typed.

---

## DoctorPlan: link to the app on its own subdomain (December 2026)

The DoctorPlan portfolio page links to <https://on-duty.juan-ramirez.es>, the web application of the [on-duty](https://github.com/juanramirez/on-duty) project, deployed on Fly.io (app `on-duty-service`; see `docs/deploy.md` in its `feat/credits-phase2` branch). DNS for the subdomain is an `A` and an `AAAA` record at Piensa Solutions.

**Rejected alternative:** a static copy of the old demo, with the genetic algorithm running in the browser, hosted inside this site. It was built (branch `static-demo` of on-duty) and then discarded: the application belongs on its own subdomain.

---

## HillPace: link to the app already deployed (December 2026)

The HillPace portfolio page links to <https://hillpace.juan-ramirez.es>, the web application deployed on Fly.io from its own repository. Unlike the DoctorPlan demo, nothing of it is hosted with this site: it is a full application with accounts and credits, and it was already running.

---

## Anonymous comments (December 2026)

**Decision:** Anyone can comment without an account (`AUTH_ANON=true` on Railway). Railway is on the free plan.

**Consequences:**
- The service sleeps after a few idle minutes; the first visit may take a few seconds to load comments.
- No administrator is configured.

---

## Tests on the build output (December 2026)

**Decision:** `tests/build.test.mjs` checks the generated HTML with `node:test`, with no new dependencies.

```bash
npm run build && node --test tests/*.test.mjs
```

---

## Atomic commits

**Decision:** One commit per change or fix.

---

## Documentation in English (December 2026)

**Decision:** All documentation is written in English. Information that should not be public goes in the private repository `webpage-private`.

---

## The `blueprint/` folder

**What it is:** A folder with YAML specs of the project (`ARCHITECTURE.yaml`, `ASSETS_MANIFEST.yaml`, `CONTENT_INDEX.yaml`) and a copy of the content.

**Important:** `blueprint/ARCHITECTURE.yaml` mentions Hyvor Talk as the comment system, but the code uses Remark42. This `/docs/` documentation is more reliable than the blueprint about the current state of the project.

**Purpose:** Backup and reconstruction context for AI assistants.

---

## DoctorPlan is now called on-duty (December 2026)

**Decision:** The project is named **on-duty**, after its repository and subdomain. The name DoctorPlan is dropped.

**What changed:** The portfolio cards (`on-duty-organizer*.md`) and the logo folder (`public/images/projects/on-duty/`). The URLs do not change: the page is still `/portfolio/coding/on-duty-organizer/`.

**What did not change:** Old commit messages and the December 2026 entries above still say DoctorPlan. The history was not rewritten: it would have changed the hash of 85 published commits and the messages would no longer match their diffs.

---

## Known technical debt

| Debt | Impact | Effort to fix |
|------|--------|---------------|
| `typed.js` in package.json, unused | Minimal (not in the bundle) | Low: remove the dependency |
| `PUBLIC_CUSDIS_APP_ID` in .env.local, unused | None | Low: remove the variable |
| Unoptimized images in `/public/` | Mobile performance | High: gradual migration |
| Manual i18n without coverage checks | EN posts without ES, or the reverse | Medium: add a CI check |
| `blueprint/` out of date with the code | Confuses new developers | Low: update or delete ARCHITECTURE.yaml |
| Legacy `/assets/images/` paths in old posts | Some images may be broken | Medium: audit and migrate |
| `featured-image` and `featured_image` as separate schema fields | Inconsistency in old posts | Low: normalize in new posts |
| The `/running/` carousel overflows on mobile (664 px on a 390 px screen) | The page scrolls sideways | Low |
| A first visit to an ES post can redirect to an EN URL that does not exist | 404 page | Low |
| `npm run check` reports old type errors (165) | Hides new errors | Medium |
| Remark42 pre-moderates links and has no administrator | A comment with links could stay unapproved | Low: set `ADMIN_SHARED_ID` |

---

## Recommended improvements

1. **Add analytics.** The site has none. Plausible or Fathom would be good privacy-first options that work with Astro.

2. **Optimize running photos.** Convert the slideshow photos to WebP with Astro's `<Image>` to improve Core Web Vitals.

3. **Spanish RSS.** The current feed only includes English posts. Create `/es/rss.xml` for Spanish readers.

4. **Remove unused items:** `typed.js` and the `PUBLIC_CUSDIS_APP_ID` variable.

5. **Centralize social links.** They are scattered across several files. A `src/config/social.ts` file would make them easier to update.
