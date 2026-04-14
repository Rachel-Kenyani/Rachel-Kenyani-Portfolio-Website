import { useEffect } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

import "./ArithmeTickCaseStudy.scss";

const problemPoints = [
  {
    icon: "↗",
    title: "Early drop-off",
    text: "Children lost confidence during first-session play.",
  },
  {
    icon: "!",
    title: "Guessing over reasoning",
    text: "Limited options pushed learners to trial-and-error behavior.",
  },
  {
    icon: "◎",
    title: "Adult dependence",
    text: "Students needed help when friction interrupted the learning loop.",
  },
];

const contextCards = [
  {
    label: "Users",
    value:
      "Primary school children, teachers, and parents across home and classroom contexts.",
  },
  {
    label: "Environment",
    value:
      "Shared mobile devices, variable bandwidth, and short after-school play sessions.",
  },
  {
    label: "Constraints",
    value:
      "Low reading proficiency, curriculum alignment, and support for independent use.",
  },
];

const researchRows = [
  {
    observation: "Children tapped instead of dragged.",
    insight:
      "The physical game mechanic did not map cleanly to digital gestures.",
    implication:
      "Shift to tap-first interaction with clearer visual affordances.",
  },
  {
    observation: "Students guessed after repeated failure.",
    insight:
      "A dead-end failure state increased frustration instead of learning.",
    implication:
      "Add fail-safe feedback that escalates from encouragement to guidance.",
  },
  {
    observation: "Parents asked about confidence, not scores.",
    insight:
      "Progress signals needed to be understandable and emotionally legible.",
    implication:
      "Surface trends, milestones, and retry behavior instead of raw performance alone.",
  },
];

const designDecisions = [
  {
    title: "Diagnostic leveling",
    text: "A short entry activity places learners into the right difficulty range before full play begins.",
  },
  {
    title: "Fail-safe feedback",
    text: "Wrong answers trigger encouragement first, then guided strategy support after repeated attempts.",
  },
  {
    title: "No leaderboards",
    text: "The system avoids anxiety-producing competition and reinforces mastery through persistence.",
  },
];

const results = [
  {
    metric: "↑ Confidence",
    text: "Observed during testing as learners completed tasks without adult intervention.",
  },
  {
    metric: "↓ Frustration",
    text: "Guided recovery reduced stalled sessions during first use.",
  },
  {
    metric: "↑ Retry behavior",
    text: "Feedback loops encouraged learners to try again instead of quitting.",
  },
];

const learnings = [
  "Remove friction without removing challenge.",
  "Design the service across child, teacher, and parent touchpoints.",
  "Confidence-building feedback is more durable than competitive motivation.",
];

