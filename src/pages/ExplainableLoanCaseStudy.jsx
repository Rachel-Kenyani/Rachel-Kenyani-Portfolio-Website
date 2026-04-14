import { useEffect } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

import "./ExplainableLoanCaseStudy.scss";

const problemPoints = [
  {
    icon: "↗",
    title: "Mystery rejections",
    text: "Users get denied loans with no explanation or path forward.",
  },
  {
    icon: "⏳",
    title: "Repetitive friction",
    text: "KYC fatigue and repeated data entry after app reinstalls.",
  },
  {
    icon: "⬌",
    title: "App hopping",
    text: "Users try multiple apps in one session, creating no loyalty or data continuity.",
  },
];

const contextCards = [
  {
    label: "Users",
    value:
      "Micro and small business owners (MSMEs) in Africa: market traders, kiosk owners, and informal entrepreneurs.",
  },
  {
    label: "Environment",
    value:
      "Mobile-first, limited storage, high time pressure, and urgent financial need driving decisions.",
  },
  {
    label: "Constraints",
    value:
      "Low digital trust, limited understanding of credit logic, and high stakes decision-making under pressure.",
  },
];

const researchRows = [
  {
    observation:
      "Users applied during urgent financial needs with minutes to spare.",
    insight:
      "Long onboarding was a blocker; speed and clarity competed with thoroughness.",
    implication: "Reduce form fields and explain every permission upfront.",
  },
  {
    observation:
      "Users reinstalled apps and re-entered data, losing context each time.",
    insight:
      "No persistent identity system meant friction multiplied across app sessions.",
    implication:
      "Implement phone + PIN + biometric authentication to preserve user data.",
  },
  {
    observation:
      "When rejected, users blamed the app or assumed unfair treatment.",
    insight: "Lack of transparency in lending logic eroded platform trust.",
    implication:
      "Translate credit engine outputs into human-readable feedback with actionable next steps.",
  },
];

const designDecisions = [
  {
    title: "Smart KYC (Persistent Identity)",
    text: "Phone number + PIN + biometrics eliminates repeated onboarding and preserves user context across sessions.",
  },
  {
    title: "Visual Contract Summaries",
    text: "Replace legal jargon with scannable cards showing loan amount, repayment timeline, and total payable.",
  },
  {
    title: "Actionable Rejection System",
    text: "Explain why the user was rejected and provide specific, achievable steps to improve eligibility.",
  },
  {
    title: "Transparent Permissions",
    text: "Every permission request is explained—why it's needed and how it benefits the user's application.",
  },
  {
    title: "Real-Time Status Visibility",
    text: "Show progress during application processing to reduce anxiety and allow users to leave and return without losing data.",
  },
  {
    title: "Multi-Stakeholder Feedback Loop",
    text: "System connects user actions to lender logic, creating a bridge between credit decisions and user understanding.",
  },
];

const results = [
  {
    metric: "↓ KYC friction",
    text: "Persistent identity reduced repeat onboarding from 5+ fields to biometric verification on return.",
  },
  {
    metric: "↑ Clarity",
    text: "Early validation showed users understood loan terms and rejection reasons better than existing apps.",
  },
  {
    metric: "↓ App hopping",
    text: "Trust improvements and data persistence reduced users' need to try multiple platforms in one session.",
  },
];

const learnings = [
  "Transparency is a core trust mechanism in high-stakes financial decisions, not an optional feature.",
  "Speed and clarity matter more than completeness when users are under time pressure.",
  "Financial UX must align with real user mental models and urgency contexts, not system architecture.",
  "Persistent identity and cross-session memory are critical for repeated-use, high-friction services.",
  "Rejection feedback should be reframed as guidance, not judgment.",
];

