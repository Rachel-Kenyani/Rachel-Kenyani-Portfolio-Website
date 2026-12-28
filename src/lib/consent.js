import { useSyncExternalStore } from "react";

const KEY = "analytics";
const CHOICES = ["allowed", "refused"];
const listeners = new Set();
let current;

export function readConsent(storage) {
  try {
    const saved = storage().getItem(KEY);
    return CHOICES.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function getConsent() {
  if (current === undefined) {
    current = readConsent(() => localStorage);
  }
  return current;
}

export function setConsent(choice) {
  current = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    current = choice;
  }
  listeners.forEach((listener) => listener());
}

export function onConsentChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useConsent() {
  return useSyncExternalStore(onConsentChange, getConsent, () => null);
}

export function expiredAnalyticsCookies(cookieHeader, hostname) {
  const names = cookieHeader
    .split(";")
    .map((pair) => pair.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const labels = hostname.split(".");
  const domains = labels.slice(0, -1).map((_, index) => `; domain=.${labels.slice(index).join(".")}`);
  return names.flatMap((name) => ["", ...domains].map((domain) => `${name}=; max-age=0; path=/${domain}`));
}
