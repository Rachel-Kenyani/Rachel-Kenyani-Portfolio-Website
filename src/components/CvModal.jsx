import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { ArrowIcon, CV_DOWNLOAD_PATH, CV_PATH } from "./soft.jsx";
import { trackEvent } from "../lib/analytics.js";
import { CV_OPEN_EVENT as OPEN_EVENT } from "../lib/cv.js";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2025-03" → "Mar 2025"; null → "Present". */
function formatMonth(value) {
  if (!value) {
    return "Present";
  }
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Roles, newest first, each in one line. The ATS PDF carries the full detail. */
const ROLES = [
  {
    role: "Software Developer & Product Designer",
    org: "PixelEdge",
    note: "Full-time",
    start: "2023-11",
    end: null,
    text: "Design and build client web and mobile apps in React, React Native and TypeScript, with PHP backends, LLM workflows and automated tests.",
  },
  {
    role: "UI/UX Designer",
    org: "Recess",
    note: "Contract",
    start: "2025-03",
    end: "2025-12",
    text: "Designed student learning features, admin workflows and an analytics dashboard, keeping design tokens in step with the code.",
  },
  {
    role: "UI/UX Designer",
    org: "Elimu Shop",
    note: "Contract",
    start: "2025-08",
    end: "2025-11",
    text: "Redesigned the interface of a maths game for early learners, led design of the marketing website and refreshed the visual identity.",
  },
  {
    role: "Product Designer Associate",
    org: "Angaza Elimu",
    note: "Contract",
    start: "2025-03",
    end: "2025-04",
    text: "Redesigned the interface of Kalamu, a literacy and numeracy platform for primary schools, with African visuals and characters children recognise.",
  },
  {
    role: "UI/UX Designer",
    org: "Esoma Kids",
    note: "Contract",
    start: "2024-08",
    end: "2024-10",
    text: "Designed mobile and web interfaces for a gamified literacy and numeracy platform, built for low-bandwidth phones.",
  },
];

const PROJECTS = [
  {
    name: "ArithmeTick",
    href: "/projects/arithmetick",
    meta: "2026 · Mobile app, solo designer and developer",
    text: "An offline-first maths app for Kenyan children, from research on the numeracy gap to a React Native build in closed testing on Google Play.",
  },
  {
    name: "Quiz Night Drama",
    href: "/projects/quiz-night-drama",
    meta: "Live product · Web, solo designer and developer",
    text: "A live quiz night system with a host dashboard, a team phone app and a venue screen, built in Next.js and Supabase.",
  },
];

const STRENGTHS = [
  {
    title: "Understand",
    items: ["User interviews", "Usability testing", "Information architecture"],
  },
  {
    title: "Shape",
    items: [
      "Interaction design",
      "Design systems and tokens",
      "Rapid prototyping",
    ],
  },
  {
    title: "Build",
    items: [
      "React and React Native",
      "TypeScript, Next.js and Laravel",
      "WCAG accessibility",
    ],
  },
];

const TOOLS =
  "Figma · Miro · Jira · Maze · TypeScript · React · React Native · Next.js · Tailwind CSS · Framer Motion · Jest · Git";

const COURSES = [
  {
    name: "Design Systems & Token Architecture",
    by: "Design System University",
  },
  {
    name: "Data-Driven UX & AI Product Design",
    by: "Interaction Design Foundation",
  },
  { name: "WCAG 2.2 Accessibility", by: "W3C / edX" },
];

function trackDownload(location) {
  trackEvent("resume_click", {
    file_name: "Rachel Kenyani CV.pdf",
    link_location: location,
  });
}

/** A numbered section: index badge, small label and a heading whose last words sit in the hand-drawn face. */
function Part({ index, label, title, accent, tone, children }) {
  return (
    <section
      className={`resume__part resume__part--${tone}`}
      aria-labelledby={`resume-part-${index}`}
    >
      <header className="resume__head">
        <span className={`resume__num resume__num--${tone}`} aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <div>
          <p className="resume__label">{label}</p>
          <h3 id={`resume-part-${index}`}>
            {title} <span className="resume__accent">{accent}</span>
          </h3>
        </div>
      </header>
      {children}
    </section>
  );
}

/** The résumé pop-up: a scannable summary on the page, with the full ATS PDF one click away. Mounted once in Root. */
export default function CvModal() {
  const dialogRef = useRef(null);

  useEffect(() => {
    const open = () => dialogRef.current?.showModal();
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="cv-modal resume"
      aria-labelledby="cv-modal-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="cv-modal__inner">
        <header className="cv-modal__bar resume__bar">
          <div>
            <p className="resume__label">A little more about me</p>
            <h2 id="cv-modal-title">
              My résumé<span className="resume__dot">.</span>
            </h2>
          </div>
          <div className="cv-modal__actions">
            <div className="resume__download">
              <a
                className="btn btn--primary"
                href={CV_DOWNLOAD_PATH}
                download="Rachel Kenyani CV.pdf"
                onClick={() => trackDownload("cv_modal_download")}
              >
                <svg
                  viewBox="0 0 20 20"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 15.5h12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Download ATS résumé
              </a>
            </div>
            <button
              type="button"
              className="cv-modal__close"
              onClick={close}
              aria-label="Close résumé"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>

        <div className="resume__body">
          <p className="resume__intro">
            Product Designer in Nairobi with a strong front-end background. 3+
            years designing EdTech and SaaS products, from research and design
            systems to production React and React Native.
          </p>

          <Part
            index={1}
            label="Experience"
            title="Designing"
            accent="& building, end to end."
            tone="green"
          >
            <ol className="resume__roles">
              {ROLES.map((item) => (
                <li key={`${item.org}-${item.start}`}>
                  <div>
                    <h4>{item.role}</h4>
                    <p className="resume__org">
                      {item.org}
                      {item.note && <span> · {item.note}</span>}
                    </p>
                    <p className="resume__date">
                      {formatMonth(item.start)} – {formatMonth(item.end)}
                    </p>
                  </div>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </Part>

          <Part
            index={2}
            label="Selected projects"
            title="From first research"
            accent="to release."
            tone="pink"
          >
            <ul className="resume__projects">
              {PROJECTS.map((project) => (
                <li key={project.name}>
                  <p className="resume__label">Case study</p>
                  <Link to={project.href} onClick={close}>
                    {project.name} <ArrowIcon />
                  </Link>
                  <p className="resume__date">{project.meta}</p>
                  <p>{project.text}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part
            index={3}
            label="What I bring"
            title="Research, craft"
            accent="& code."
            tone="sand"
          >
            <div className="resume__strengths">
              {STRENGTHS.map((group) => (
                <div key={group.title}>
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="resume__tools">
              <p className="resume__label">Tools I reach for</p>
              <p>{TOOLS}</p>
            </div>
          </Part>

          <Part
            index={4}
            label="Learning"
            title="Always learning,"
            accent="always shipping."
            tone="pink"
          >
            <ul className="resume__courses">
              {COURSES.map((course) => (
                <li key={course.name}>
                  <h4>{course.name}</h4>
                  <p className="resume__date">{course.by}</p>
                </li>
              ))}
            </ul>
            <div className="resume__more">
              <p>Want every role, bullet and keyword in one place?</p>
              <a
                href={CV_PATH}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackDownload("cv_modal_open")}
              >
                Read the full ATS résumé <ArrowIcon />
              </a>
            </div>
          </Part>
        </div>
      </div>
    </dialog>
  );
}
