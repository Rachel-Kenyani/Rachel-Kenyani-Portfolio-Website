import { MotionConfig } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import App from "./App.jsx";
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
