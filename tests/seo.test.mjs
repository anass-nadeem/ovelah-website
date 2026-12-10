import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const exports = {};
const source = ts.transpileModule(readFileSync(new URL("../lib/seo.ts", import.meta.url), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
vm.runInNewContext(source, { exports, URL, require: () => ({ site: { name: "Ovelah", url: "https://ovelah.com" } }) });
const { constructMetadata } = exports;
const page = { title: "Job Management Software | Ovelah", description: "Connect service jobs, quotations and invoices.", url: "https://ovelah.com/platform" };

test("website metadata keeps canonical and social descriptions consistent", () => {
  const metadata = constructMetadata(page);
  assert.equal(metadata.alternates.canonical, page.url);
  assert.equal(metadata.openGraph.url, page.url);
  assert.equal(metadata.openGraph.type, "website");
  assert.equal(metadata.openGraph.locale, "en_GB");
  assert.equal(metadata.twitter.description, metadata.description);
  assert.equal(metadata.openGraph.description, metadata.description);
  assert.equal(metadata.twitter.card, "summary_large_image");
});

test("blog sharing identifies an article and its original publication date", () => {
  const metadata = constructMetadata({ ...page, article: { publishedTime: "2026-12-07", modifiedTime: "2026-12-10" } });
  assert.equal(metadata.openGraph.type, "article");
  assert.equal(metadata.openGraph.publishedTime, "2026-12-07");
  assert.equal(metadata.openGraph.modifiedTime, "2026-12-10");
  assert.equal(metadata.openGraph.authors[0], "https://ovelah.com");
});
