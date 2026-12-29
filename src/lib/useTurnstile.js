import { useEffect, useRef, useState } from "react";

import { createTokenGate } from "./tokenGate.js";

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const FULL_WIDGET_WIDTH = 300;
const MAX_WAIT_MS = 8000;

let loading = null;

function loadTurnstile() {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

export function useTurnstile(active) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const [gate] = useState(createTokenGate);

  useEffect(() => {
    if (!SITE_KEY || !active) {
      return undefined;
    }
    let cancelled = false;
    gate.reset();
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) {
          return;
        }
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          theme: document.documentElement.dataset.scheme ?? "light",
          size: containerRef.current.clientWidth < FULL_WIDGET_WIDTH ? "compact" : "flexible",
          callback: (token) => gate.settle(token),
          "expired-callback": () => gate.reset(),
          "before-interactive-callback": () => gate.settle(""),
          "timeout-callback": () => gate.settle(""),
          "error-callback": () => gate.settle(""),
        });
      })
      .catch(() => {
        if (!cancelled) {
          gate.settle("");
        }
      });
    return () => {
      cancelled = true;
      gate.cancel();
      if (widgetIdRef.current !== null) {
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [active, gate]);

  const waitForToken = () => (SITE_KEY ? gate.wait(MAX_WAIT_MS) : Promise.resolve(""));

  const renewToken = () => {
    if (widgetIdRef.current !== null) {
      gate.reset();
      window.turnstile?.reset(widgetIdRef.current);
    }
  };

  return { enabled: Boolean(SITE_KEY), containerRef, waitForToken, renewToken };
}
