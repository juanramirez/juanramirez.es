# Blog workflow

## How to write a new post

### 1. Create the Markdown file

**English post:** `src/content/blog/YYYY-MM-DD-post-title.md`
**Spanish post:** `src/content/blog/es/YYYY-MM-DD-titulo-del-post.md`

File names are the date as `YYYY-MM-DD` followed by a descriptive, hyphenated slug. For example:
```
2026-05-23-my-new-post.md
2026-05-23-mi-nuevo-post.md   ← ES version
```

### 2. Add the frontmatter

**Minimal frontmatter (English post):**
```yaml
---
title: "Post title"
date: 2026-05-23
author: "Juan Ramírez"
excerpt: "One or two sentences shown in the blog list and the RSS feed."
tags: [tag1, tag2]
---
```

**Full frontmatter with every option:**
```yaml
---
title: "Post title"
lang: en                          # "en" or "es", used for filtering
translationKey: post-slug         # same value in EN and ES to link them
date: 2026-05-23
author: "Juan Ramírez"
excerpt: "Short summary of the post."
tags: [running, abi]
featured_image: "/images/posts/image-name.jpg"
comments: true                    # false to disable comments on this post
---
```

**Spanish post:** the same frontmatter with `lang: es` and translated texts:
```yaml
---
title: "Título del post en español"
lang: es
translationKey: post-slug         # must match the EN post
date: 2026-05-23
author: "Juan Ramírez"
excerpt: "Resumen en español."
tags: [running, abi]
featured_image: "/images/posts/image-name.jpg"
---
```

---

## Frontmatter fields

| Field | Required | Description |
|-------|----------|-------------|
| `title` | ✅ | Post title. Shown in the list, on the page and in `<title>` |
| `date` | ✅ | Publication date. `YYYY-MM-DD` or `YYYY-MM-DD HH:MM:SS +0200` |
| `excerpt` | ✅ | Short summary. Shown in the blog list and the RSS feed |
| `lang` | — | `"en"` or `"es"`. Default: `"en"`. Essential for ES posts |
| `translationKey` | — | Unique string linking the EN post with its ES translation |
| `author` | — | Default: `"Juan Ramírez"`. Change it if someone else wrote the post (e.g. Blanca) |
| `tags` | — | Array of strings, e.g. `[running, abi, work]`. Normalized automatically |
| `featured_image` | — | Path to the featured image. Use `/images/posts/name.jpg` |
| `comments` | — | Default: `true`. Set to `false` to disable Remark42 on that post |

---

## Where blog images go

Put images in `public/images/posts/` and reference them as `/images/posts/file-name.jpg`.

Supported formats: JPEG, PNG, WebP, GIF. JPEG or WebP are recommended for new posts.

---

## Tags

There is no central list of tags. Tags currently in use include:

`abi`, `sequels`, `rehabilitation`, `neurology`, `work`, `running`, `half-marathon`, `paternity`, `family`, `caregiving`, `blog`

To add a new tag, just use it in the frontmatter. A `/blog/tag/<tag>/` page is created on the next build.

Tags with spaces or accents are normalized for URLs: `"medio maratón"` → `/blog/tag/medio-maraton/`.

---

## Drafts

There is no native `draft` field in this setup. To keep a post unpublished:

1. **Do not add the file yet**: the simplest option
2. **`hidden: true` in the frontmatter** exists in the `portfolio` collection but not in `blog`. For the blog, the only reliable option is not creating the file until it is ready

---

## Publishing

A post is published automatically when you push to `main`. There is no manual "publish" step. Posts with a future `date` **are published** on the next build (Astro does not filter by date unless the code does it explicitly).

Full flow:
1. Create the `.md` file with frontmatter and content
2. `git add src/content/blog/new-post.md`
3. `git commit -m "feat(blog): add new post about X"`
4. `git push origin main`
5. Vercel deploys automatically in about 1–2 minutes

---

## Common mistakes

| Problem | Cause | Fix |
|---------|-------|-----|
| The post does not appear in the list | Wrong or missing `lang` in an ES post | Add `lang: es` to the frontmatter |
| EN and ES posts are not linked | `translationKey` differs or is missing | Use the same value in both files |
| The featured image does not show | Wrong path or image not committed | Check the file exists in `public/images/posts/` and the path starts with `/images/posts/` |
| Build fails with a schema error | Invalid frontmatter (missing field or wrong type) | `title`, `date` and `excerpt` are required. `date` must be a valid date |
| Tags do not generate pages | Tags with special characters | Tags are normalized automatically; check with `npm run build` |
| Comments do not appear | Environment variables not set | Check `.env.local` or the Vercel variables |
