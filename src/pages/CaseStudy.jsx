import { useEffect } from "react";
import { Link } from "react-router-dom";

import { Browser, CV_PATH, Kiondo, Phone, Reveal } from "../components/soft.jsx";
import Cursor from "../components/Cursor.jsx";
import SiteMenu from "../components/SiteMenu.jsx";
import Tuongee from "../components/Tuongee.jsx";

const CASES = [
  { key: "arithmetick", name: "ArithmeTick", href: "/projects/arithmetick" },
  { key: "quiz", name: "Quiz Night Drama", href: "/projects/quiz-night-drama" },
];

function Shot({ shot }) {
  return shot.frame === "browser" ? <Browser src={shot.src} alt={shot.alt} /> : <Phone src={shot.src} alt={shot.alt} className={shot.frame === "tablet" ? "phone--tablet" : ""} />;
}

/**
 * One case study: a summary a recruiter can scan in ten seconds, the finished product,
 * the problem, the key decisions with their trade-offs, how it was built, and where it stands.
 */
export default function CaseStudy({ study }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.title = `${study.name} case study | Rachel Kenyani`;
  }, [study.name]);

  return (
    <>
      <a className="skip-link" href="#case">
        Skip to the case study
      </a>
      <Cursor />
      <header className={`cs-hero cs-hero--${study.tone}`}>
        <SiteMenu
          current={study.navKey}
          links={[
            { label: "Home", href: "/" },
            { label: "All work", href: "/#work" },
            ...CASES.map((item) => ({ key: item.key, label: item.name, href: item.href })),
            { label: "Let's talk", href: "#contact" },
          ]}
        />
        <div className="cs-hero__body">
          <div className="cs-hero__text">
            <p className="cs-hero__status">{study.status}</p>
            <h1 id="case-title">{study.name}</h1>
            <p className="cs-hero__lede">{study.lede}</p>
          </div>
          <div className={`case-hero__art case-hero__art--${study.tone}`}>
            <Kiondo className="case-hero__kiondo" tone="white" />
            {study.heroArt}
          </div>
        </div>
      </header>

      <main id="case" className={`cs case--${study.tone}`} aria-labelledby="case-title">
        <section className="cs-band cs-band--sand" aria-label="Summary">
        <Reveal className="summary">
          <dl>
            {study.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="summary__delivered">
            <b>What I delivered</b>
            {study.delivered}
          </p>
        </Reveal>
        </section>

        <section className={`cs-band cs-band--${study.tone}-soft gallery`} aria-labelledby="gallery-title">
          <Reveal className="section-head">
            <h2 id="gallery-title">The product</h2>
            <p>{study.galleryIntro}</p>
          </Reveal>
          <div className={`gallery__row gallery__row--${study.tone}`}>
            {study.gallery.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.08} className={`gallery__item gallery__item--${shot.frame || "phone"}`}>
                <Shot shot={shot} />
                <p className="caption">{shot.caption}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="cs-band cs-band--green prose" aria-labelledby="problem-title">
          <Reveal>
            <h2 id="problem-title">The problem</h2>
            <div className="prose__body">{study.problem}</div>
          </Reveal>
        </section>

        <section className="cs-band cs-band--cream decisions" aria-labelledby="decisions-title">
          <Reveal className="section-head">
            <h2 id="decisions-title">Key decisions</h2>
            <p>{study.decisionsIntro}</p>
          </Reveal>
          {study.decisions.map((decision, i) => (
            <Reveal key={decision.title} className={`decision ${i % 2 ? "decision--flip" : ""}`}>
              <div className="decision__text">
                <span className="dot" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{decision.title}</h3>
                <p>{decision.what}</p>
                {decision.usual && (
                  <p className="decision__usual">
                    <b>The usual approach</b>
                    {decision.usual}
                  </p>
                )}
                <p className="decision__cost">
                  <b>The trade-off</b>
                  {decision.cost}
                </p>
              </div>
              {decision.shot && (
                <div className={`decision__shot decision__shot--${decision.shot.frame || "phone"}`}>
                  <Shot shot={decision.shot} />
                </div>
              )}
            </Reveal>
          ))}

          {study.minor && (
            <Reveal className="minor">
              <h3>Smaller calls that mattered</h3>
              <ul>
                {study.minor.map((item) => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.what}</p>
                    <p className="minor__cost">Trade-off: {item.cost}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </section>

        <section className="cs-band cs-band--burgundy built" aria-labelledby="built-title">
          <Reveal>
            <h2 id="built-title">How I built it</h2>
            <ul>
              {study.built.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="cs-band cs-band--pink-soft prose" aria-labelledby="results-title">
          <Reveal>
            <h2 id="results-title">{study.resultsTitle}</h2>
            <div className="prose__body">{study.results}</div>
          </Reveal>
        </section>

      </main>
      <Tuongee
        title="Want to talk about this work?"
        lede="I'm happy to walk you through the files, the code or the decisions I didn't include here."
        location="case_study"
        next={study.next}
        compact
      />
    </>
  );
}
