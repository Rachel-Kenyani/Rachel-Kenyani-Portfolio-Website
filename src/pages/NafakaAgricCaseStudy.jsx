import { useEffect } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

import "./NafakaAgricCaseStudy.scss";

const problemPoints = [
  {
    icon: "!",
    title: "Informal advice",
    text: "Farmers often rely on word of mouth and inconsistent recommendations.",
  },
  {
    icon: "≈",
    title: "Fragmented tools",
    text: "Agricultural information is spread across disconnected sources and formats.",
  },
  {
    icon: "?",
    title: "High decision risk",
    text: "Poor access to usable guidance increases uncertainty in planting and farm planning.",
  },
];

const contextCards = [
  {
    label: "Users",
    value:
      "Smallholder farmers with varying levels of digital literacy and strong dependence on farming income.",
  },
  {
    label: "Environment",
    value:
      "Rural and peri-urban contexts with shared or low-end phones and inconsistent internet access.",
  },
  {
    label: "Constraints",
    value:
      "Low literacy, limited time, and trust barriers around unfamiliar digital tools.",
  },
];

const researchRows = [
  {
    observation: "Farmers relied on neighbours and past experience for planning decisions.",
    insight: "Access to guidance was social but unreliable and hard to verify.",
    implication: "Structure agricultural knowledge into trusted, task-based guidance flows.",
  },
  {
    observation: "Complex agricultural information was difficult to interpret quickly.",
    insight: "Raw data alone does not help farmers act with confidence.",
    implication: "Translate data into clear recommendations and next steps rather than dense information views.",
  },
  {
    observation: "Mobile usage happened in low-resource, time-constrained contexts.",
    insight: "The interface needed to support fast comprehension with minimal friction.",
    implication: "Use visual-first layouts, simpler navigation, and low-bandwidth-friendly patterns.",
  },
];

const designDecisions = [
  {
    title: "Simplified information architecture",
    text: "Content was organized around farmer tasks such as crop planning and pest response, not technical data categories.",
  },
  {
    title: "Visual-first interaction",
    text: "The interface reduced text dependency through icons, structured cards, and simple decision paths.",
  },
  {
    title: "Action-oriented guidance",
    text: "Recommendations focused on what to do next rather than exposing raw agricultural data without interpretation.",
  },
];

const results = [
  {
    metric: "↑ Clarity",
    text: "Early validation suggested farmers could find relevant guidance more easily.",
  },
  {
    metric: "↓ Informal reliance",
    text: "The service reduced dependence on unstructured advice sources for decisions.",
  },
  {
    metric: "↑ Confidence",
    text: "Users felt better equipped to make planning and farming decisions.",
  },
];

const learnings = [
  "Access alone is not enough; information must be usable.",
  "Low-resource design demands intentional simplicity, not reduced value.",
  "Systems thinking matters when connecting farmers, services, and data.",
];

