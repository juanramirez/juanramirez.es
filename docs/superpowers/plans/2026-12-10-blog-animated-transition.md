# Blog list with large images and animated transition: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show full-width images in the blog lists and open each post with an animation, without a full reload.

**Architecture:** A `PostList.astro` component shared by the four lists, and `<ClientRouter />` in `BaseLayout.astro`. Every client script starts on `astro:page-load` and cleans up on `astro:before-swap`.

**Tech Stack:** Astro 5.18 (`astro:transitions`), Tailwind 3, `node:test` on the generated HTML, Remark42.

**Spec:** `docs/superpowers/specs/2026-12-10-blog-animated-transition-design.md`

## Global Constraints

- Exact texts: "Leer más" / "Read more" and "Volver al blog" / "Back to blog".
- Affected lists: `/blog`, `/es/blog` and the tag pages in both languages.
- The content of excerpts and articles does not change.
- Without JavaScript, every post must be readable through a normal link.
- With "reduce motion" there is no animation (`ClientRouter` already respects it; do not add CSS animations that ignore it).
- No new dependencies. One commit per task. Do not push until all are done: between tasks 2 and 6 some scripts are not adapted yet.
- Pattern for every script: bundled `<script>` (no `define:vars`; data goes in `data-*` attributes), `document.addEventListener("astro:page-load", init)`; `init` does nothing if its element is absent; timers, observers and `window`/`document` listeners are removed in `document.addEventListener("astro:before-swap", cleanup, { once: true })`.

## Review Focus

1. Going back from the 12th post in the list: the list keeps the revealed entries and the scroll position (task 3).
2. Opening two posts in a row: each shows its own comments, and existing comments still appear (task 4).
3. Leaving the home page mid-animation and returning: it starts from scratch, with no duplicated text or console errors (task 6).
4. After several navigations, the mobile menu still opens and closes with a single tap (task 2).
5. A post without an image looks right in the list and the transition is a cross-fade (tasks 1 and 7).

---

### Task 1: Shared list component

**Files:**
- Create: `src/components/PostList.astro`, `tests/build.test.mjs`
- Modify: `src/pages/blog/index.astro`, `src/pages/es/blog/index.astro`, `src/pages/blog/tag/[tag].astro`, `src/pages/es/blog/tag/[tag].astro`

**Interfaces:**
- Produces: `<PostList posts={CollectionEntry<"blog">[]} locale={"en"|"es"} id?={string} showReadingTime?={boolean} />`. Each post URL uses `getLocalizedContentSlug(post.slug, locale)`.

- [ ] **Step 1: Write the failing test**

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (p) => readFileSync(`dist/${p}/index.html`, "utf8");
const esTag = `es/blog/tag/${readdirSync("dist/es/blog/tag")[0]}`;

for (const [page, label] of [["blog", "Read more"], ["es/blog", "Leer más"], ["blog/tag/running", "Read more"], [esTag, "Leer más"]]) {
  test(`${page}: full-width image and ${label} link`, () => {
    const html = read(page);
    assert.ok(html.includes(label));
    assert.ok(!html.includes("md:grid-cols-9"));
  });
}
```

- [ ] **Step 2:** `npm run build && node --test tests/` → 4 failures.
- [ ] **Step 3:** Create `PostList.astro` from the current markup of `blog/index.astro`, in this order: date and author, title, image (`w-full`, linked, `tabindex="-1"`), excerpt, "Read more" link, tags. Use it on the four pages, with `id="blog-list"` on the two index pages and `showReadingTime` only on `/blog` (as today).
- [ ] **Step 4:** `npm run build && node --test tests/` → 4 passing. `npm run check` with no new errors.
- [ ] **Step 5:** `git commit -m "feat(blog): imágenes a todo el ancho y enlace Leer más en las listas"`

### Task 2: Enable navigation without reloads and adapt the header

**Files:**
- Modify: `src/layouts/BaseLayout.astro`, `src/components/SiteHeader.astro` (final script), `src/components/LanguageSwitcher.astro`, `src/components/LocalePrompt.astro`, `tests/build.test.mjs`

**Interfaces:**
- Produces: `<ClientRouter />` from `astro:transitions` in the `<head>`; the `astro:page-load` and `astro:before-swap` events available site-wide.

- [ ] **Step 1:** Test: `read("blog")` contains `astro-view-transitions-enabled`. Run it and see it fail.
- [ ] **Step 2:** Add `<ClientRouter />`. Adapt the three scripts to the global pattern; `openLabel` and `closeLabel` move to `data-*` attributes of the `#mobile-menu-toggle` button.
- [ ] **Step 3:** `npm run build && node --test tests/` → passing.
- [ ] **Step 4:** With `npm run preview`, at mobile width: navigate three times and open and close the menu (one tap, and also Escape). Switch language and check it is remembered in `localStorage["preferred-locale"]`.
- [ ] **Step 5:** `git commit -m "feat: navegación sin recarga con ClientRouter"`

