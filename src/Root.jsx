import { MotionConfig } from "framer-motion";
import { useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import App from "./App.jsx";
import BackToTop from "./components/BackToTop.jsx";
import ConsentPrompt from "./components/ConsentPrompt.jsx";
import ContactModal from "./components/ContactModal.jsx";
import CvModal from "./components/CvModal.jsx";
import { useMotionPaused } from "./lib/motion.js";
import ArithmeTickCaseStudy from "./pages/ArithmeTickCaseStudy.jsx";
import NotFound from "./pages/NotFound.jsx";
import Privacy from "./pages/Privacy.jsx";
import QuizNightDramaCaseStudy from "./pages/QuizNightDramaCaseStudy.jsx";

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

/** Framer animations follow the system setting, or stop entirely once the visitor pauses motion. */
export default function Root() {
  const paused = useMotionPaused();
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <ConsentPrompt />
        <Routes>
          <Route path="/" element={<App />} />
          <Route
            path="/projects/arithmetick"
            element={<ArithmeTickCaseStudy />}
          />
          <Route
            path="/projects/quiz-night-drama"
            element={<QuizNightDramaCaseStudy />}
          />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cv" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CvModal />
        <ContactModal />
        <BackToTop />
      </BrowserRouter>
    </MotionConfig>
  );
}
