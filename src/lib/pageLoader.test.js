import assert from "node:assert/strict";
import { test } from "node:test";

import { createPageLoader, internalPath } from "./pageLoader.js";

const page = (name) => async () => ({ default: name });
const loader = () => createPageLoader({ "/": page("home"), "/privacy": page("privacy"), "*": page("missing") });

test("a page is ready only once it has loaded", async () => {
  const pages = loader();
  assert.equal(pages.ready("/privacy"), undefined);
  await pages.load("/privacy/");
  assert.equal(pages.ready("/privacy"), "privacy");
  assert.equal(pages.ready("/"), undefined);
});

test("an unknown address loads the not found page, but is never preloaded", async () => {
  const pages = loader();
  await pages.preload("/Rachel Kenyani CV.pdf");
  assert.equal(pages.ready("/nope"), undefined);
  await pages.load("/nope");
  assert.equal(pages.ready("/nope"), "missing");
});

test("a failed preload stays quiet, and a failed load is passed on", async () => {
  const pages = createPageLoader({ "/privacy": async () => Promise.reject(new Error("offline")), "*": page("missing") });
  await pages.preload("/privacy");
  await assert.rejects(pages.load("/privacy"), /offline/);
});

test("only links within the site count as pages to preload", () => {
  const origin = "https://rachelkenyani.com";
  const link = (href, target = "") => ({ closest: () => ({ href, target }) });
  assert.equal(internalPath(link(`${origin}/privacy#x`), origin), "/privacy");
  assert.equal(internalPath(link("https://github.com/Rachel-Kenyani"), origin), null);
  assert.equal(internalPath(link("mailto:a@b.c"), origin), null);
  assert.equal(internalPath(link(`${origin}/privacy`, "_blank"), origin), null);
  assert.equal(internalPath({ closest: () => null }, origin), null);
  assert.equal(internalPath(null, origin), null);
});
