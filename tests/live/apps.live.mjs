// Smoke test of the two published web applications that the portfolio links to.
// It needs internet and the apps deployed, so it is NOT part of `node --test tests/*.test.mjs`.
// Run it with: npm run test:live
import { test } from "node:test";
import assert from "node:assert/strict";

const get = (url) => fetch(url, { signal: AbortSignal.timeout(20_000), redirect: "manual" });

test("on-duty: la página principal responde con HTML", async () => {
  const res = await get("https://on-duty.juan-ramirez.es/");
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/html/);
  assert.match(await res.text(), /<title>On-duty/i);
});

test("on-duty: /health responde ok", async () => {
  const res = await get("https://on-duty.juan-ramirez.es/health");
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, "ok");
});

test("HillPace: la página principal responde con HTML", async () => {
  const res = await get("https://hillpace.juan-ramirez.es/");
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/html/);
  assert.match(await res.text(), /<title>HillPace/i);
});

test("HillPace: /api/config publica los parámetros de precio y nunca el login de desarrollo", async () => {
  const res = await get("https://hillpace.juan-ramirez.es/api/config");
  assert.equal(res.status, 200);
  const config = await res.json();
  assert.equal(config.dev_login, false, "el login de prueba no debe estar activo en producción");
  assert.ok(config.pricing && config.pricing.effort_per_km > 0);
});
