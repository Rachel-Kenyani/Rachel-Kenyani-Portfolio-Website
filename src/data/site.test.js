import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { routes } from "../pages/index.js";
import { caseStudies } from "./caseStudies.js";
import { HOME_TITLE, SITE } from "./site.js";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const home = read("../../index.html");
const paths = routes.filter((path) => path !== "*");
const { redirects, rewrites } = JSON.parse(read("../../vercel.json"));

test("the home page title is the same before and after the site loads", () => {
  assert.ok(home.includes(`<title>${HOME_TITLE.replace("&", "&amp;")}</title>`));
  assert.ok(HOME_TITLE.length <= 60);
});

test("search descriptions fit in a result", () => {
  const [, homeDescription] = home.match(/name="description"\s+content="([^"]*)"/);
  for (const description of [homeDescription, ...caseStudies.map((study) => study.description)]) {
    assert.ok(description.length >= 120 && description.length <= 160, `${description.length}: ${description}`);
  }
});

test("every page is in the sitemap, and every redirect is not", () => {
  const listed = [...read("../../public/sitemap.xml").matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) => url.replace(SITE, ""));
  const redirected = redirects.map(({ source }) => source);
  assert.deepEqual(listed.sort(), paths.filter((path) => !redirected.includes(path)).sort());
});

test("unknown addresses are not rewritten to a working page", () => {
  assert.equal(rewrites, undefined);
});
