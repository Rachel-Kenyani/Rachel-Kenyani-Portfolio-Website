import assert from "node:assert/strict";
import { test } from "node:test";

import { deskResearch, numeracyGap } from "./arithmetickResearch.js";

test("every research finding answers a question and links to its source", () => {
  for (const { question, finding, source } of deskResearch.items) {
    assert.ok(question.endsWith("?"), question);
    assert.ok(finding, question);
    assert.ok(source.label, question);
    assert.equal(new URL(source.href).protocol, "https:", question);
  }
});

test("each numeracy bar is as long as the share it states", () => {
  for (const { label, value, percent } of numeracyGap.bars) {
    const [part, whole] = value.split(" in ").map(Number);
    assert.equal(percent, Math.round((part / whole) * 100), label);
  }
  assert.equal(new URL(numeracyGap.source.href).protocol, "https:");
});
