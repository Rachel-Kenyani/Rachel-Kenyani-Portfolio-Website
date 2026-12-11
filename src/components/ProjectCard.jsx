import { Link } from "react-router-dom";

import { Kiondo } from "./soft.jsx";
import { trackEvent } from "../lib/analytics.js";

/** The fanned-out pose for each slot (left, centre, right). */
const POSE = [
  { transform: "translate(-118px, 20px) rotate(-12deg) scale(0.92)" },
  { transform: "translate(0, -12px)" },
  { transform: "translate(118px, 20px) rotate(12deg) scale(0.92)" },
];

/** Laptops are wider, so they fan out less and the side screens sit further back. */
const LAPTOP_POSE = [
  { transform: "translate(-145px, -26px) rotate(-4deg) scale(0.64)" },
  { transform: "translate(0, 24px)" },
  { transform: "translate(145px, -26px) rotate(4deg) scale(0.64)" },
];

/** A project card: three real screens, fanned out and still. The whole card opens the case study. */
export default function ProjectCard({ project }) {
  const pose = project.device === "laptop" ? LAPTOP_POSE : POSE;

  return (
    <article className={`fan card fan--${project.tone}${project.device === "laptop" ? " fan--laptop" : ""}`}>
      {project.cover ? (
        <div className="fan__cover">
          <img src={project.cover} alt="" loading="lazy" />
        </div>
      ) : (
        <div className="fan__stage" aria-hidden="true">
          <Kiondo className="fan__kiondo" tone="white" />
          {project.screens.map((screen, slot) => (
            <div key={screen.src} className="fan__card" style={{ ...pose[slot], zIndex: slot === 1 ? 3 : 1 }}>
              <img src={screen.src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      )}

      <div className="fan__text">
        <p className="fan__category">{project.category}</p>
        <h3>
          <Link
            className="fan__link"
            to={project.href}
            onClick={() => trackEvent("project_open", { project: project.key, link_location: "home_card" })}
          >
            {project.name}
          </Link>
        </h3>
        <p className="fan__summary">{project.summary}</p>
      </div>
    </article>
  );
}
