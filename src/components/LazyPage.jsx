import { useState } from "react";

import { lazyPages, pageLoader } from "../pages/index.js";

export default function LazyPage({ path }) {
  const [Page] = useState(() => pageLoader.ready(path) ?? lazyPages[path]);
  return <Page />;
}
