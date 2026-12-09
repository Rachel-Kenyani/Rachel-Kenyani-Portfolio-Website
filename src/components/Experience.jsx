import { experience } from "../data/experience.js";
import { useEffect, useRef } from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseMonth(value) {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

function formatMonth(value) {
  const { year, month } = parseMonth(value);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Inclusive length of a role, such as "2 yrs 1 mo" or "3 mos". */
function formatDuration(start, end) {
  const from = parseMonth(start);
  const now = new Date();
  const to = end ? parseMonth(end) : { year: now.getFullYear(), month: now.getMonth() + 1 };
  const total = (to.year - from.year) * 12 + (to.month - from.month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** Roles on a timeline: dates on the left, then role, company and what I did there. */
export default function Experience() {
  const listRef = useRef(null);

  useEffect(() => {
    const rows = [...listRef.current.querySelectorAll(".job")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <ol className="jobs" ref={listRef}>
      {experience.map((job) => (
        <li key={job.company} className="job">
          <span className="job__cord" aria-hidden="true" />
          <div className="job__when">
            <p className="job__dates">
              {formatMonth(job.start)} to {job.end ? formatMonth(job.end) : "now"}
            </p>
            <p className="job__length">
              {formatDuration(job.start, job.end)}
              {!job.end && <span className="job__now">Now</span>}
            </p>
          </div>
          <div className="job__head">
            <span className="job__logo">
              <img src={job.logo} alt="" />
            </span>
            <h3 className="job__role">{job.role}</h3>
            <p className="job__company">
              {job.company}
              {job.type && <span> · {job.type}</span>}
            </p>
          </div>
          <ul className="job__points">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
