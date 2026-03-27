import { useEffect, useMemo, useRef, useState } from "react";

import Hero from "./components/Hero";
import TopNav from "./components/TopNav";
import Contact from "./components/Contact";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import { trackEvent } from "./lib/analytics.js";

export default function App() {
  const heroRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const experienceRef = useRef(null);

  const [active, setActive] = useState("hero");

  const sectionRefs = useMemo(
    () => ({
      hero: heroRef,
      projects: projectsRef,
      contact: contactRef,
      experience: experienceRef,
    }),
    [],
  );

  const goTo = (key, source = "app") => {
    const el = sectionRefs[key]?.current;
    if (!el) return;

    trackEvent("section_navigation", {
      section_name: key,
      navigation_source: source,
    });

    setActive(key);
    const y = el.getBoundingClientRect().top + window.scrollY - 56; // navbar height
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Track active section while scrolling (so animations reverse naturally)
  useEffect(() => {
    const els = [
      { id: "hero", el: heroRef.current },
      { id: "projects", el: projectsRef.current },
      { id: "contact", el: contactRef.current },
      { id: "experience", el: experienceRef.current },
    ].filter((x) => x.el);

    const io = new IntersectionObserver(
      (entries) => {
        // pick the entry with highest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.dataset?.section)
          setActive(visible.target.dataset.section);
      },
      { threshold: [0.2, 0.35, 0.5, 0.7] },
    );

    els.forEach(({ el }) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="app">
      <TopNav onGo={goTo} />

      <div ref={heroRef} data-section="hero">
        <Hero
          isActive={active === "hero"}
          onGoProjects={() => goTo("projects")}
        />
      </div>

      <div ref={experienceRef} data-section="experience">
        <Experience isActive={active === "experience"} />
      </div>

      <div ref={projectsRef} data-section="projects">
        <Projects isActive={active === "projects"} />
      </div>

      <div ref={contactRef} data-section="contact">
        <Contact isActive={active === "contact"} />
      </div>
    </div>
  );
}
