import { useEffect, useRef, useState } from "react";

import { EMAIL } from "./soft.jsx";
import { trackEvent } from "../lib/analytics.js";
import { CONTACT_OPEN_EVENT } from "../lib/contact.js";

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileLoading = null;

/** Loads Cloudflare's Turnstile script once, the first time the form opens. */
function loadTurnstile() {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }
  turnstileLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT;
    script.async = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      turnstileLoading = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(script);
  });
  return turnstileLoading;
}

/** The contact form in a pop-up. Messages go to /api/contact, which emails them to Rachel. Mounted once in Root. */
export default function ContactModal() {
  const dialogRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const startedAtRef = useRef(0);
  const turnstileRef = useRef(null);
  const widgetIdRef = useRef(null);
  const tokenRef = useRef("");

  useEffect(() => {
    const open = () => {
      setStatus((current) => (current === "sent" ? "idle" : current));
      setError("");
      startedAtRef.current = Date.now();
      setIsOpen(true);
      dialogRef.current?.showModal();
    };
    window.addEventListener(CONTACT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONTACT_OPEN_EVENT, open);
  }, []);

  // Show the bot check while the form is on screen; it stays invisible for most visitors.
  const formShown = isOpen && status !== "sent";
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !formShown) {
      return undefined;
    }
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !turnstileRef.current) {
          return;
        }
        widgetIdRef.current = turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          appearance: "interaction-only",
          callback: (token) => {
            tokenRef.current = token;
          },
          "expired-callback": () => {
            tokenRef.current = "";
          },
        });
      })
      .catch(() => {
        // The server rejects the message without a token and the error shows the email address instead.
      });
    return () => {
      cancelled = true;
      tokenRef.current = "";
      if (widgetIdRef.current !== null) {
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [formShown]);

  const close = () => dialogRef.current?.close();

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          startedAt: startedAtRef.current,
          turnstile: tokenRef.current,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 429) {
        throw new Error("You've sent a few messages in a short time. Please wait about 10 minutes and try again.");
      }
      if (!response.ok) {
        // Vercel's own errors (firewall, timeouts) send an object here, not our message text.
        throw new Error(typeof result.error === "string" ? result.error : "Your message didn't send.");
      }
      form.reset();
      setStatus("sent");
      trackEvent("contact_form_submit", { link_location: "contact_modal" });
    } catch (caught) {
      setStatus("error");
      setError(caught.message || "Your message didn't send.");
      // Each token works once, so get a fresh one for the next try.
      tokenRef.current = "";
      if (widgetIdRef.current !== null) {
        window.turnstile?.reset(widgetIdRef.current);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="cv-modal contact-modal"
      aria-labelledby="contact-modal-title"
      onClose={() => setIsOpen(false)}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="cv-modal__inner">
        <button type="button" className="cv-modal__close contact__close" onClick={close} aria-label="Close contact form">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div className="contact__body">
          <h2 id="contact-modal-title">
            Let's start a <span className="resume__accent">conversation!</span>
          </h2>
          <p className="contact__lede">Have a role, a project or a question? Send it here and it lands straight in my inbox.</p>

          {status === "sent" ? (
            <div className="contact__card contact__done" role="status">
              <h3>Asante! Message received.</h3>
              <p>I'll reply within a couple of working days.</p>
              <button type="button" className="btn btn--primary" onClick={close}>
                Close
              </button>
            </div>
          ) : (
            <form className="contact__card" onSubmit={onSubmit} >
              <p className="contact__note">All fields are required except phone number.</p>
              <div className="contact__grid">
                <label>
                  Name
                  <input name="name" required maxLength={100} autoComplete="name" placeholder="Your full name" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
                </label>
                <label>
                  Phone number (optional)
                  <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Include country code" />
                </label>
                <label>
                  Subject
                  <input name="subject" required maxLength={150} placeholder="What's on your mind?" />
                </label>
                <label className="contact__wide">
                  Your message
                  <textarea name="message" required maxLength={5000} rows={6} placeholder="Tell me about the role, the project or the idea..." />
                </label>
                <label className="contact__trap" aria-hidden="true">
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="contact__turnstile" />}
              {status === "error" && (
                <p className="contact__error" role="alert">
                  {error} You can also email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
              <button type="submit" className="btn btn--primary contact__send" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
