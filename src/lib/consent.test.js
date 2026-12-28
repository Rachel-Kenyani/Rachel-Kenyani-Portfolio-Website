import assert from "node:assert/strict";
import { test } from "node:test";

import { expiredAnalyticsCookies, readConsent } from "./consent.js";

const storageWith = (value) => () => ({ getItem: () => value });

test("a saved choice is remembered", () => {
  assert.equal(readConsent(storageWith("allowed")), "allowed");
  assert.equal(readConsent(storageWith("refused")), "refused");
});

test("anything else counts as not asked yet", () => {
  assert.equal(readConsent(storageWith(null)), null);
  assert.equal(readConsent(storageWith("yes")), null);
  assert.equal(
    readConsent(() => {
      throw new Error("storage is blocked");
    }),
    null,
  );
});

test("only Google Analytics cookies are removed, on the site and its parent domains", () => {
  assert.deepEqual(expiredAnalyticsCookies("_ga=1; theme=dark; _ga_ABC=2; _gallery=3", "www.example.com"), [
    "_ga=; max-age=0; path=/",
    "_ga=; max-age=0; path=/; domain=.www.example.com",
    "_ga=; max-age=0; path=/; domain=.example.com",
    "_ga_ABC=; max-age=0; path=/",
    "_ga_ABC=; max-age=0; path=/; domain=.www.example.com",
    "_ga_ABC=; max-age=0; path=/; domain=.example.com",
  ]);
});

test("nothing is removed when there are no Analytics cookies", () => {
  assert.deepEqual(expiredAnalyticsCookies("", "example.com"), []);
});
