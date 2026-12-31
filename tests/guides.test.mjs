import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");
const pages = JSON.parse(read("lib/guides/pages.json"));
const live = JSON.parse(read("lib/guides/live-dates.json"));
test("guide entries are unique and additive to the live baseline", () => {
  assert.equal(pages.length, 8);
  assert.equal(
    new Set([...Object.keys(live), ...pages.map((p) => p.path)]).size,
    38,
  );
  for (const key of ["title", "description", "h1", "path"])
    assert.equal(new Set(pages.map((p) => p[key])).size, 8);
  for (const p of pages) {
    assert.ok(
      existsSync(new URL("../app" + p.path + "/page.tsx", import.meta.url)),
    );
    assert.ok(read("components/layout/Footer.tsx").includes(p.path));
    assert.match(p.modified, /^\d{4}-\d{2}-\d{2}$/);
  }
});
test("each comparison has dated evidence links and migration checks", () => {
  for (const p of pages.filter((p) => p.path.startsWith("/alternatives/"))) {
    assert.ok(p.checks.length >= 3);
    assert.ok(p.sources.length >= 2);
    assert.equal(p.sources.length % 2, 0);
    for (let i = 1; i < p.sources.length; i += 2)
      assert.equal(new URL(p.sources[i]).protocol, "https:");
  }
});