export default function ExplainableLoanCaseStudy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="explainable-page">
      <Container>
        <div className="explainable-shell">
          <div className="explainable-nav">
            <Link to="/" className="explainable-back-link">
              ← Back to portfolio
            </Link>
            <span className="explainable-tagline">
              Fintech and service design case study
            </span>
          </div>

          <section className="explainable-hero">
            <div className="explainable-kicker">
              Explainable Loan App Case Study
            </div>
            <h1>
              Designing a transparent, trust-driven digital lending experience
              for small business owners
            </h1>
            <p>
              Reduced mystery rejections and onboarding friction by translating
              complex credit logic into actionable feedback and persistent,
              intelligent identity verification.
            </p>
          </section>

          <section className="explainable-role" aria-label="Role and ownership">
            <span className="explainable-role-label">Role & Ownership</span>
            <p>
              Led end-to-end product design: user research, information
              architecture, service flow design, interaction design, and
              prototyping.
            </p>
            <p>Tools: Figma, FigJam, Maze. Timeline: 12 weeks.</p>
          </section>

          <section className="explainable-section">
            <h2>The Problem</h2>
            <div className="explainable-problem-grid">
              {problemPoints.map((item) => (
                <article key={item.title} className="explainable-signal-card">
                  <span className="explainable-signal-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>Context & Constraints</h2>
            <div className="explainable-context-grid">
              {contextCards.map((item) => (
                <article key={item.label} className="explainable-info-card">
                  <span>{item.label}</span>
                  <p>{item.value}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>Research → Insights</h2>
            <div className="explainable-insight-stack">
              {researchRows.map((row) => (
                <article
                  key={row.observation}
                  className="explainable-insight-row"
                >
                  <div>
                    <span className="explainable-insight-label">
                      Observation
                    </span>
                    <p>{row.observation}</p>
                  </div>
                  <div>
                    <span className="explainable-insight-label">Insight</span>
                    <p>{row.insight}</p>
                  </div>
                  <div>
                    <span className="explainable-insight-label">
                      Design implication
                    </span>
                    <p>{row.implication}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>Customer & Scenario</h2>
            <div className="explainable-scenario-layout">
              <article className="explainable-persona-card">
                <span className="explainable-persona-badge">Primary user</span>
                <h3>Grace Kalahi, vegetable seller</h3>
                <ul>
                  <li>Age 34, runs market stall in Gikomba</li>
                  <li>Uses M-Pesa and WhatsApp for business</li>
                  <li>Mid-range Android phone</li>
                  <li>Applies for loans under urgent conditions</li>
                </ul>
                <div className="explainable-mini-columns">
                  <div>
                    <span>Needs</span>
                    <p>
                      Quick access to funds with clear terms and transparent
                      decision logic.
                    </p>
                  </div>
                  <div>
                    <span>Pain Points</span>
                    <p>
                      Feels misled by hidden fees, rejected without explanation,
                      and forced to re-enter data repeatedly.
                    </p>
                  </div>
                </div>
              </article>

              <div className="explainable-scenario-stack">
                <article className="explainable-scenario-card">
                  <span className="explainable-scenario-label">
                    Current behavior (friction baseline)
                  </span>
                  <p>
                    Grace needs inventory money. She downloads a loan app, fills
                    long forms, waits 2–15 minutes, gets rejected without
                    explanation. She repeats this across multiple apps, losing
                    time and trust with each attempt.
                  </p>
                </article>

                <article className="explainable-scenario-card">
                  <span className="explainable-scenario-label">
                    With redesigned experience
                  </span>
                  <p>
                    Grace uses biometrics to verify identity instantly (no
                    re-entry). She sees a clear contract summary before
                    submitting. If rejected, she receives specific feedback
                    (e.g., "low transaction history") and actionable
                    improvements to try again within a week.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="explainable-section">
            <h2>Service Flow</h2>
            <div
              className="explainable-flow"
              aria-label="Loan application flow"
            >
              {[
                "Open app",
                "Identify & verify",
                "Apply for loan",
                "Wait (visible progress)",
                "Outcome (approval or guided rejection)",
              ].map((step, index, list) => (
                <div key={step} className="explainable-flow-step">
                  <span>{step}</span>
                  {index < list.length - 1 && <i aria-hidden="true" />}
                </div>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>System Diagram</h2>
            <div className="explainable-system-grid">
              <article className="explainable-info-card">
                <span>User (Grace)</span>
                <p>
                  Applies for loan, submits data, receives feedback and
                  approval/rejection with transparent reasoning.
                </p>
              </article>
              <article className="explainable-info-card explainable-system-core">
                <span>Loan App (Interface Layer)</span>
                <p>
                  Manages identity verification, contract clarity, permission
                  transparency, and real-time status visibility.
                </p>
              </article>
              <article className="explainable-info-card">
                <span>Credit Decision Engine</span>
                <p>
                  Evaluates SMS data, transaction history, and behavioral
                  signals to make approval decisions.
                </p>
              </article>
              <article className="explainable-info-card explainable-system-wide">
                <span>Feedback Loop</span>
                <p>
                  System translates credit logic into human-readable outcomes
                  and improvement pathways.
                </p>
              </article>
            </div>
          </section>

          <section className="explainable-section">
            <h2>Key Design Solutions</h2>
            <div className="explainable-solution-grid">
              {designDecisions.map((item) => (
                <article key={item.title} className="explainable-solution-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>Multi-Stakeholder System</h2>
            <div className="explainable-multi-grid">
              <article className="explainable-role-card">
                <span>Small Business Owner (User)</span>
                <p>
                  Applies, receives feedback, and improves eligibility over
                  time.
                </p>
              </article>
              <article className="explainable-role-card">
                <span>Lender / Credit System</span>
                <p>
                  Evaluates risk and provides transparent decision logic that
                  users can understand.
                </p>
              </article>
              <article className="explainable-role-card">
                <span>Platform</span>
                <p>
                  Bridges user understanding with algorithmic decisions, making
                  lending feel fair and explainable.
                </p>
              </article>
            </div>
          </section>

          <section className="explainable-section">
            <h2>Results (Qualitative Validation)</h2>
            <div className="explainable-results-grid">
              {results.map((item) => (
                <article key={item.metric} className="explainable-result-card">
                  <strong>{item.metric}</strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>Key Learnings</h2>
            <div className="explainable-learning-list">
              {learnings.map((item) => (
                <article key={item} className="explainable-learning-item">
                  {item}
                </article>
              ))}
            </div>
          </section>

          <section className="explainable-section">
            <h2>Next Steps</h2>
            <div className="explainable-next-steps">
              <article className="explainable-step-card">
                <span>
                  1. Integrate personalized credit improvement pathways
                </span>
                <p>
                  Build machine-learning driven recommendations that guide users
                  toward eligibility improvements.
                </p>
              </article>
              <article className="explainable-step-card">
                <span>2. Test impact on loan approval rates</span>
                <p>
                  Run A/B tests to validate that transparency increases trust
                  and application completion.
                </p>
              </article>
              <article className="explainable-step-card">
                <span>3. Expand to multi-loan comparison features</span>
                <p>
                  Help users compare terms across lenders while maintaining
                  transparency and reducing app hopping.
                </p>
              </article>
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
