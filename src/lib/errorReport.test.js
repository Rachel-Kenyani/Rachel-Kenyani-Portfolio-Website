import assert from "node:assert/strict";
import { test } from "node:test";

import { cleanReport, createReporter } from "./errorReport.js";

test("a report keeps the error, page and browser, and nothing personal", () => {
  const report = cleanReport({
    message: "Broken",
    user: { ip_address: "1.2.3.4" },
    breadcrumbs: [{ message: "clicked" }],
    request: {
      url: "https://rachelkenyani.com/privacy?email=a@b.c#x",
      query_string: "email=a@b.c",
      headers: { "User-Agent": "Browser", Referer: "https://example.com/?q=secret" },
    },
  });
  assert.deepEqual(report, {
    message: "Broken",
    request: { url: "https://rachelkenyani.com/privacy", headers: { "User-Agent": "Browser" } },
  });
});

test("Sentry loads once, on the first error", async () => {
  let loads = 0;
  const seen = [];
  const report = createReporter(async () => {
    loads += 1;
    return { captureException: (error) => seen.push(error.message) && "id" };
  });
  assert.equal(loads, 0);
  assert.equal(await report(new Error("one")), "id");
  await report(new Error("two"));
  assert.equal(loads, 1);
  assert.deepEqual(seen, ["one", "two"]);
});

test("a page that keeps failing stops reporting at the limit", async () => {
  let sent = 0;
  const report = createReporter(async () => ({ captureException: () => (sent += 1) }), 2);
  for (let i = 0; i < 5; i += 1) {
    await report(new Error("again"));
  }
  assert.equal(sent, 2);
});

test("a failed download never throws, and the next error tries again", async () => {
  let tries = 0;
  const report = createReporter(async () => {
    tries += 1;
    if (tries === 1) throw new Error("offline");
    return { captureException: () => "id" };
  });
  assert.equal(await report(new Error("one")), null);
  assert.equal(await report(new Error("two")), "id");
});
