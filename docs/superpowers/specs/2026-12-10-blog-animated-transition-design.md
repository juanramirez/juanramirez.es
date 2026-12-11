# Design: blog list with large images and an animated transition to the post

## Intent
Give images more room in the list, and go from the list to a post, with its comments, through an animation and without a full reload.

## Goals
- Full-width image, with the text below it.
- Each list entry shows only the `excerpt` and a "Read more" link ("Leer más" in Spanish).
- Following it replaces the list, with an animation, with the full post, its comments and the comment box.
- Each post keeps its own URL, and the back button returns to the list.
- The post has a "Back to blog" ("Volver al blog") link.
- Applies to `/blog`, `/es/blog` and the tag pages in both languages.

## Out of scope
- Changing the content of excerpts or articles.

## What must not happen
- Comments, the progressive list loading or the home page animation breaking when navigating without reloads.
- A post being unreadable without JavaScript.

## Approaches considered
- **Astro View Transitions, `<ClientRouter />` (chosen):** URLs, back button and comments come from the pages themselves; existing scripts have to be adapted.
- **Expanding the post inside the list:** no page change, but requires injecting text and managing comments by hand.
- **Including every full text, hidden, in the list:** opens instantly, but the page grows with every post.

## How it works
- `<ClientRouter />` is added to `BaseLayout.astro`, so it affects navigation across the whole site.
- Every script that runs on page load must start again after each navigation (`astro:page-load`) and clean up what it left behind.
- Remark42 is destroyed and recreated on each post.

## My calls (correct them if you like)
- The title, date, tags and image move from their place in the list to their place on the post; everything else cross-fades.
- With "reduce motion" enabled in the system, there is no animation.

## Left to the implementer
Animation duration, and how to share the design between the four lists.
