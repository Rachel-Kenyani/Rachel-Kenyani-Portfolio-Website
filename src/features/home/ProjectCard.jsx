import { Link } from "react-router-dom";

import { ArrowIcon, Phone } from "../../components/soft.jsx";
import { trackEvent } from "../../lib/analytics.js";

function Screens({ screens }) {
  return screens.map(({ src, alt, wide }) =>
    wide ? (
      <img key={src} className="work-card__screen" src={src} alt={alt} loading="lazy" decoding="async" />
    ) : (
      <Phone key={src} className="work-card__phone" src={src} alt={alt} />
    ),
  );
}

/** A project panel in the product's own colour. The whole panel opens the case study. */
export default function ProjectCard({ project }) {
  return (
    <article className={`work-card work-card--${project.key}`}>
      <div className="work-card__text">
        <p className="work-card__category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="work-card__summary">{project.summary}</p>
        <ul className="work-card__figures">
          {project.figures.map(([figure, label]) => (
            <li key={label}>
              <strong>{figure}</strong> {label}
            </li>
          ))}
        </ul>
        <dl className="work-card__facts">
          {project.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          className="btn work-card__link"
          to={project.href}
          onClick={() => trackEvent("project_open", { project: project.key, link_location: "home_card" })}
        >
          <span>
            View case study<span className="visually-hidden">: {project.name}</span>
          </span>
          <ArrowIcon />
        </Link>
      </div>
      <div className="work-card__stage">
        {project.cover ? <img className="work-card__cover" src={project.cover} alt="" loading="lazy" /> : <Screens screens={project.screens} />}
      </div>
    </article>
  );
}
