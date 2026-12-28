const normalise = (path) => path.replace(/\/+$/, "") || "/";

export function createPageLoader(pages) {
  const loaded = new Map();
  const keyFor = (path) => (normalise(path) in pages ? normalise(path) : "*");
  const load = async (path) => {
    const key = keyFor(path);
    const page = await pages[key]();
    loaded.set(key, page.default);
    return page;
  };
  return {
    load,
    ready: (path) => loaded.get(keyFor(path)),
    async preload(path) {
      if (keyFor(path) === "*") return;
      try {
        await load(path);
      } catch {
        loaded.delete(keyFor(path));
      }
    },
  };
}

export function internalPath(target, origin) {
  const link = target?.closest?.("a[href]");
  if (!link || link.target === "_blank") {
    return null;
  }
  const url = new URL(link.href, origin);
  return url.origin === origin ? url.pathname : null;
}
