import { useEffect } from "react";
import { Link } from "react-router-dom";

import SiteMenu from "../components/SiteMenu.jsx";
import Tuongee from "../components/Tuongee.jsx";
import { caseStudies } from "../data/caseStudies.js";
import { homeMenuLinks } from "../data/menu.js";
import { notFound, pageTitle } from "../data/site.js";

const MENU_LINKS = homeMenuLinks(false);

export default function NotFound() {
  useEffect(() => {
    document.title = pageTitle(notFound.title);
  }, []);

  return (
    <div className="cs-page cs-page--mint">
      <div className="case-top">
        <SiteMenu links={MENU_LINKS} fixed />
        <main className="case-top__intro">
          <h1>{notFound.title}</h1>
          <p className="case-top__lede">{notFound.lede}</p>
          <div className="not-found__links">
            <Link to="/" className="btn btn--primary">
              Go to the home page
            </Link>
            {caseStudies.map((study) => (
              <Link key={study.slug} to={`/projects/${study.slug}`} className="btn btn--soft">
                {study.name}
              </Link>
            ))}
          </div>
        </main>
      </div>
      <Tuongee location="not_found" compact tone="mint" />
    </div>
  );
}
