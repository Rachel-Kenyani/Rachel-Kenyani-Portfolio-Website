import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { Browser, CV_PATH, Kiondo, Phone, Reveal } from "../components/soft.jsx";
import CaseIcon from "../components/CaseIcons.jsx";
import { trackEvent } from "../lib/analytics.js";
import Cursor from "../components/Cursor.jsx";
import SiteMenu from "../components/SiteMenu.jsx";
import Tuongee from "../components/Tuongee.jsx";

const CASES = [
  { key: "arithmetick", name: "ArithmeTick", href: "/projects/arithmetick" },
  { key: "quiz", name: "Quiz Night Drama", href: "/projects/quiz-night-drama" },
];

const FACT_ICONS = { Client: "home", Role: "person", Timeline: "calendar", "Built with": "tools", Status: "pulse" };

function Shot({ shot }) {
  return shot.frame === "browser" ? <Browser src={shot.src} alt={shot.alt} /> : <Phone src={shot.src} alt={shot.alt} className={shot.frame === "tablet" ? "phone--tablet" : ""} />;
}

/**
 * Key decisions as a step-by-step scroll: the screen stays pinned on the left and changes
 * to match the decision being read; the steps run down a dotted line on the right.
 * On narrow screens each step carries its own screen inline.
 */
function DecisionSteps({ decisions }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [decisions.length]);

  return (
    <div className="steps">
      <div className="steps__stage" aria-hidden="true">
        <div className="steps__screens">
          {decisions.map((decision, i) =>
            decision.shot ? (
              <div key={decision.title} className={`steps__screen${i === active ? " is-active" : ""}`}>
                <Shot shot={decision.shot} />
              </div>
            ) : null,
          )}
        </div>
        <div className="steps__dots">
          {decisions.map((decision, i) => (
            <span key={decision.title} className={i === active ? "is-active" : undefined} />
          ))}
        </div>
      </div>
      <ol className="steps__list">
        {decisions.map((decision, i) => (
          <li
            key={decision.title}
            ref={(node) => {
              stepRefs.current[i] = node;
            }}
            data-index={i}
            className={`step${i === active ? " is-active" : ""}${i < active ? " is-done" : ""}`}
          >
            <span className="step__num" aria-hidden="true">
              {i + 1}
            </span>
            <div className="step__body">
              <h3>{decision.title}</h3>
              <p className="step__what">{decision.what}</p>
              {decision.usual && (
                <div className="step__note step__note--usual">
                  <CaseIcon name="cross" />
                  <p>
                    <b>The usual approach</b>
                    {decision.usual}
                  </p>
                </div>
              )}
              <div className="step__note step__note--cost">
                <CaseIcon name="scale" />
                <p>
                  <b>The trade-off</b>
                  {decision.cost}
                </p>
              </div>
              {decision.shot && (
                <div className="step__shot">
                  <Shot shot={decision.shot} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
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

  // A themed study paints the whole page one colour (html, so overscroll matches too)
  useEffect(() => {
    if (!study.theme) return undefined;
    document.documentElement.dataset.page = "mint";
    return () => {
      delete document.documentElement.dataset.page;
    };
  }, [study.theme]);

  const themed = Boolean(study.theme);
  const card = (level) => (themed ? ` card card--${level}` : "");

  return (
    <>
      <a className="skip-link" href="#case">
        Skip to the case study
      </a>
      <Cursor />
      <div className={themed ? `cs-page cs-page--mint cs-page--${study.theme}` : undefined}>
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
            {study.heroLinks && (
              <div className="cs-hero__links">
                {study.heroLinks.map((link) => (
                  <a
                    key={link.href}
                    className={`cs-hero__link${link.primary ? " cs-hero__link--primary" : ""}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("outbound_click", { link_url: link.href, link_location: "case_hero" })}
                  >
                    {link.label}
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                      <path d="M7 13 13 7M8 7h5v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className={`case-hero__art case-hero__art--${study.tone}`}>
            {!themed && <Kiondo className="case-hero__kiondo" tone="white" />}
            {study.heroArt}
          </div>
        </div>
      </header>

      <main id="case" className={`cs case--${study.tone}`} aria-labelledby="case-title">
        <section className="cs-band cs-band--sand" aria-label="Summary">
        {themed ? (
          <Reveal className="facts">
            <ul className="facts__row">
              {study.facts.map(([label, value]) => (
                <li key={label} className={`fact card card--lift fact--${label.toLowerCase().replace(/\s+/g, "-")}`}>
                  <CaseIcon name={FACT_ICONS[label] || "pulse"} className="fact__icon" />
                  <span className="fact__label">{label}</span>
                  {label === "Built with" ? (
                    <span className="fact__chips">
                      {value.split(", ").map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </span>
                  ) : (
                    <span className="fact__value">{value}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="delivered">
              <h2 className="delivered__title">
                <CaseIcon name="gift" />
                What I delivered
              </h2>
              <ul className="delivered__list">
                {study.deliveredItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : (
        <Reveal className={`summary${card("lift")}`}>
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
        )}
        </section>

        <section className={`cs-band cs-band--${study.tone}-soft gallery`} aria-labelledby="gallery-title">
          <Reveal className="section-head">
            <h2 id="gallery-title">The product</h2>
            <p>{study.galleryIntro}</p>
          </Reveal>
          <div className={`gallery__row gallery__row--${study.tone}`}>
            {study.gallery.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.08} className={`gallery__item gallery__item--${shot.frame || "phone"}${themed ? " gallery__item--lift" : ""}`}>
                <Shot shot={shot} />
                <p className="caption">{shot.caption}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="cs-band cs-band--green prose" aria-labelledby="problem-title">
          {study.problemParts && themed ? (
            <>
              <Reveal>
                <h2 id="problem-title">The problem</h2>
              </Reveal>
              <div className="problem">
                {study.problemParts.map((part, i) => (
                  <Reveal key={part.title} delay={i * 0.1} className={`problem__part card card--lift problem__part--${i}`}>
                    <h3>
                      <CaseIcon name={part.icon} />
                      {part.title}
                    </h3>
                    <p className="problem__lead">{part.lead}</p>
                    {part.text && <p>{part.text}</p>}
                    {part.tags && (
                      <ul className="problem__tags">
                        {part.tags.map((tag) => (
                          <li key={tag.label}>
                            <CaseIcon name={tag.icon} />
                            {tag.label}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
          <Reveal className={themed ? "panel" : undefined}>
            <h2 id="problem-title">The problem</h2>
            <div className="prose__body">{study.problem}</div>
          </Reveal>
          )}
        </section>

        <section className="cs-band cs-band--cream decisions" aria-labelledby="decisions-title">
          <Reveal className="section-head">
            <h2 id="decisions-title">Key decisions</h2>
            <p>{study.decisionsIntro}</p>
          </Reveal>
          {themed ? (
            <DecisionSteps decisions={study.decisions} />
          ) : study.decisions.map((decision, i) => (
            <Reveal key={decision.title} className={`decision ${i % 2 ? "decision--flip" : ""}${card("accent")}`}>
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

          {study.minor && themed && (
            <div className="calls">
              <h3 className="calls__title">Smaller calls that mattered</h3>
              <ul className="calls__list">
                {study.minor.map((item, i) => (
                  <Reveal as="li" key={item.title} delay={i * 0.1} className="call card card--accent">
                    <span className="call__icon">
                      <CaseIcon name={study.minorIcons?.[i] || "pulse"} />
                    </span>
                    <h4>{item.title}</h4>
                    <p>{item.what}</p>
                    <p className="call__cost">
                      <CaseIcon name="scale" />
                      <span>
                        <b>Trade-off:</b> {item.cost}
                      </span>
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          )}
          {study.minor && !themed && (
            <Reveal className={`minor${card("lift")}`}>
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
          {study.builtSteps && themed ? (
            <>
              <Reveal>
                <h2 id="built-title">How I built it</h2>
              </Reveal>
              <ol className="build">
                {study.builtSteps.map((step, i) => (
                  <Reveal as="li" key={step.label} delay={i * 0.08} className="build__step card card--flood">
                    <CaseIcon name={step.icon} className="card__icon build__icon" />
                    <span className="card__index">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{step.label}</h3>
                    <p>{step.text}</p>
                  </Reveal>
                ))}
              </ol>
            </>
          ) : (
          <Reveal className={themed ? "panel" : undefined}>
            <h2 id="built-title">How I built it</h2>
            <ul>
              {study.built.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Reveal>
          )}
        </section>

        <section className="cs-band cs-band--pink-soft prose" aria-labelledby="results-title">
          {study.testing && themed ? (
            <>
              <Reveal>
                <h2 id="results-title">{study.resultsTitle}</h2>
                <p className="testing__intro">{study.testing.intro}</p>
              </Reveal>
              <Reveal className="testing">
                <ol className="road" aria-label={study.testing.roadLabel || "Path to launch"}>
                  {study.testing.stages.map((stage) => (
                    <li key={stage.label} className={`road__stop road__stop--${stage.state}`}>
                      <span className="road__pin" aria-hidden="true" />
                      <b>{stage.label}</b>
                      <span>{stage.detail}</span>
                      {stage.state === "now" && <em>Now</em>}
                    </li>
                  ))}
                </ol>
                <div className="watch card">
                  <h3>
                    <CaseIcon name="eye" />
                    {study.testing.watchingTitle || "During the test, I'm watching for"}
                  </h3>
                  <ul>
                    {study.testing.watching.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="pending-note">
                  <CaseIcon name="hourglass" />
                  <p>
                    <b>{study.testing.pendingTitle || "Results pending"}</b>
                    {study.testing.pending}
                  </p>
                </div>
              </Reveal>
            </>
          ) : (
          <Reveal className={themed ? "panel" : undefined}>
            <h2 id="results-title">{study.resultsTitle}</h2>
            <div className="prose__body">{study.results}</div>
          </Reveal>
          )}
        </section>

      </main>
      <Tuongee
        title="Want to talk about this work?"
        lede="I'm happy to walk you through the files, the code or the decisions I didn't include here."
        location="case_study"
        next={study.next}
        compact
        tone={themed ? "mint" : undefined}
      />
      </div>
    </>
  );
}
