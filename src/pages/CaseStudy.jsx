import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { Browser, CV_PATH, Kiondo, Phone, Reveal } from "../components/soft.jsx";
import CaseIcon from "../components/CaseIcons.jsx";
import { trackEvent } from "../lib/analytics.js";
import Cursor from "../components/Cursor.jsx";
import SiteMenu from "../components/SiteMenu.jsx";
import Tuongee from "../components/Tuongee.jsx";
import CaseContents from "../components/CaseContents.jsx";
import { Competitors, Insights, Interviews, JourneyMap, Personas } from "../components/CaseResearch.jsx";
import { homeMenuLinks } from "../data/menu.js";
import { pageTitle } from "../data/site.js";
import "../styles/caseStudy/index.css";

const HOME_LINKS = homeMenuLinks(false);

/** The sections a case study can have, in page order. Research sections appear only when the study has them. */
/** Horizontal gallery with prev/next arrows and a progress bar, so it reads as scrollable. */
function GalleryScroller({ tone, children }) {
  const rowRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(1);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setProgress(max > 0 ? row.scrollLeft / max : 0);
      setVisible(row.scrollWidth ? row.clientWidth / row.scrollWidth : 1);
      setEdges({ start: row.scrollLeft <= 4, end: row.scrollLeft >= max - 4 });
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction) => {
    const row = rowRef.current;
    const item = row?.firstElementChild;
    const step = item ? item.getBoundingClientRect().width + 24 : row.clientWidth * 0.8;
    row?.scrollBy({ left: direction * step, behavior: "smooth" });
  };
  const scrollable = visible < 0.99;

  return (
    <div className="scroller">
      <div ref={rowRef} className={`gallery__row gallery__row--${tone}`} tabIndex={0} aria-label="Product screens, scroll sideways">
        {children}
      </div>
      {scrollable && (
        <div className="scroller__controls">
          <div className="scroller__track" aria-hidden="true">
            <span style={{ width: `${Math.max(visible, 0.12) * 100}%`, left: `${progress * (1 - Math.max(visible, 0.12)) * 100}%` }} />
          </div>
          <button type="button" className="scroller__btn" onClick={() => move(-1)} disabled={edges.start} aria-label="Previous screens">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="scroller__btn" onClick={() => move(1)} disabled={edges.end} aria-label="Next screens">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}

function contentsFor(study) {
  return [
    { id: "summary", label: "Overview" },
    { id: "problem", label: "The problem" },
    study.personas && { id: "personas", label: "Who it's for" },
    study.interviews && { id: "interviews", label: "Interviews" },
    study.journey && { id: "journey", label: "User journey" },
    study.insights && { id: "insights", label: "Key insights" },
    study.competitors && { id: "competitors", label: "Competitive analysis" },
    { id: "decisions", label: "Key decisions" },
    { id: "product", label: "The product" },
    { id: "built", label: "How I built it" },
    { id: "results", label: study.resultsTitle },
  ].filter(Boolean);
}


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
    document.title = pageTitle(`${study.name} case study`);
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
      <header className={`case-top case-top--${study.theme || study.tone}`}>
        <SiteMenu current={study.navKey} links={HOME_LINKS} fixed />
        <div className="case-top__intro">
          <p className="case-top__name">{study.name}</p>
          <h1 id="case-title">
            <span className="visually-hidden">{study.name}: </span>
            {study.tagline} <span className="case-top__accent">{study.accent}</span>
          </h1>
          <p className="case-top__lede">{study.lede}</p>
        </div>
        <div className="case-top__bento">
          <div className={`case-top__tile case-top__tile--art case-hero__art case-hero__art--${study.tone}`}>{study.heroArt}</div>
          {study.brand?.logo ? (
            <div className="case-top__tile case-top__tile--logo">
              <img src={study.brand.logo} alt={study.brand.logoAlt} />
            </div>
          ) : (
            <div className="case-top__tile case-top__tile--brand">
              <span>{study.name}</span>
            </div>
          )}
          <div className="case-top__tile case-top__tile--status">
            <p className="research__label">Status</p>
            <p>{study.status}</p>
          </div>
        </div>
      </header>

      <CaseContents items={contentsFor(study)} />
      <main id="case" className={`cs cs--toc case--${study.tone}`} aria-labelledby="case-title">
        <section id="summary" className="cs-band cs-band--sand" aria-label="Summary">
        {themed ? (
          <Reveal className="case-details">
            <div className="case-details__card">
              <h2 className="research__label">Project details</h2>
              <dl>
                {study.facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="case-details__role">
              <h2 className="research__label">What I delivered</h2>
              <p>{study.delivered}</p>
              {study.heroLinks && (
                <div className="case-details__links">
                  {study.heroLinks.map((link) => (
                    <a
                      key={link.href}
                      className={`case-details__link${link.primary ? " case-details__link--primary" : ""}`}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackEvent("outbound_click", { link_url: link.href, link_location: "case_details" })}
                    >
                      {link.label}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}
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

        <section id="problem" className="cs-band cs-band--green prose" aria-labelledby="problem-title">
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

        {study.personas && <Personas personas={study.personas} intro={study.personasIntro} />}
        {study.interviews && <Interviews interviews={study.interviews} />}
        {study.journey && <JourneyMap journey={study.journey} />}
        {study.insights && <Insights insights={study.insights} />}
        {study.competitors && <Competitors competitors={study.competitors} />}

        <section id="decisions" className="cs-band cs-band--cream decisions" aria-labelledby="decisions-title">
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

        </section>

        <section id="product" className={`cs-band cs-band--${study.tone}-soft gallery`} aria-labelledby="gallery-title">
          <Reveal className="section-head">
            <h2 id="gallery-title">The product</h2>
            <p>{study.galleryIntro}</p>
          </Reveal>
          <GalleryScroller tone={study.tone}>
            {study.gallery.map((shot) => (
              <div key={shot.src} className={`gallery__item gallery__item--${shot.frame || "phone"}${themed ? " gallery__item--lift" : ""}`}>
                <Shot shot={shot} />
                <p className="caption">{shot.caption}</p>
              </div>
            ))}
          </GalleryScroller>
        </section>

        <section id="built" className="cs-band cs-band--burgundy built" aria-labelledby="built-title">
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

        <section id="results" className="cs-band cs-band--pink-soft prose" aria-labelledby="results-title">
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
