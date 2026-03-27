const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };
}

export function initAnalytics() {
  if (!measurementId || typeof window === "undefined") return;
  if (window.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  ensureDataLayer();
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

export function trackEvent(eventName, params = {}) {
  if (!measurementId || typeof window === "undefined") return;

  ensureDataLayer();
  window.gtag("event", eventName, params);
}
