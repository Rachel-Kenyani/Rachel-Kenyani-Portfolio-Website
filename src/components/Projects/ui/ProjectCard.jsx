import { trackEvent } from "../../../lib/analytics.js";
import { Link } from "react-router-dom";

function ProjectCard({ p }) {
  const behanceLink =
    p.behance || (p.href && p.href.includes("behance.net") ? p.href : "");
  const researchDocLink =
    p.researchDoc ||
    (p.href && p.href.toLowerCase().endsWith(".pdf") ? p.href : "");
  const internalCaseStudyLink =
    p.href && p.href.startsWith("/") && !p.href.toLowerCase().endsWith(".pdf");

  return (
    <article className="project-card">
      <div className="project-media">
        <img src={p.image} alt={p.title} loading="lazy" />
      </div>
      <div className="project-meta">
        <div className="project-topline">
          <span className="project-title">{p.title}</span>
          <span className="project-year text-nowrap">{p.year}</span>
        </div>
        <div className="project-subtitle">{p.subtitle}</div>
        <div className="project-tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="project-actions">
          {internalCaseStudyLink && (
            <Link
              className="project-action-btn"
              to={p.href}
              onClick={() =>
                trackEvent("project_link_click", {
                  project_title: p.title,
                  link_type: "internal_case_study",
                  link_url: p.href,
                })
              }
            >
              View Case Study
            </Link>
          )}
          {researchDocLink && (
            <a
              className="project-action-btn"
              href={researchDocLink}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent("project_link_click", {
                  project_title: p.title,
                  link_type: "research_doc",
                  link_url: researchDocLink,
                })
              }
            >
              View Research Doc
            </a>
          )}
          {behanceLink && (
            <a
              className="project-action-btn"
              href={behanceLink}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent("project_link_click", {
                  project_title: p.title,
                  link_type: "behance",
                  link_url: behanceLink,
                })
              }
            >
              View on Behance
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
