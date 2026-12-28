import { useEffect } from "react";

import { AnalyticsChoice } from "../components/ConsentPrompt.jsx";
import SiteMenu from "../components/SiteMenu.jsx";
import { EMAIL } from "../components/soft.jsx";
import Tuongee from "../components/Tuongee.jsx";
import { homeMenuLinks } from "../data/menu.js";
import { privacy } from "../data/privacy.js";
import { pageTitle } from "../data/site.js";

const MENU_LINKS = homeMenuLinks(false);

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
          <h1>{privacy.title}</h1>
          <p className="case-top__lede">{privacy.lede}</p>
          <p className="policy__date">Last updated {privacy.updated}</p>
        </div>
      </header>
      <main id="policy" className="policy">
        {privacy.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.analyticsChoice && <AnalyticsChoice />}
            {section.links && (
              <ul>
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
          </section>
        ))}
        <section>
          <h2>Contact</h2>
          <p>
            Rachel Kenyani, Nairobi, Kenya. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </section>
      </main>
      <Tuongee location="privacy" compact tone="mint" />
    </div>
  );
}
