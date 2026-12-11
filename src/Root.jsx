import { MotionConfig } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import App from "./App.jsx";
import BackToTop from "./components/BackToTop.jsx";
import ContactModal from "./components/ContactModal.jsx";
import CvModal from "./components/CvModal.jsx";
import { useMotionPaused } from "./lib/motion.js";
import ArithmeTickCaseStudy from "./pages/ArithmeTickCaseStudy.jsx";
import QuizNightDramaCaseStudy from "./pages/QuizNightDramaCaseStudy.jsx";

/** Framer animations follow the system setting, or stop entirely once the visitor pauses motion. */
export default function Root() {
  const paused = useMotionPaused();
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <BrowserRouter>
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
          <Route path="/cv" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CvModal />
        <ContactModal />
        <BackToTop />
      </BrowserRouter>
    </MotionConfig>
  );
}
