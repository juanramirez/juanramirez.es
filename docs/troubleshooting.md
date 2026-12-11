# Troubleshooting

## Build errors

### `npm run build` fails with a schema error

**Symptom:** The build fails with an error such as `ZodError` or `Expected string, received undefined`.

**Cause:** A Markdown file has wrong frontmatter or is missing a required field.

**Fix:**
1. Read the error message: it names the file and the field
2. Check that the post has `title`, `date` and `excerpt` (all three are required in the blog)
3. Check that `date` is a valid date (`2026-05-23` or `2026-05-23 10:00:00 +0200`)
4. Run `npm run check` to see type errors before building

---

### `npm run build` fails with a TypeScript error

**Symptom:** A type error in an `.astro` or `.ts` file.

**Fix:**
```bash
npm run check
```
This runs `astro check` and shows each type error with its exact location.

---

### The build is very slow or hangs

**Likely cause:** Large images in `public/images/running/` or similar.

**Fix:** Images in `/public/` are not processed by Astro (they skip the image optimizer). If the build is slow, the cause is probably something else: check the terminal output to see which step takes longest.

---

## Broken images

### Post images do not show

**Cause:** The `featured_image` path does not match where the file really is.

**Check:**
- Files must be in `public/images/posts/`
- The frontmatter path must be `/images/posts/file-name.jpg` (leading `/`, without `public`)

**Correct example:**
```yaml
featured_image: "/images/posts/my-image.jpg"
```
The file itself: `public/images/posts/my-image.jpg`

---

### Old images with `/assets/images/` paths

The oldest posts (migrated from WordPress) use paths like `/assets/images/posts/image.jpg`. Those images may be in `public/assets/images/` (a legacy folder). If an image does not load, check that location.

---

## Wrong routes / 404

### A page returns 404

**Possible causes:**
1. The file does not exist in `src/pages/` (EN or ES)
2. The post slug does not match the file name
3. A `/portfolio/` route instead of `/interests/`: `vercel.json` redirects `/portfolio` → `/interests`, but only on Vercel, not locally

**To debug locally:** `npm run build && npm run preview` and open the failing URL.

---

### `/portfolio` redirects do not work locally

**Cause:** Only Vercel applies the redirects in `vercel.json`. They do not apply with `npm run dev` or `npm run preview`.

**Fix:** To test redirects, deploy to Vercel (a preview deployment from a pull request).

---

## Comments (Remark42)

### Comments do not appear

**Check in order:**

1. **Is the Railway service running?**
   Open the Railway dashboard and check that the Remark42 service is up.

2. **Are the environment variables set?**
   Locally: check that `.env.local` has `PUBLIC_REMARK42_HOST` and `PUBLIC_REMARK42_SITE_ID`.
   In production: check the Vercel dashboard.

3. **Does the post have `comments: false` in its frontmatter?**
   If so, the widget is not rendered. Set it to `true` or remove it (the default is `true`).

4. **Are there errors in the browser console?**
   Open DevTools → Console and look for errors mentioning `remark42` or the Railway host.
   Locally, `Remark42: Protocol mismatch` is expected.

### "No login method available" when trying to comment

The server has no login provider. Check:

1. `https://remark42-production-7145.up.railway.app/auth/list` should return `["anonymous"]`.
2. In the service's **Console** tab, see which variables it actually receives:
   ```bash
   env | grep AUTH_
   ```
   `AUTH_ANON=true` should be listed. If you see old values, the changes have not been applied: press "Deploy" on the project canvas (not "Redeploy").

---

## Astro errors

### `Cannot find module` on import

**Cause:** Importing a module that does not exist, or a wrong path.

**Fix:** Check the import path. `baseUrl: "."` in `tsconfig.json` allows imports from the project root (`src/lib/i18n`), and relative imports (`./lib/i18n`) also work.

---

### `getStaticPaths` error in dynamic pages

**Symptom:** The build fails in `[slug].astro` or `[tag].astro`.

**Cause:** `getStaticPaths()` does not return the right shape, or a post has invalid data.

**Fix:** Check that the Markdown files have valid frontmatter. The error usually names the offending post.

---

## Dependencies

### `npm install` fails

**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Incompatible Node version

**Check:**
```bash
node --version
```
It must be ≥ 18. If it is older, install a recent LTS with `nvm` or from nodejs.org.

---

## i18n

### A Spanish post does not appear on `/es/blog/`

**Most common cause:** The file is in `src/content/blog/es/` but is missing `lang: es` in its frontmatter.

**Why:** The code filters posts by `lang`. Without it the default is `"en"`, so the post shows up in the English version instead.

### The `LanguageSwitcher` leads to a 404

**Cause:** The ES equivalent of the EN page does not exist.

**Fix:** Create the matching page or post in the ES version.
