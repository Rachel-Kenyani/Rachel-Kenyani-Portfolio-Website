import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";

import { routes } from "../../pages/index.js";
import { PROJECTS } from "./projects.js";

test("every project card opens a real page", () => {
  for (const { href } of PROJECTS) assert.ok(routes.includes(href), href);
});

test("every project card shows the role and tools from its case study", () => {
  for (const { name, facts } of PROJECTS) assert.deepEqual(facts.map(([label]) => label), ["Role", "Built with"], name);
});

test("every project screen exists and is described", () => {
  for (const { src, alt } of PROJECTS.flatMap(({ screens }) => screens)) {
    assert.ok(existsSync(new URL(`../../../public${src}`, import.meta.url)), src);
    assert.ok(alt, src);
  }
});
