import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

for (const [page, lang] of [["portfolio/coding/on-duty-organizer", "en"], ["es/portfolio/coding/on-duty-organizer", "es"]]) {
  test(`${page}: enlaza la demo de DoctorPlan en su idioma`, () => {
    const html = readFileSync(`dist/${page}/index.html`, "utf8");
    assert.ok(html.includes(`href="/demos/doctorplan/?lang=${lang}"`));
  });
}

test("la demo de DoctorPlan se publica con sus scripts", () => {
  for (const file of ["index.html", "local-api.js", "worker.js"]) {
    assert.ok(existsSync(`dist/demos/doctorplan/${file}`), file);
  }
});

for (const page of ["portfolio/coding/hillpace", "es/portfolio/coding/hillpace"]) {
  test(`${page}: enlaza la aplicación web de HillPace`, () => {
    const html = readFileSync(`dist/${page}/index.html`, "utf8");
    assert.ok(html.includes('href="https://hillpace.juan-ramirez.es'));
  });
}
