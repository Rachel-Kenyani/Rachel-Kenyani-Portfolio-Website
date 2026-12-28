import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { privacy } from "./privacy.js";

const text = privacy.sections.flatMap(({ paragraphs }) => paragraphs).join(" ");
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

const SERVICES_BY_HOST = {
  "www.googletagmanager.com": "Google Analytics",
  "*.googletagmanager.com": "Google Analytics",
  "*.google-analytics.com": "Google Analytics",
  "*.analytics.google.com": "Google Analytics",
  "challenges.cloudflare.com": "Cloudflare Turnstile",
  "o4512559658762240.ingest.de.sentry.io": "Sentry",
  "fonts.googleapis.com": null,
  "fonts.gstatic.com": null,
};

test("every outside host the site may contact is covered by the policy", () => {
  const hosts = new Set([...read("../../vercel.json").matchAll(/https:\/\/([*\w.-]+)/g)].map(([, host]) => host));
  assert.ok(hosts.size > 0);
  for (const host of hosts) {
    assert.ok(host in SERVICES_BY_HOST, `${host} is new: add it to the privacy policy`);
    if (SERVICES_BY_HOST[host]) {
      assert.ok(text.includes(SERVICES_BY_HOST[host]));
    }
  }
});

test("the services that handle messages and hosting are named", () => {
  for (const service of ["Resend", "Gmail", "Vercel", "Sentry"]) {
    assert.ok(text.includes(service));
  }
});

test("the approximate location in error reports is disclosed", () => {
  const { paragraphs } = privacy.sections.find(({ title }) => title === "When something breaks");
  assert.match(paragraphs.join(" "), /approximate location \(city and country\)/);
});

test("every detail the contact form asks for is named", () => {
  const fields = [...read("../components/ContactModal.jsx").matchAll(/name="(\w+)"/g)].map(([, name]) => name).filter((name) => name !== "website");
  assert.equal(fields.length, 5);
  for (const field of fields) {
    assert.match(text, new RegExp(field, "i"));
  }
});

test("the short version matches what the full policy says", () => {
  assert.equal(privacy.glance.length, 3);
  assert.match(text, /don't sell your data or use it for advertising/);
  assert.match(text, /Until you choose Allow, Google Analytics doesn't load/);
  assert.match(text, /I'll delete yours if you ask/);
});

test("every icon the policy uses exists", () => {
  const icons = read("../components/CaseIcons.jsx");
  for (const { icon } of [...privacy.glance, ...privacy.sections]) {
    assert.match(icons, new RegExp(`^  ${icon}: "`, "m"));
  }
});

test("no detail is left as a placeholder", () => {
  assert.doesNotMatch(text, /\[/);
});

test("the search description fits in a result", () => {
  assert.ok(privacy.description.length >= 120 && privacy.description.length <= 160);
});
