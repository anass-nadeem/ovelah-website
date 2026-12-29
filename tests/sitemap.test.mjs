import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import ts from "typescript";
import { discoverPages } from "../lib/sitemap-pages.ts";
import { blogs } from "../lib/data/blogs.ts";
import { site } from "../lib/site.ts";

const source = ts.transpileModule(readFileSync("app/sitemap.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

test("preserve every production URL once and include newly discovered pages", () => {
  const pages = discoverPages("app", site.url);
  const env = {
    SITEMAP_PAGES: JSON.stringify({ ...pages, "/new": "2026-12-12", "/old": null }),
    SITEMAP_REDIRECTS: JSON.stringify(["/old"]),
  };
  const exports = {};
  new Function("exports", "require", "process", source)(exports, () => ({ site, blogs: [...blogs, blogs[0]] }), { env });
  const entries = exports.default();
  const urls = new Set(entries.map(entry => entry.url));
  assert.equal(urls.size, entries.length);
  for (const path of JSON.parse(readFileSync("tests/sitemap-paths.json", "utf8"))) {
    assert.ok(urls.has(site.url + (path === "/" ? "" : path)), path);
  }
  assert.equal(entries.find(item => item.url === site.url + "/new").lastModified, "2026-12-12");
  for (const path of ["/old", "/product", "/clients", "/industries/construction"]) {
    assert.ok(!urls.has(site.url + path));
  }
});

test("discover grouped pages and skip private, API, redirected and noncanonical routes", t => {
  const root = mkdtempSync(join(tmpdir(), "pages-"));
  t.after(() => rmSync(root, { recursive: true }));
  for (const [path, source] of Object.entries({
    "(public)/new": "", "api/status": "", "_private": "", "[slug]": "",
    old: 'redirect("/new")', alias: 'canonical: "/new"', draft: "noIndex: true",
  })) {
    mkdirSync(join(root, path), { recursive: true });
    writeFileSync(join(root, path, "page.tsx"), source);
  }
  assert.deepEqual(discoverPages(root, site.url), { "/new": null });
});
