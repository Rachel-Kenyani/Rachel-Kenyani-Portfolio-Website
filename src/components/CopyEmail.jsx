import { useEffect, useState } from "react";

import { EMAIL, MailIcon } from "./soft.jsx";
import { trackEvent } from "../lib/analytics.js";

/** Copies the email address in one click. Falls back to opening the mail app if the clipboard is blocked. */
export default function CopyEmail({ location }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return undefined;
    }
    const id = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    trackEvent("contact_link_click", { contact_method: "email_copy", link_location: location });
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button type="button" className={`copy-email ${copied ? "is-copied" : ""}`} onClick={copy}>
      <span aria-live="polite">{copied ? "Copied! ✓" : "Add Email"}</span>
      {!copied && <MailIcon />}
      <span className="visually-hidden">{copied ? "" : `Copy ${EMAIL}`}</span>
    </button>
  );
}
