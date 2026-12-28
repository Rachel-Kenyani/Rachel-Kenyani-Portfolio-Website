import { useEffect } from "react";

import CaseIcon from "../components/CaseIcons.jsx";
import { AnalyticsChoice } from "../components/ConsentPrompt.jsx";
import SiteMenu from "../components/SiteMenu.jsx";
import { EMAIL } from "../components/soft.jsx";
import Tuongee from "../components/Tuongee.jsx";
import { homeMenuLinks } from "../data/menu.js";
import { privacy } from "../data/privacy.js";
import { pageTitle } from "../data/site.js";
import "../styles/privacy.css";

const MENU_LINKS = homeMenuLinks(false);
const PANELS = privacy.sections.filter(({ tone }) => tone);
const MORE = privacy.sections.filter(({ tone }) => !tone);

function PolicySection({ title, icon, tone, children }) {
  return (
    <section className={`policy__section${tone ? ` policy__section--${tone}` : ""}`}>
      <CaseIcon name={icon} />
      <h2>{title}</h2>
      <div className="policy__text">{children}</div>
    </section>
  );
}

function PolicyBody({ section }) {
  return (
    <>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.analyticsChoice && <AnalyticsChoice />}
      {section.links && (
        <ul className="policy__links">
          {section.links.map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Privacy() {
  useEffect(() => {
    document.title = pageTitle(privacy.title);
  }, []);

  return (
    <div className="cs-page cs-page--mint">
      <a className="skip-link" href="#policy">
        Skip to the privacy policy
      </a>
      <header className="case-top policy-top">
        <SiteMenu links={MENU_LINKS} fixed />
        <div className="case-top__intro">
          <h1>
            {privacy.tagline} <span className="case-top__accent">{privacy.accent}</span>
          </h1>
          <p className="case-top__lede">{privacy.lede}</p>
          <p className="policy__date">Last updated {privacy.updated}</p>
        </div>
      </header>
      <main id="policy" className="policy">
        <ul className="policy__glance" aria-label="The short version">
          {privacy.glance.map(({ icon, title, text }) => (
            <li key={title}>
              <CaseIcon name={icon} />
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <div className="policy__panels">
          {PANELS.map((section) => (
            <PolicySection key={section.title} {...section}>
              <PolicyBody section={section} />
            </PolicySection>
          ))}
        </div>
        <div className="policy__more">
          {MORE.map((section) => (
            <PolicySection key={section.title} {...section}>
              <PolicyBody section={section} />
            </PolicySection>
          ))}
          <PolicySection title="Contact" icon="home">
            <p>
              Rachel Kenyani, Nairobi, Kenya. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </PolicySection>
        </div>
      </main>
      <Tuongee location="privacy" compact tone="mint" />
    </div>
  );
}
