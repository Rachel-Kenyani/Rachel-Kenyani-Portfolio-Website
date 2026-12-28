const MAX_REPORTS_PER_VISIT = 5;

const withoutQuery = (url) => url.split(/[?#]/)[0];

export function cleanReport(event) {
  const rest = { ...event };
  delete rest.user;
  delete rest.breadcrumbs;
  if (!rest.request) {
    return rest;
  }
  const headers = rest.request.headers?.["User-Agent"] ? { "User-Agent": rest.request.headers["User-Agent"] } : {};
  return { ...rest, request: { url: withoutQuery(rest.request.url ?? ""), headers } };
}

export function createReporter(loadClient, limit = MAX_REPORTS_PER_VISIT) {
  let sent = 0;
  let client;
  return async (error) => {
    if (sent >= limit) {
      return null;
    }
    sent += 1;
    try {
      client ??= loadClient();
      return (await client).captureException(error);
    } catch {
      client = undefined;
      return null;
    }
  };
}
