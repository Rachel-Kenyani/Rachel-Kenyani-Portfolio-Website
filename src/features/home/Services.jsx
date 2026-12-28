import Marquee from "../../components/Marquee.jsx";
import { Reveal } from "../../components/soft.jsx";
import { SERVICES } from "./services.js";

/** Skills in the About ticker: the full range, not one discipline. */
const SKILL_WORDS = [
  "Product Design",
  "UX Research",
  "Design Systems",
  "Prototyping",
  "Web & Mobile Development",
  "Accessibility",
];

export default function Services() {
  return (
    <section
      id="services"
      data-scene="pink"
      className="services-section"
      aria-labelledby="services-title"
    >
      <Reveal className="section-head stack__head">
        <h2 id="services-title">Services</h2>
        <p>Where I fit in a team, from the first question to the shipped screen.</p>
      </Reveal>
      <Reveal className="services">
        <ul className="services__list">
          {SERVICES.map((service, index) => (
            <li
              key={service.name}
              className="services__item card card--flood"
              style={{ "--i": index }}
            >
              <span className="card__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <svg
                className="services__icon card__icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={service.icon} />
              </svg>
              <h4 className="services__name">{service.name}</h4>
              <p className="services__text">{service.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
      <Marquee className="section-ticker" words={SKILL_WORDS} />
    </section>
  );
}
