import { useEffect, useRef, useState } from "react";

import { Reveal } from "./soft.jsx";

/** Who the product is for: an illustrated card per persona, pain points, and how the design answers. */
export function Personas({ personas, intro }) {
  return (
    <section id="personas" className="cs-band research" aria-labelledby="personas-title">
      <Reveal className="section-head">
        <h2 id="personas-title">Who it's for</h2>
        {intro && <p>{intro}</p>}
      </Reveal>
      <ul className="personas">
        {personas.map((persona, index) => (
          <Reveal as="li" key={persona.name} delay={index * 0.08} className={`persona persona--${index % 2 ? "warm" : "cool"}`}>
            <div className="persona__hero">
              {persona.img && <img className="persona__img" src={persona.img} alt="" loading="lazy" />}
              <div className="persona__id">
                <p className="persona__tag">{persona.tag}</p>
                <h3>{persona.name}</h3>
                {persona.role && <p className="persona__role">{persona.role}</p>}
              </div>
            </div>
            <div className="persona__body">
              <p className="persona__about">{persona.about}</p>
              {persona.needs && (
                <>
                  <h4>Needs</h4>
                  <ul className="persona__chips persona__chips--needs">
                    {persona.needs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              <h4>Pain points</h4>
              <ul className="persona__chips">
                {persona.frustrations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {persona.solution && (
                <div className="persona__solution">
                  <h4>How the design answers</h4>
                  <p>{persona.solution}</p>
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** Interview guides, one per person, written as a conversation. */
export function Interviews({ interviews }) {
  return (
    <section id="interviews" className="cs-band research" aria-labelledby="interviews-title">
      <Reveal className="section-head">
        <h2 id="interviews-title">Interviews</h2>
        <p>{interviews.intro}</p>
        <p>
          These come from real conversations. I've grouped what I heard under personas, without real names, to protect people's privacy.
        </p>
      </Reveal>
      <div className="interviews">
        {interviews.groups.map((group, index) => (
          <Reveal key={group.who} delay={index * 0.08} className={`interview interview--${index % 2 ? "warm" : "cool"}`}>
            <header className="interview__head">
              {group.img && <img src={group.img} alt="" loading="lazy" />}
              <h3>{group.who}</h3>
            </header>
            {group.questions ? (
              <ol className="interview__questions">
                {group.questions.map((item, questionIndex) => (
                  <li key={item.q}>
                    <span className="interview__q" aria-hidden="true">
                      Q{questionIndex + 1}
                    </span>
                    <div>
                      <p>{item.q}</p>
                      <p className="interview__heard">
                        <b>What I heard</b>
                        {item.heard}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="interview__notes">
                <p className="research__label">What I asked</p>
                <p>{group.asked}</p>
                <p className="research__label">What I heard</p>
                <ul>
                  {group.heard.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Key insights: the finding, then the design response it led to. */
export function Insights({ insights }) {
  return (
    <section id="insights" className="cs-band research" aria-labelledby="insights-title">
      <Reveal className="section-head">
        <h2 id="insights-title">Key insights</h2>
        <p>What the research changed, and where it shows up in the product.</p>
      </Reveal>
      <ol className="insights">
        {insights.map((insight, index) => (
          <Reveal as="li" key={insight.title} delay={index * 0.06} className="insight">
            <div className="insight__finding">
              <span className="insight__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{insight.title}</h3>
              <p>{insight.text}</p>
            </div>
            <p className="insight__led">
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <b>So I</b> {insight.ledTo}
              </span>
            </p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

const SWOT_LETTERS = { Strengths: "S", Weaknesses: "W", Opportunities: "O", Threats: "T" };

/** What else people use today, how this product compares, and a SWOT. */
export function Competitors({ competitors }) {
  const ours = competitors.matrix ? competitors.matrix.products.length - 1 : -1;
  return (
    <section id="competitors" className="cs-band research" aria-labelledby="competitors-title">
      <Reveal className="section-head">
        <h2 id="competitors-title">Competitive analysis</h2>
        <p>{competitors.intro}</p>
      </Reveal>
      {competitors.matrix ? (
        <Reveal className="compare compare--matrix">
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">Dimension</span>
                </th>
                {competitors.matrix.products.map((product, index) => (
                  <th scope="col" key={product} className={index === ours ? "compare__ours" : undefined}>
                    {product}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {competitors.matrix.rows.map((row) => (
                <tr key={row.dimension}>
                  <th scope="row">{row.dimension}</th>
                  {row.values.map((value, index) => (
                    <td key={`${row.dimension}-${index}`} data-label={competitors.matrix.products[index]} className={index === ours ? "compare__ours" : undefined}>
                      {index === ours && (
                        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                          <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      ) : (
        <Reveal className="compare">
          <table>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">What it does well</th>
                <th scope="col">The gap for these users</th>
              </tr>
            </thead>
            <tbody>
              {competitors.rows.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.strength}</td>
                  <td>{row.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      )}
      {competitors.swot && (
        <Reveal className="swot">
          <h3>SWOT analysis</h3>
          <div className="swot__board">
            <span className="swot__axis swot__axis--helpful" aria-hidden="true">Helpful</span>
            <span className="swot__axis swot__axis--harmful" aria-hidden="true">Harmful</span>
            <span className="swot__axis swot__axis--internal" aria-hidden="true">Internal</span>
            <span className="swot__axis swot__axis--external" aria-hidden="true">External</span>
            {competitors.swot.map((quadrant) => (
              <div key={quadrant.title} className={`swot__cell swot__cell--${quadrant.title.toLowerCase()}`}>
                <span className="swot__letter" aria-hidden="true">
                  {SWOT_LETTERS[quadrant.title]}
                </span>
                <h4>{quadrant.title}</h4>
                <ul>
                  {quadrant.items.map(([label, text]) => (
                    <li key={label}>
                      <b>{label}</b>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      )}
      <Reveal className="compare__fit">
        <h3>Where {competitors.product} fits</h3>
        <p>{competitors.fit}</p>
        <p className="compare__note">{competitors.note || "Based on each product's public website and app listing, December 2026."}</p>
      </Reveal>
    </section>
  );
}

/** Sticky contents list for a case study, highlighting the section on screen. Wide screens only. */
export function CaseContents({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id;
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
      const first = document.getElementById(items[0]?.id);
      const footer = document.getElementById("contact");
      const footerNear = footer && footer.getBoundingClientRect().top < window.innerHeight * 0.85;
      setVisible(Boolean(first && first.getBoundingClientRect().top < window.innerHeight * 0.6) && !footerNear);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav className={`case-toc${visible ? " is-visible" : ""}`} aria-label="On this page">
      <p className="case-toc__title">On this page</p>
      <span className="case-toc__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(window.history.state, "", `#${item.id}`);
              }}
            >
              <span className="case-toc__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The user's path as a numbered task flow, with a pop-up that shows each step's screen and what happens. */
export function JourneyMap({ journey }) {
  const dialogRef = useRef(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();
  const [zoomed, setZoomed] = useState(null);
  const steps = journey.steps;
  const zoomStep = zoomed === null ? null : steps[zoomed];
  const showZoom = (index) => setZoomed((index + steps.length) % steps.length);

  return (
    <section id="journey" className="cs-band research journey" aria-labelledby="journey-title">
      <Reveal className="section-head">
        <p className="research__label">{journey.label}</p>
        <h2 id="journey-title">
          {journey.title} <span className="case-top__accent">{journey.accent}</span>
        </h2>
        <p>{journey.intro}</p>
      </Reveal>
      <Reveal className="flow">
        <span className="flow__cap flow__cap--start">Start</span>
        <ol className="flow__steps">
          {journey.steps.map((step, index) => (
            <li key={step.title} className={`flow__step flow__step--${index + 1}${index === journey.steps.length - 1 ? " flow__step--last" : ""}`}>
              <h3>
                <span className="flow__num">{String(index + 1).padStart(2, "0")}</span>
                {step.title}
              </h3>
              <p>{step.short}</p>
            </li>
          ))}
        </ol>
        <span className="flow__cap flow__cap--end">End</span>
      </Reveal>
      <div className="flow__more">
        <button type="button" className="case-details__link case-details__link--primary" onClick={open}>
          View the full journey
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="cv-modal journey-modal"
        aria-labelledby="journey-modal-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onClose={() => setZoomed(null)}
        onCancel={(event) => {
          if (zoomed !== null) {
            event.preventDefault();
            setZoomed(null);
          }
        }}
        onKeyDown={(event) => {
          if (zoomed === null) return;
          if (event.key === "ArrowRight") showZoom(zoomed + 1);
          if (event.key === "ArrowLeft") showZoom(zoomed - 1);
        }}
      >
        <div className="cv-modal__inner">
          <header className="cv-modal__bar">
            <h2 id="journey-modal-title">The full journey, screen by screen</h2>
            <button type="button" className="cv-modal__close" onClick={close} aria-label="Close the journey">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <ol className="journey-modal__steps">
            {journey.steps.map((step, index) => (
              <li key={step.title} className={step.wide ? "journey-modal__step--wide" : undefined}>
                <h3>
                  <span className="flow__num">{String(index + 1).padStart(2, "0")}</span>
                  {step.title}
                </h3>
                <button type="button" className="journey-modal__zoom" onClick={() => setZoomed(index)} aria-label={`Zoom in: ${step.title}`}>
                  <img src={step.screen} alt={step.alt} loading="lazy" />
                  <span className="journey-modal__zoom-hint" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M16 16l4.5 4.5M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        {zoomStep && (
          <div className="journey-zoom" role="group" aria-label={`${zoomStep.title}, enlarged`} onClick={(event) => event.target === event.currentTarget && setZoomed(null)}>
            <figure>
              <img src={zoomStep.screen} alt={zoomStep.alt} />
              <figcaption>
                <span className="flow__num">{String(zoomed + 1).padStart(2, "0")}</span> {zoomStep.title}
              </figcaption>
            </figure>
            <button type="button" className="journey-zoom__btn journey-zoom__btn--close" onClick={() => setZoomed(null)} aria-label="Close the enlarged screen" autoFocus>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <button type="button" className="journey-zoom__btn journey-zoom__btn--prev" onClick={() => showZoom(zoomed - 1)} aria-label="Previous screen">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" className="journey-zoom__btn journey-zoom__btn--next" onClick={() => showZoom(zoomed + 1)} aria-label="Next screen">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
