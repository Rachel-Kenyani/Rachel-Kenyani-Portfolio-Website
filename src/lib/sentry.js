import {
  captureException,
  dedupeIntegration,
  eventFiltersIntegration,
  httpContextIntegration,
  init,
  linkedErrorsIntegration,
} from "@sentry/browser";

export function start(dsn, beforeSend) {
  init({
    dsn,
    beforeSend,
    defaultIntegrations: false,
    integrations: [eventFiltersIntegration(), linkedErrorsIntegration(), dedupeIntegration(), httpContextIntegration()],
    dataCollection: { userInfo: false },
  });
  return { captureException };
}
