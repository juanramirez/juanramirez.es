import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

for (const [project, url] of [["on-duty-organizer", "https://on-duty.juan-ramirez.es"], ["hillpace", "https://hillpace.juan-ramirez.es"]]) {
  for (const page of [`portfolio/coding/${project}`, `es/portfolio/coding/${project}`]) {
    test(`${page}: enlaza la aplicación web`, () => {
      const html = readFileSync(`dist/${page}/index.html`, "utf8");
      assert.ok(html.includes(`href="${url}`));
    });
  }
}