### Task 3: Progressive list loading

**Files:**
- Modify: `public/scripts/load-more.client.js`, `public/scripts/load-more-es.client.js`

**Interfaces:**
- Consumes: `ul#blog-list` from task 1.

- [ ] **Step 1:** Replace the `DOMContentLoaded` start with `astro:page-load`; disconnect the observer and remove the added `<style>` on `astro:before-swap`. Store the number of revealed entries in `sessionStorage["blog-revealed:" + location.pathname]` and show them all at once on return. Restoring must happen on `astro:after-swap`, before the scroll position is restored.
- [ ] **Step 2:** In the browser: scroll down to the 12th post, open it and press back → same position. Repeat on `/es/blog`. Go to the home page and return: progressive loading still works.
- [ ] **Step 3:** `git commit -m "fix(blog): carga progresiva compatible con navegación sin recarga"`

### Task 4: Comments

**Files:**
- Modify: `src/components/Remark42Comments.astro`

- [ ] **Step 1:** Before changing anything, note how many comments a post with comments shows.
- [ ] **Step 2:** Adapt to the global pattern. Config: today's plus `url: location.origin + location.pathname` (the current default, so threads are kept). Load `${host}/web/embed.js` only once; if `window.REMARK42` already exists, call `window.REMARK42.createInstance(config)`; otherwise the script creates it on load from `window.remark_config`. On `astro:before-swap`, `window.REMARK42?.destroy()`. Keep props and styles.
- [ ] **Step 3:** Navigate list → post A → back → post B → a portfolio page. Each shows its own thread and A keeps the noted count. Also try a Spanish post. Remark42 may reject `localhost`; in that case, verify on a Vercel preview and say so.
- [ ] **Step 4:** `git commit -m "fix(comments): recrear Remark42 en cada navegación"`

### Task 5: Photo carousel

**Files:**
- Modify: `src/components/PhotoSlideshow.astro`

- [ ] **Step 1:** Adapt to the global pattern: `init` walks every carousel on the page (`[data-slideshow]`, with `images` as JSON in `data-images`), with independent state per carousel and `clearInterval` on cleanup.
- [ ] **Step 2:** Enter `/running`, leave and return twice: both carousels advance every 3 s (no faster), the arrows work and there are no console errors.
- [ ] **Step 3:** `git commit -m "fix(running): carrusel compatible con navegación sin recarga"`

### Task 6: Home page animation

**Files:**
- Modify: `src/pages/index.astro` (script), `src/pages/es/index.astro` (script)

- [ ] **Step 1:** Wrap each script in `init` following the global pattern, with all state inside. Return early if `#hero-intro` does not exist or `document.documentElement.lang` is not the page's (`en` / `es`), because both scripts stay registered after visiting both home pages. Cleanup cancels timers, removes the `scroll` listener, restores `overflowAnchor` and marks the sequence as aborted so the `setTimeout` and `requestAnimationFrame` loops end.
- [ ] **Step 2:** In both languages: direct load, leaving mid-animation and returning, and switching EN↔ES. The animation starts from scratch, only once, with no console errors.
- [ ] **Step 3:** `git commit -m "fix(home): animación compatible con navegación sin recarga"`

### Task 7: Image transition and "Back to blog"

**Files:**
- Modify: `src/components/PostList.astro`, `src/pages/blog/[slug].astro`, `src/pages/es/blog/[slug].astro`, `tests/build.test.mjs`

**Interfaces:**
- Produces: `transition:name={`post-image-${slug}`}` on the list image and on the post's header image.

- [ ] **Step 1:** Test: for the first post in `dist/blog` and `dist/es/blog`, its HTML contains "Back to blog" / "Volver al blog". Run it and see it fail.
- [ ] **Step 2:** Add `transition:name` in both places and the link to `/blog/` or `/es/blog/` between the text and the comments.
- [ ] **Step 3:** `npm run build && node --test tests/` → all passing; `npm run check` with no new errors.
- [ ] **Step 4:** In the browser: the image slides when opening and returning; a post without an image cross-fades; with "reduce motion" there is no animation; with JavaScript disabled, "Read more" opens the post.
- [ ] **Step 5:** `git commit -m "feat(blog): transición animada entre lista y entrada"`
