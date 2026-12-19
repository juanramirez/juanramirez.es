import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (p) => readFileSync(`dist/${p}/index.html`, "utf8");
const esTag = `es/blog/tag/${readdirSync("dist/es/blog/tag")[0]}`;

for (const [page, label] of [["blog", "Read more"], ["es/blog", "Leer más"], ["blog/tag/running", "Read more"], [esTag, "Leer más"]]) {
  test(`${page}: imagen a todo el ancho y enlace ${label}`, () => {
    const html = read(page);
    assert.ok(html.includes(label));
    assert.ok(!html.includes("md:grid-cols-9"));
  });
}

for (const [page, href] of [["blog", "/blog/"], ["es/blog", "/es/blog/"]]) {
  test(`${page}: "Blog" en el breadcrumb enlaza a la home del blog`, () => {
    assert.match(read(page), new RegExp(`<a href="${href}" aria-current="page" data-blog-home`));
  });
}

test("navegación sin recarga activada", () => {
  assert.ok(read("blog").includes("astro-view-transitions-enabled"));
});

for (const [list, label] of [["blog", "Back to blog"], ["es/blog", "Volver al blog"]]) {
  test(`${list}: la primera entrada enlaza «${label}»`, () => {
    const [, href] = read(list).match(new RegExp(`href="/(${list}/\\d{4}-[^"]+)/"`));
    assert.ok(read(href).includes(label));
  });
}

for (const list of ["blog", "es/blog"]) {
  test(`${list}: título, fecha, etiquetas e imagen viajan de la lista a la entrada`, () => {
    const [, href, slug] = read(list).match(new RegExp(`href="/(${list}/(\\d{4}-[^"/]+))/"`));
    for (const part of ["title", "meta", "tags", "image"]) {
      const name = `view-transition-name: post-${part}-${slug};`;
      assert.ok(read(list).includes(name), `lista sin ${part}`);
      assert.ok(read(href).includes(name), `entrada sin ${part}`);
    }
  });
}
