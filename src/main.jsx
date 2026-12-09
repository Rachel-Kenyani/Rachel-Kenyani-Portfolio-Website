import { restoreA11ySettings } from "./lib/a11y.js";
import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import { initAnalytics } from "./lib/analytics.js";
import { restoreMotionChoice } from "./lib/motion.js";
import Root from "./Root.jsx";

initAnalytics();
restoreMotionChoice();
restoreA11ySettings();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