export default function NafakaAgricCaseStudy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="nafaka-page">
      <Container>
        <div className="nafaka-shell">
          <div className="nafaka-nav">
            <Link to="/" className="nafaka-back-link">
              Back to portfolio
            </Link>
            <span className="nafaka-tagline">
              Agriculture and service design case study
            </span>
          </div>

          <section className="nafaka-hero">
            <div className="nafaka-kicker">NafakaAgric Case Study</div>
            <h1>
              Designing a service that improves access to agricultural
              decision-making for smallholder farmers
            </h1>
            <p>
              Focused on translating fragmented agricultural knowledge into
              accessible, actionable guidance for low-resource farming contexts.
            </p>
          </section>

          <section className="nafaka-role" aria-label="Role and ownership">
            <span className="nafaka-role-label">Role & Ownership</span>
            <p>
              Led product design across UX strategy, information architecture,
              interaction design, and service-level thinking for the farmer
              experience.
            </p>
          </section>

          <section className="nafaka-section">
            <h2>Problem</h2>
            <div className="nafaka-problem-grid">
              {problemPoints.map((item) => (
                <article key={item.title} className="nafaka-signal-card">
                  <span className="nafaka-signal-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Context & Constraints</h2>
            <div className="nafaka-context-grid">
              {contextCards.map((item) => (
                <article key={item.label} className="nafaka-info-card">
                  <span>{item.label}</span>
                  <p>{item.value}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Research → Insights</h2>
            <div className="nafaka-insight-stack">
              {researchRows.map((row) => (
                <article key={row.observation} className="nafaka-insight-row">
                  <div>
                    <span className="nafaka-insight-label">Observation</span>
                    <p>{row.observation}</p>
                  </div>
                  <div>
                    <span className="nafaka-insight-label">Insight</span>
                    <p>{row.insight}</p>
                  </div>
                  <div>
                    <span className="nafaka-insight-label">
                      Design implication
                    </span>
                    <p>{row.implication}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Customer & Scenario</h2>
            <div className="nafaka-scenario-layout">
              <article className="nafaka-persona-card">
                <span className="nafaka-persona-badge">Primary user</span>
                <h3>John, smallholder farmer, age 42</h3>
                <ul>
                  <li>Owns a small farm</li>
                  <li>Uses a basic smartphone</li>
                  <li>Relies on farming as primary income</li>
                </ul>
                <div className="nafaka-mini-columns">
                  <div>
                    <span>Needs</span>
                    <p>
                      Clear, reliable guidance and easy-to-understand
                      recommendations for farm decisions.
                    </p>
                  </div>
                  <div>
                    <span>Challenges</span>
                    <p>
                      Agricultural information is scattered, inconsistent, and
                      difficult to interpret.
                    </p>
                  </div>
                </div>
              </article>

              <div className="nafaka-scenario-stack">
                <article className="nafaka-scenario-card">
                  <span className="nafaka-scenario-label">
                    Scenario: Making a Planting Decision
                  </span>
                  <p>
                    John needs to decide what crop to plant this season. Instead
                    of relying only on neighbours or past experience, he opens
                    NafakaAgric, selects a farming need such as crop planning,
                    and receives simplified, structured guidance that helps him
                    act with more confidence.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Service Flow</h2>
            <div className="nafaka-flow" aria-label="NafakaAgric service flow">
              {[
                "Access Platform",
                "Identify Need",
                "Receive Guidance",
                "Take Action",
              ].map((step, index, list) => (
                <div key={step} className="nafaka-flow-step">
                  <span>{step}</span>
                  {index < list.length - 1 && <i aria-hidden="true" />}
                </div>
              ))}
            </div>
          </section>

          <section className="nafaka-section">
            <h2>System Diagram</h2>
            <div className="nafaka-system-grid">
              <article className="nafaka-info-card">
                <span>Farmer</span>
                <p>Inputs queries and farm context, then receives recommendations and insights.</p>
              </article>
              <article className="nafaka-info-card nafaka-system-core">
                <span>NafakaAgric Platform</span>
                <p>
                  Processes user inputs, structures agricultural knowledge, and
                  delivers actionable guidance.
                </p>
              </article>
              <article className="nafaka-info-card">
                <span>Service Providers</span>
                <p>Agronomists and input suppliers contribute expertise and support services.</p>
              </article>
              <article className="nafaka-info-card nafaka-system-wide">
                <span>Data Sources</span>
                <p>
                  Weather data, market prices, and crop knowledge systems feed
                  the platform with relevant decision support.
                </p>
              </article>
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Design Principles</h2>
            <div className="nafaka-decision-grid">
              <article className="nafaka-info-card">
                <span>Design for low literacy</span>
                <p>Prioritize clarity through visuals and simple language.</p>
              </article>
              <article className="nafaka-info-card">
                <span>Reduce cognitive load</span>
                <p>Present only what is necessary for decision-making.</p>
              </article>
              <article className="nafaka-info-card">
                <span>Make insights actionable</span>
                <p>Translate information into clear next steps.</p>
              </article>
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Key Design Decisions</h2>
            <div className="nafaka-decision-grid">
              {designDecisions.map((item) => (
                <article key={item.title} className="nafaka-info-card">
                  <span>{item.title}</span>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Wireframes & Interaction Design</h2>
            <figure className="nafaka-diagram-frame">
              <div className="nafaka-pdf-toolbar">
                <a
                  href="/nafaka-wireframes.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="nafaka-pdf-link"
                >
                  Open PDF
                </a>
              </div>
              <object
                data="/nafaka-wireframes.pdf"
                type="application/pdf"
                className="nafaka-pdf-preview"
                aria-label="NafakaAgric wireframes PDF preview"
              >
                <p>
                  PDF preview unavailable in this browser.{" "}
                  <a href="/nafaka-wireframes.pdf" target="_blank" rel="noreferrer">
                    Open the NafakaAgric wireframes PDF
                  </a>
                  .
                </p>
              </object>
              <figcaption>
                Wireframes explored clear navigation paths, simplified decision
                flows, and a minimal interface designed to reduce overwhelm for
                first-time users.
              </figcaption>
            </figure>
          </section>

          <section className="nafaka-section">
            <h2>Multi-Stakeholder System</h2>
            <div className="nafaka-multi-grid">
              <article className="nafaka-role-card">
                <span>Farmer</span>
                <p>Accesses guidance and insights for real-world decision-making.</p>
              </article>
              <article className="nafaka-role-card">
                <span>Service Providers</span>
                <p>Contribute expertise, services, and knowledge into the ecosystem.</p>
              </article>
              <article className="nafaka-role-card">
                <span>Platform</span>
                <p>Bridges the gap between data, expertise, and farmer needs.</p>
              </article>
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Results</h2>
            <div className="nafaka-results-grid">
              {results.map((item) => (
                <article key={item.metric} className="nafaka-result-card">
                  <strong>{item.metric}</strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="nafaka-section">
            <h2>Learnings</h2>
            <div className="nafaka-learning-list">
              {learnings.map((item) => (
                <article key={item} className="nafaka-learning-item">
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
