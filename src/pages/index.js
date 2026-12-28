import { lazy } from "react";

import { createPageLoader } from "../lib/pageLoader.js";

const pages = {
  "/": () => import("../features/home/Home.jsx"),
  "/projects/arithmetick": () => import("./ArithmeTickCaseStudy.jsx"),
  "/projects/quiz-night-drama": () => import("./QuizNightDramaCaseStudy.jsx"),
  "/privacy": () => import("./Privacy.jsx"),
  "*": () => import("./NotFound.jsx"),
};

export const routes = Object.keys(pages);
export const pageLoader = createPageLoader(pages);
export const lazyPages = Object.fromEntries(routes.map((path) => [path, lazy(() => pageLoader.load(path))]));
