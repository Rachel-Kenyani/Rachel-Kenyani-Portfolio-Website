import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import { getA11ySettings, resetA11ySettings, restoreA11ySettings, setA11ySetting } from "./a11y.js";

let device;
let saved;
let root;

beforeEach(() => {
  saved = {};
  root = { dataset: {} };
  device = { matches: false, addEventListener: (_, listener) => (device.change = listener) };
  globalThis.window = { matchMedia: () => device };
  globalThis.document = { documentElement: root };
  globalThis.localStorage = {
    getItem: (key) => saved[key] ?? null,
    setItem: (key, value) => (saved[key] = value),
    removeItem: (key) => delete saved[key],
  };
});

test("follows the device until the visitor picks a theme", () => {
  device.matches = true;
  restoreA11ySettings();
  assert.equal(root.dataset.scheme, "dark");

  device.matches = false;
  device.change();
  assert.equal(root.dataset.scheme, undefined);
});

test("a chosen theme wins over the device, and is still there on the next visit", () => {
  device.matches = true;
  restoreA11ySettings();
  setA11ySetting("theme", "light");
  assert.equal(root.dataset.scheme, undefined);

  root.dataset = {};
  restoreA11ySettings();
  assert.equal(root.dataset.scheme, undefined);

  setA11ySetting("theme", "dark");
  device.matches = false;
  device.change();
  assert.equal(root.dataset.scheme, "dark");
});

test("the panel shows the theme in use, including when the device changes", () => {
  device.matches = true;
  restoreA11ySettings();
  resetA11ySettings();
  assert.equal(getA11ySettings().scheme, "dark");

  device.matches = false;
  device.change();
  assert.equal(getA11ySettings().scheme, "light");

  setA11ySetting("theme", "dark");
  assert.equal(getA11ySettings().scheme, "dark");
});

test("changing another setting does not lock in the device's theme", () => {
  device.matches = true;
  restoreA11ySettings();
  setA11ySetting("text", "large");
  device.matches = false;
  device.change();
  assert.equal(root.dataset.scheme, undefined);
});

test("resetting goes back to following the device", () => {
  restoreA11ySettings();
  setA11ySetting("theme", "light");
  device.matches = true;
  resetA11ySettings();
  assert.equal(root.dataset.scheme, "dark");
  assert.equal(saved.a11y, undefined);
});

test("changing the theme keeps the other settings", () => {
  restoreA11ySettings();
  setA11ySetting("text", "large");
  setA11ySetting("theme", "dark");
  assert.deepEqual({ text: root.dataset.text, theme: root.dataset.theme }, { text: "large", theme: "dark" });
});

test("blocked storage still follows the device", () => {
  device.matches = true;
  globalThis.localStorage.getItem = () => {
    throw new Error("blocked");
  };
  restoreA11ySettings();
  assert.equal(root.dataset.scheme, "dark");
});
