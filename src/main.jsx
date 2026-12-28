import { restoreA11ySettings } from "./lib/a11y.js";
import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { initAnalytics } from "./lib/analytics.js";
import { initErrorTracking } from "./lib/errorTracking.js";
import { restoreMotionChoice } from "./lib/motion.js";
import Root from "./Root.jsx";

initErrorTracking();
initAnalytics();
restoreMotionChoice();
restoreA11ySettings();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Root />
    </ErrorBoundary>
  </React.StrictMode>,
);
