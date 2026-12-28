import { Link } from "react-router-dom";

import { analyticsAvailable } from "../lib/analytics.js";
import { setConsent, useConsent } from "../lib/consent.js";

export default function ConsentPrompt() {
  const consent = useConsent();
  if (!analyticsAvailable || consent) {
    return null;
  }
  return (
    <section className="consent" aria-label="Analytics cookies">
      <p>
        Can I use Google Analytics cookies to see which pages people visit? The site works the same either way.{" "}
        <Link to="/privacy">How I handle your data</Link>
      </p>
      <div className="consent__actions">
        <button type="button" className="btn btn--soft" onClick={() => setConsent("refused")}>
          Don't allow
        </button>
        <button type="button" className="btn btn--primary" onClick={() => setConsent("allowed")}>
          Allow
        </button>
      </div>
    </section>
  );
}

export function AnalyticsChoice() {
  const allowed = useConsent() === "allowed";
  if (!analyticsAvailable) {
    return null;
  }
  return (
    <div className="policy__choice">
      <p role="status" className={`policy__status${allowed ? " policy__status--on" : ""}`}>
        Google Analytics is {allowed ? "on" : "off"} in this browser.
      </p>
      <button type="button" className="btn" onClick={() => setConsent(allowed ? "refused" : "allowed")}>
        {allowed ? "Turn off" : "Allow"}
        <span className="visually-hidden"> Google Analytics</span>
      </button>
    </div>
  );
}
