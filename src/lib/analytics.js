import { expiredAnalyticsCookies, getConsent, onConsentChange } from "./consent.js";

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

export const analyticsAvailable = Boolean(measurementId);

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };
}

function loadAnalytics() {
  if (window.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  ensureDataLayer();
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

function applyConsent() {
  const allowed = getConsent() === "allowed";
  window[`ga-disable-${measurementId}`] = !allowed;
  if (allowed) {
    loadAnalytics();
    return;
  }
  expiredAnalyticsCookies(document.cookie, window.location.hostname).forEach((cookie) => {
    document.cookie = cookie;
  });
}

export function initAnalytics() {
  if (!analyticsAvailable || typeof window === "undefined") return;
  applyConsent();
  onConsentChange(applyConsent);
}

export function trackEvent(eventName, params = {}) {
  if (!analyticsAvailable || typeof window === "undefined" || getConsent() !== "allowed") return;

  ensureDataLayer();
  window.gtag("event", eventName, params);
}
