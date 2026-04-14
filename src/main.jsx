import "bootstrap/dist/css/bootstrap.min.css";

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import App from "./App.jsx";
import ArithmeTickCaseStudy from "./pages/ArithmeTickCaseStudy.jsx";
import NafakaAgricCaseStudy from "./pages/NafakaAgricCaseStudy.jsx";
import ExplainableLoanCaseStudy from "./pages/ExplainableLoanCaseStudy.jsx";
import "./index.css";
import { initAnalytics } from "./lib/analytics.js";

initAnalytics();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/projects/nafakaagric"
          element={<NafakaAgricCaseStudy />}
        />
        <Route
          path="/projects/arithmetick"
          element={<ArithmeTickCaseStudy />}
        />
        <Route
          path="/projects/explainable-loan"
          element={<ExplainableLoanCaseStudy />}
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
