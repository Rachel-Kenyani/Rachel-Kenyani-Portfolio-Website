import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";

import { caseStudies } from "../src/data/caseStudies.js";
import { pageAssets } from "./pageAssets.mjs";

const manifest = {
  "index.html": { file: "assets/index.js", isEntry: true, css: ["assets/index.css"] },
  "_shared.js": { file: "assets/shared.js", imports: ["index.html"], css: ["assets/shared.css"] },
  "src/pages/Study.jsx": { file: "assets/study.js", imports: ["index.html", "_shared.js"], css: ["assets/study.css"] },
};

test("a page links its own files and shared ones, not the main bundle", () => {
  const html = pageAssets(manifest, "src/pages/Study.jsx");
  const files = [...html.matchAll(/href="([^"]+)"/g)].map(([, file]) => file);
  assert.deepEqual(files, ["/assets/shared.css", "/assets/study.css", "/assets/shared.js", "/assets/study.js"]);
});

test("a page missing from the build stops the build", () => {
  assert.throws(() => pageAssets(manifest, "src/pages/Gone.jsx"), /not in the build/);
});

test("every case study points at a real page", () => {
  for (const { module } of caseStudies) {
    assert.ok(existsSync(new URL(`../${module}`, import.meta.url)), module);
  }
});
