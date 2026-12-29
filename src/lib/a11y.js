import { useSyncExternalStore } from "react";

/** Visitor display preferences, saved between visits and applied as data attributes on <html>. */
export const A11Y_OPTIONS = {
  theme: ["system", "light", "dark"],
  text: ["default", "large", "larger"],
  contrast: ["default", "high"],
  font: ["default", "readable"],
  links: ["default", "underline"],
  cursor: ["custom", "native"],
};

const KEY = "a11y";
const listeners = new Set();
let snapshot = null;

const deviceDarkMode = () => window.matchMedia("(prefers-color-scheme: dark)");

const applyScheme = () => {
  const root = document.documentElement;
  const { theme } = root.dataset;
  if (theme === "dark" || (!theme && deviceDarkMode().matches)) {
    root.dataset.scheme = "dark";
  } else {
    delete root.dataset.scheme;
  }
};

const notify = () => {
  snapshot = null;
  listeners.forEach((listener) => listener());
};

const read = () => {
  const root = document.documentElement;
  return Object.fromEntries(Object.entries(A11Y_OPTIONS).map(([name, values]) => [name, root.dataset[name] ?? values[0]]));
};

const apply = (settings) => {
  const root = document.documentElement;
  for (const [name, values] of Object.entries(A11Y_OPTIONS)) {
    const value = settings[name];
    if (!value || value === values[0] || !values.includes(value)) {
      delete root.dataset[name];
    } else {
      root.dataset[name] = value;
    }
  }
  applyScheme();
};

/** Applies saved preferences before first paint. */
export function restoreA11ySettings() {
  try {
    apply(JSON.parse(localStorage.getItem(KEY) ?? "{}"));
  } catch {
    // Blocked or broken storage: keep the defaults.
    apply({});
  }
  deviceDarkMode().addEventListener("change", () => {
    applyScheme();
    notify();
  });
}

export function setA11ySetting(name, value) {
  const next = { ...read(), [name]: value };
  apply(next);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // The choice still holds for this visit.
  }
  notify();
}

export function resetA11ySettings() {
  apply({});
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing saved to remove.
  }
  notify();
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function getA11ySettings() {
  snapshot ??= { ...read(), scheme: document.documentElement.dataset.scheme ?? "light" };
  return snapshot;
}

const serverSnapshot = {
  ...Object.fromEntries(Object.entries(A11Y_OPTIONS).map(([name, values]) => [name, values[0]])),
  scheme: "light",
};

export function useA11ySettings() {
  return useSyncExternalStore(subscribe, getA11ySettings, () => serverSnapshot);
}
