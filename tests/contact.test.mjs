import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

function load(file, imports = {}, globals = {}) {
  const exports = {};
  const source = ts.transpileModule(readFileSync(new URL("../" + file, import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { exports, require: id => { if (!(id in imports)) throw new Error("Unexpected import: " + id); return imports[id]; }, URL, URLSearchParams, Uint8Array, TextDecoder, AbortSignal, console: { error() {} }, ...globals }, { filename: file });
  return exports;
}
const contact = load("lib/contact.ts");
const valid = { name: "Alex Smith", email: "alex@example.com", company: "Example Services Ltd", message: "We need to connect site jobs and invoicing.", industry: "HVAC & electrical", users: "5" };
function route({ env = { RESEND_API_KEY: "test-key", CONTACT_EMAIL: "inbox@example.com" }, fetch = async () => new Response("{}", { status: 200 }) } = {}) {
  return load("app/api/contact/route.ts", { "next/server": { NextResponse: { json: (body, init) => Response.json(body, init) } }, "@/lib/contact": contact, "@/lib/site": { site: { url: "https://ovelah.com" } } }, { process: { env }, fetch }).POST;
}
function request(body, headers = {}) {
  return new Request("https://ovelah.com/api/contact", { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
}
test("required fields are trimmed and optional fields are empty", () => {
  const result = contact.validateContact({ ...valid, name: "  Alex Smith  " });
  assert.equal(result.data.name, "Alex Smith"); assert.equal(result.data.utm_source, "");
});
test("invalid JSON shapes and field types are rejected", () => {
  for (const input of [null, [], "text", 7, {}, { ...valid, email: "invalid" }, { ...valid, message: 7 }, { ...valid, users: "1.2" }, { ...valid, users: "0" }, { ...valid, users: "100001" }, { ...valid, name: "Alex\nBcc: other" }, { ...valid, message: "a".repeat(3001) }]) assert.ok(contact.validateContact(input).error);
});
test("malformed JSON, null and missing fields return 400", async () => {
  const post = route();
  for (const body of [null, {}, []]) assert.equal((await post(request(body))).status, 400);
  assert.equal((await post(new Request("https://ovelah.com/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{" }))).status, 400);
});
test("unsupported content type and cross-origin browser requests are rejected", async () => {
  const post = route();
  assert.equal((await post(request(valid, { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await post(request(valid, { Origin: "https://other.example" }))).status, 403);
});
test("oversized content is rejected with and without a content-length header", async () => {
  const post = route();
  assert.equal((await post(request(valid, { "Content-Length": "20000" }))).status, 413);
  assert.equal((await post(request({ ...valid, message: "x".repeat(17000) }))).status, 413);
});
test("honeypot returns a benign result without sending email", async () => {
  const post = route({ fetch: async () => { throw new Error("Must not send"); } });
  assert.equal((await post(request({ ...valid, website: "spam.example" }))).status, 200);
});
test("missing configuration produces a useful service-unavailable response", async () => {
  assert.equal((await route({ env: {} })(request(valid))).status, 503);
});
test("valid enquiries send plain-text mail with reply-to and campaign context", async () => {
  let sent;
  const post = route({ fetch: async (url, options) => { assert.equal(url, "https://api.resend.com/emails"); sent = JSON.parse(options.body); return new Response("{}", { status: 200 }); } });
  const response = await post(request({ ...valid, utm_source: "outreach", utm_campaign: "uk-hvac" }, { Origin: "https://ovelah.com" }));
  assert.equal(response.status, 200); assert.equal(sent.reply_to, valid.email); assert.equal(sent.to, "inbox@example.com"); assert.match(sent.text, /uk-hvac/); assert.match(sent.text, /not consent to marketing/); assert.equal(sent.html, undefined);
});
test("provider failures do not expose provider responses", async () => {
  for (const fetch of [async () => new Response("sensitive provider detail", { status: 429 }), async () => { throw new Error("private detail"); }]) {
    const response = await route({ fetch })(request(valid));
    assert.equal(response.status, 502); assert.doesNotMatch(await response.text(), /private detail|sensitive provider detail/);
  }
});
test("all workflow states render, including repeated selection", () => {
  const jsx = { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) };
  for (let active = 0; active < 5; active++) {
    const component = load("components/home/WorkflowStepper.tsx", { "react": { useState: () => [active, () => {}], useRef: () => ({ current: [] }) }, "react/jsx-runtime": jsx, "@/components/ui/Marketing": { ProductScreenshot() {} } });
    assert.doesNotThrow(() => component.default());
  }
});
test("structured data escapes HTML delimiters", () => {
  const component = load("components/ui/StructuredData.tsx", { "react/jsx-runtime": { jsx: (type, props) => ({ type, props }) } });
  const result = component.default({ data: { text: "</script><script>alert(1)</script>" } });
  assert.ok(!result.props.dangerouslySetInnerHTML.__html.includes("<"));
  assert.equal(JSON.parse(result.props.dangerouslySetInnerHTML.__html).text, "</script><script>alert(1)</script>");
});


test("campaign links preserve attribution without changing external links or destination values", () => {
  const { campaignHref } = load("lib/campaign.ts");
  assert.equal(campaignHref("/contact?interest=pricing#form", "?utm_source=outreach&utm_campaign=uk-hvac"), "/contact?interest=pricing&utm_source=outreach&utm_campaign=uk-hvac#form");
  assert.equal(campaignHref("/contact?utm_source=website", "?utm_source=outreach"), "/contact?utm_source=website");
  for (const href of ["https://external.example", "//external.example", "#workflow", "mailto:contact@ovelah.com"]) assert.equal(campaignHref(href, "?utm_source=outreach"), href);
  assert.equal(campaignHref("/contact", "?email=private@example.com"), "/contact");
  assert.equal(new URL(campaignHref("/contact", "?utm_source=" + "a".repeat(200)), "https://ovelah.com").searchParams.get("utm_source").length, 120);
});

test("GBP and navigation characters retain UTF-8 encoding", () => {
  const site = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8");
  const hero = readFileSync(new URL("../components/home/HeroWorkflowVisual.tsx", import.meta.url), "utf8");
  assert.ok(site.includes("\u00a349"));
  assert.ok(hero.includes("\u00a31,240.00"));
  assert.ok(!hero.includes(" ? "));
});
