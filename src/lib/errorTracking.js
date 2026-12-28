import { cleanReport, createReporter } from "./errorReport.js";

const dsn = import.meta.env.VITE_SENTRY_DSN;

async function loadSentry() {
  const Sentry = await import("./sentry.js");
  return Sentry.start(dsn, cleanReport);
}

const report = createReporter(loadSentry);

export async function reportError(error) {
  return dsn ? report(error) : null;
}

export function initErrorTracking() {
  if (!dsn) return;
  window.addEventListener("error", (event) => {
    if (event.error) reportError(event.error);
  });
  window.addEventListener("unhandledrejection", (event) => {
    if (event.reason instanceof Error) reportError(event.reason);
  });
}
