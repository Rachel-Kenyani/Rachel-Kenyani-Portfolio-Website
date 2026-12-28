import { MotionConfig } from "framer-motion";
import { Suspense, useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import BackToTop from "./components/BackToTop.jsx";
import ConsentPrompt from "./components/ConsentPrompt.jsx";
import ContactModal from "./components/ContactModal.jsx";
import CvModal from "./components/CvModal.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import LazyPage from "./components/LazyPage.jsx";
import { useMotionPaused } from "./lib/motion.js";
import { internalPath } from "./lib/pageLoader.js";
import { pageLoader, routes } from "./pages/index.js";

/**
 * Every route change lands at the top of the new page, instantly (no smooth scroll from the
 * old position). Links with a hash, like /#work, are left for the page to scroll to itself.
 */
function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function usePreloadOnIntent() {
  useEffect(() => {
    const preload = (event) => {
      const path = internalPath(event.target, window.location.origin);
      if (path && path !== window.location.pathname) {
        pageLoader.preload(path);
      }
    };
    const events = ["pointerover", "touchstart", "focusin"];
    events.forEach((name) => document.addEventListener(name, preload, { passive: true }));
    return () => events.forEach((name) => document.removeEventListener(name, preload));
  }, []);
}

function Pages() {
  const { pathname } = useLocation();
  return (
    <Suspense fallback={null}>
      <ErrorBoundary key={pathname}>
        <Routes>
          {routes.map((path) => (
            <Route key={path} path={path} element={<LazyPage key={path} path={path} />} />
          ))}
          <Route path="/cv" element={<Navigate to="/" replace />} />
        </Routes>
      </ErrorBoundary>
    </Suspense>
  );
}

/** Framer animations follow the system setting, or stop entirely once the visitor pauses motion. */
export default function Root() {
  const paused = useMotionPaused();
  usePreloadOnIntent();
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <ConsentPrompt />
        <Pages />
        <CvModal />
        <ContactModal />
        <BackToTop />
      </BrowserRouter>
    </MotionConfig>
  );
}
