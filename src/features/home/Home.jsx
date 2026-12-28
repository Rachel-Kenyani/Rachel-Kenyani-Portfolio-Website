import { useEffect } from "react";

import CaseContents from "../../components/CaseContents.jsx";
import Cursor from "../../components/Cursor.jsx";
import Experience from "../../components/Experience.jsx";
import ProjectCard from "../../components/ProjectCard.jsx";
import SiteMenu from "../../components/SiteMenu.jsx";
import TestimonialDeck from "../../components/TestimonialDeck.jsx";
import Tuongee from "../../components/Tuongee.jsx";
import { Reveal } from "../../components/soft.jsx";
import { homeMenuLinks } from "../../data/menu.js";
import { HOME_TITLE } from "../../data/site.js";
import { testimonials } from "../../data/testimonials.js";
import { useSectionHash } from "../../lib/useSectionHash.js";
import About from "./About.jsx";
import Approach from "./Approach.jsx";
import Hero from "./Hero.jsx";
import Services from "./Services.jsx";
import Tools from "./Tools.jsx";
import { PROJECTS } from "./projects.js";
import { useSceneScroll } from "./useSceneScroll.js";
import "./styles/index.css";

const MENU_LINKS = homeMenuLinks(true);

/** Every home section, for the "On this page" sidebar. */
const HOME_CONTENTS = [
  { id: "about", label: "About me" },
  { id: "work", label: "Selected work" },
  { id: "experience", label: "Where I've worked" },
  { id: "approach", label: "How I design" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Tools" },
  { id: "testimonials", label: "Testimonials" },
];

export default function Home() {
  useSceneScroll();
  useSectionHash();

  useEffect(() => {
    document.title = HOME_TITLE;
    // Jump straight to a linked section (e.g. /#work), then again once fonts settle the layout
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      document.fonts?.ready.then(() => target.scrollIntoView({ behavior: "instant", block: "start" }));
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Cursor />

      <div className="home-bg" aria-hidden="true" />
      <SiteMenu links={MENU_LINKS} fixed />
      <Hero />

      <CaseContents items={HOME_CONTENTS} />
      <main className="home">
        <About />

        <section
          id="work"
          data-scene="sand"
          className="work2"
          aria-labelledby="work-title"
        >
          <Reveal className="section-head">
            <h2 id="work-title">Selected Work</h2>
            <p>
              Explore my latest products, which I took from first research
              and design through to the live app.
            </p>
          </Reveal>
          <div className="work2__grid">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.key} project={project} />
            ))}
          </div>
        </section>

        <section
          id="experience"
          data-scene="cream"
          className="xp"
          aria-labelledby="xp-title"
        >
          <Reveal className="section-head xp__head">
            <h2 id="xp-title">Where I've worked</h2>
            <p>
              Five roles across EdTech and SaaS, from games for early learners
              to production web and mobile code.
            </p>
          </Reveal>
          <Experience />
        </section>

        <Approach />

        <Services />

        <Tools />

        <section
          id="testimonials"
          data-scene="cream"
          className="words"
          aria-labelledby="testimonials-title"
        >
          <Reveal className="section-head">
            <h2 id="testimonials-title">Testimonials</h2>
            <p>Kind words from the people I've designed and built with. No bribes were involved.</p>
          </Reveal>
          <Reveal>
            <TestimonialDeck items={testimonials} />
          </Reveal>
        </section>
      </main>

      <div className="home-foot" data-scene="foot">
        <Tuongee />
      </div>
    </>
  );
}