export default function ArithmeTickCaseStudy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="arithmetick-page">
      <Container>
        <div className="case-study-shell">
          <div className="case-study-nav">
            <Link to="/" className="case-back-link">
              Back to portfolio
            </Link>
            <span className="case-study-tagline">
              Learning system and service design case study
            </span>
          </div>

          <section className="case-hero">
            <div className="case-kicker">ArithmeTick Case Study</div>
            <h1>
              Designing a learning system that builds math confidence through
              play
            </h1>
            <p>
              Designed to reduce early frustration and increase independent
              problem-solving in first-session play for primary school learners.
            </p>
          </section>

          <section className="role-note" aria-label="Role and ownership">
            <span className="role-note-label">Role & Ownership</span>
            <p>
              Led UX strategy, interaction design, and system design across the
              student experience and supporting dashboards.
            </p>
          </section>

          <section className="case-section">
            <h2>Problem</h2>
            <div className="problem-grid">
              {problemPoints.map((item) => (
                <article key={item.title} className="signal-card">
                  <span className="signal-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-section">
            <h2>Context & Constraints</h2>
            <div className="context-grid">
              {contextCards.map((item) => (
                <article key={item.label} className="info-card">
                  <span>{item.label}</span>
                  <p>{item.value}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-section">
            <h2>From Research to Design Decisions</h2>
            <div className="insight-stack">
              {researchRows.map((row) => (
                <article key={row.observation} className="insight-row">
                  <div>
                    <span className="insight-label">Observation</span>
                    <p>{row.observation}</p>
                  </div>
                  <div>
                    <span className="insight-label">Insight</span>
                    <p>{row.insight}</p>
                  </div>
                  <div>
                    <span className="insight-label">Design implication</span>
                    <p>{row.implication}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="case-section">
            <h2>User Journey</h2>
            <div className="journey-flow" aria-label="User journey">
              {["Login", "Diagnostic", "Play", "Feedback", "Reward"].map(
                (step, index, list) => (
                  <div key={step} className="journey-step">
                    <span>{step}</span>
                    {index < list.length - 1 && <i aria-hidden="true" />}
                  </div>
                ),
              )}
            </div>
          </section>

          <section className="case-section">
            <h2>Customer & Scenario</h2>
            <div className="scenario-layout">
              <article className="persona-card">
                <span className="persona-badge">Primary user</span>
                <h3>Amina, age 8</h3>
                <ul>
                  <li>Grade 3 student</li>
                  <li>Uses a shared family smartphone</li>
                  <li>Basic reading level</li>
                  <li>Plays at home after school</li>
                </ul>
                <div className="mini-columns">
                  <div>
                    <span>Needs</span>
                    <p>
                      Understand math without heavy reading and solve problems
                      independently.
                    </p>
                  </div>
                  <div>
                    <span>Challenges</span>
                    <p>
                      Gets frustrated when stuck and usually relies on adults
                      for support.
                    </p>
                  </div>
                </div>
              </article>

              <div className="scenario-stack">
                <article className="scenario-card">
                  <span className="scenario-label">
                    Scenario: First-Time Independent Play at Home
                  </span>
                  <p>
                    Amina logs in with a class code on a shared device,
                    completes a short diagnostic, and starts solving equation
                    puzzles at the right difficulty level. When she gets stuck,
                    the system first encourages a retry, then introduces a
                    visual strategy guide. She succeeds without adult help,
                    earns a reward, and keeps playing with more confidence.
                  </p>
                </article>

                <article className="scenario-card">
                  <span className="scenario-label">
                    Scenario: Teacher Monitoring Progress
                  </span>
                  <p>
                    A teacher checks the dashboard, identifies which learners
                    are struggling, and uses those signals to plan targeted
                    support during class time.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="case-section">
            <h2>System Diagram</h2>
            <figure className="diagram-frame">
              <img
                src="/arithmetick-system-diagram.png"
                alt="ArithmeTick ecosystem diagram showing the child interface, teacher and parent dashboards, learning engine, adaptive feedback loop, and curriculum content system."
                className="diagram-image"
              />
              <ul className="diagram-legend mt-3">
                <li>
                  <strong>Child:</strong> Inputs answers and receives adaptive
                  feedback
                </li>
                <li>
                  <strong>Learning Engine:</strong> Adjusts difficulty and
                  triggers guidance
                </li>
                <li>
                  <strong>Teacher Dashboard:</strong> Surfaces struggling
                  learners
                </li>
                <li>
                  <strong>Parent Dashboard:</strong> Shows progress trends
                </li>
              </ul>
            </figure>
          </section>

          <section className="case-section">
            <h2>Service Blueprint</h2>
            <figure className="diagram-frame">
              <div className="pdf-toolbar">
                <a
                  href="/service.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="pdf-tool-link"
                >
                  Open PDF
                </a>
              </div>
              <object
                data="/service.pdf"
                type="application/pdf"
                className="pdf-preview"
                aria-label="ArithmeTick service blueprint PDF preview"
              >
                <p>
                  PDF preview unavailable in this browser.{" "}
                  <a href="/service.pdf" target="_blank" rel="noreferrer">
                    Open the service blueprint PDF
                  </a>
                  .
                </p>
              </object>

              <figcaption>
                Service blueprint showing the learner journey, frontstage
                touchpoints, backstage logic, stakeholder support systems, and
                delivery constraints.
              </figcaption>
            </figure>
          </section>

          <section className="case-section">
            <h2>Design Principles</h2>
            <div className="decision-grid">
              <article className="info-card">
                <span>Reduce friction, not challenge</span>
                <p>Maintain cognitive effort while simplifying interaction.</p>
              </article>
              <article className="info-card">
                <span>Design for independence</span>
                <p>Enable children to progress without adult intervention.</p>
              </article>
              <article className="info-card">
                <span>Make progress visible</span>
                <p>Prioritize confidence signals over raw performance data.</p>
              </article>
            </div>
          </section>

          <section className="case-section">
            <h2>Key Design Decisions</h2>
            <div className="decision-grid">
              {designDecisions.map((item) => (
                <article key={item.title} className="info-card">
                  <span>{item.title}</span>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-section">
            <h2>Trade-offs</h2>
            <div className="info-card">
              <span>No competitive leaderboards</span>
              <p>
                Chosen to avoid anxiety and support mastery-based progression,
                prioritizing long-term confidence over short-term engagement
                spikes.
              </p>
            </div>
          </section>

          <section className="case-section">
            <h2>Multi-User System</h2>
            <div className="multi-user-grid">
              <article className="role-card">
                <span>Child</span>
                <p>
                  Gets level-appropriate play, guided recovery, and rewards for
                  persistence.
                </p>
              </article>
              <article className="role-card">
                <span>Teacher</span>
                <p>
                  Sees struggling learners quickly and uses signals to guide
                  in-class support.
                </p>
              </article>
              <article className="role-card">
                <span>Parent</span>
                <p>
                  Understands progress through visible trends and
                  confidence-building milestones.
                </p>
              </article>
            </div>
          </section>

          <section className="case-section">
            <h2>Results</h2>
            <div className="results-grid">
              {results.map((item) => (
                <article key={item.metric} className="result-card">
                  <strong>{item.metric}</strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-section">
            <h2>Learnings</h2>
            <div className="learning-list">
              {learnings.map((item) => (
                <article key={item} className="learning-item">
                  {item}
                </article>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
