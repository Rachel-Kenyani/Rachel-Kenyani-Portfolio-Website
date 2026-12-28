import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useReducedMotion } from "./lib/motion.js";
import { useSectionHash } from "./lib/useSectionHash.js";

import Cursor from "./components/Cursor.jsx";
import Marquee from "./components/Marquee.jsx";
import Experience from "./components/Experience.jsx";
import Tuongee from "./components/Tuongee.jsx";
import SiteMenu from "./components/SiteMenu.jsx";
import {
  AccessIcon,
  BuildIcon,
  FrameIcon,
  IterateIcon,
  ResearchIcon,
  SystemIcon,
} from "./components/ApproachIcons.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { Kiondo, Reveal } from "./components/soft.jsx";
import { HOME_TITLE } from "./data/site.js";
import { testimonials } from "./data/testimonials.js";
import TestimonialDeck from "./components/TestimonialDeck.jsx";
import JourneyRope from "./components/JourneyRope.jsx";
import { homeMenuLinks } from "./data/menu.js";
import { CaseContents } from "./components/CaseResearch.jsx";

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const mood = (file) => `/media/mood/${file}`;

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

const MATS = [
  { src: mood("kiondo-basket.webp"), ratio: "435 / 438", side: "left", drift: -90 },
  { src: mood("mat-orange.webp"), ratio: "600 / 618", side: "right", drift: 90 },
];

const NUMBERS = [
  { value: "3+", label: "years designing and building products" },
  { value: "10+", label: "projects delivered" },
  { value: "4", label: "industries, from EdTech to sustainability" },
];

/** Skills in the About ticker: the full range, not one discipline. */
const SKILL_WORDS = [
  "Product Design",
  "UX Research",
  "Design Systems",
  "Prototyping",
  "Web & Mobile Development",
  "Accessibility",
];

const INDUSTRIES = ["EdTech", "SaaS", "Sustainability", "Nonprofit"];

/** What I offer. icon is a 24×24 line-icon path drawn in burgundy on each card. */
const SERVICES = [
  {
    name: "Product design for web and mobile",
    text: "End-to-end flows and polished screens, from first sketch to a developer-ready Figma file.",
    icon: "M4 5h11v14H4zM17 8h3v11h-3M7 16h5",
  },
  {
    name: "UX research and usability testing",
    text: "Interviews, Maze tests and analytics that show what users actually need, not what we assume.",
    icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4M8 11h6",
  },
  {
    name: "Design systems and tokens",
    text: "Reusable components and tokens that keep every screen consistent and speed up the next one.",
    icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  },
  {
    name: "Prototyping",
    text: "Clickable prototypes with real motion, so ideas get tested before anyone writes code.",
    icon: "M5 4l12 7-5 1.5L9.5 18z M13 13l5 5",
  },
  {
    name: "Web and mobile development",
    text: "I build what I design, from accessible interfaces in React and React Native to the APIs and data behind them.",
    icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  },
  {
    name: "Accessibility reviews",
    text: "WCAG audits with a clear, prioritised fix list your developers can act on.",
    icon: "M12 3a1.6 1.6 0 1 1 0 3.2A1.6 1.6 0 0 1 12 3zM5 8l7 1.5L19 8M12 9.5V14l-3 6M12 14l3 6",
  },
];

/** Tools in the order a project meets them. mark/bg/fg draw each tool's monogram tile. */
const TOOLS = [
  {
    group: "Plan",
    text: "Research, stories and the shape of the product.",
    items: [
      {
        name: "Jira",
        logo: "/media/tools/jira.webp",
        mark: "J",
        bg: "#2684FF",
        fg: "#fff",
      },
      {
        name: "Maze",
        logo: "/media/tools/maze.svg",
        mark: "Mz",
        bg: "#0a0a23",
        fg: "#fff",
      },
      {
        name: "Google Analytics",
        logo: "/media/tools/google-analytics.webp",
        mark: "GA",
        bg: "#F9AB00",
        fg: "#3c2a00",
      },
      {
        name: "Claude Code",
        logo: "/media/tools/claude.webp",
        mark: "CC",
        bg: "#D97757",
        fg: "#fff",
      },
      {
        name: "FigJam",
        logo: "/media/tools/figma.webp",
        mark: "FJ",
        bg: "#9747FF",
        fg: "#fff",
      },
      {
        name: "Google Docs",
        logo: "/media/tools/google-docs.webp",
        mark: "D",
        bg: "#4285F4",
        fg: "#fff",
      },
    ],
  },
  {
    group: "Design",
    text: "Wireframes to design systems, and the visuals and motion around them.",
    items: [
      {
        name: "Figma",
        logo: "/media/tools/figma.webp",
        mark: "F",
        bg: "#1e1e1e",
        fg: "#fff",
      },
      { name: "Photoshop", mark: "Ps", bg: "#001E36", fg: "#31A8FF" },
      { name: "Illustrator", mark: "Ai", bg: "#330000", fg: "#FF9A00" },
      {
        name: "Stitch",
        logo: "/media/tools/stitch.webp",
        mark: "St",
        bg: "#1a73e8",
        fg: "#fff",
      },
      {
        name: "Lottie",
        logo: "/media/tools/lottie.webp",
        mark: "L",
        bg: "#00DDB3",
        fg: "#003b30",
      },
      {
        name: "Rotato",
        logo: "/media/tools/rotato.webp",
        mark: "R",
        bg: "#111",
        fg: "#fff",
      },
    ],
  },
  {
    group: "Build",
    text: "Web and mobile code from the interface to the data, plus no-code sites.",
    items: [
      {
        name: "React",
        logo: "/media/tools/react.webp",
        mark: "Re",
        bg: "#20232a",
        fg: "#61DAFB",
      },
      {
        name: "React Native",
        logo: "/media/tools/react.webp",
        mark: "RN",
        bg: "#20232a",
        fg: "#61DAFB",
      },
      {
        name: "TypeScript",
        logo: "/media/tools/typescript.webp",
        mark: "TS",
        bg: "#3178C6",
        fg: "#fff",
      },
      {
        name: "Next.js",
        logo: "/media/tools/nextjs.webp",
        mark: "N",
        bg: "#000",
        fg: "#fff",
      },
      {
        name: "Tailwind",
        logo: "/media/tools/tailwind.webp",
        mark: "Tw",
        bg: "#0F172A",
        fg: "#38BDF8",
      },
      {
        name: "Laravel PHP",
        logo: "/media/tools/laravel.webp",
        mark: "L",
        bg: "#FF2D20",
        fg: "#fff",
      },
      {
        name: "Supabase",
        logo: "/media/tools/supabase.webp",
        mark: "Sb",
        bg: "#1c1c1c",
        fg: "#3ECF8E",
      },
      {
        name: "Git",
        logo: "/media/tools/git.webp",
        mark: "G",
        bg: "#F05032",
        fg: "#fff",
      },
      {
        name: "Webflow",
        logo: "/media/tools/webflow.webp",
        mark: "W",
        bg: "#146EF5",
        fg: "#fff",
      },
      {
        name: "Wix Studio",
        logo: "/media/tools/wix-studio.webp",
        mark: "Wx",
        bg: "#000",
        fg: "#fff",
      },
    ],
  },
];


const HOW_I_WORK = [
  {
    title: "Frame the problem",
    Icon: FrameIcon,
    text: "I start with the people, the context they work in and the business goal, so we agree on what success looks like before anything gets designed.",
  },
  {
    title: "Research with real users",
    Icon: ResearchIcon,
    text: "Interviews, observation and quick usability tests with the people who will actually use the product, wherever they use it.",
  },
  {
    title: "Design the whole system",
    Icon: SystemIcon,
    text: "Complete flows, including empty states, errors and edge cases, built on shared components and a design system that keeps the product consistent as it grows.",
  },
  {
    title: "Build with engineering",
    Icon: BuildIcon,
    text: "I weigh trade-offs early, hand over specs and working components, and can build features myself across the frontend and backend.",
  },
  {
    title: "Measure and iterate",
    Icon: IterateIcon,
    text: "After launch I check usage data and feedback against the goal we set, and use it to decide what to improve next.",
  },
];

const PROJECTS = [
  {
    name: "ArithmeTick",
    href: "/projects/arithmetick",
    key: "arithmetick",
    tone: "green",
    category: "Mobile app · EdTech",
    summary:
      "A Kenyan CBC maths app for children aged 6 to 10, which I designed and built in React Native.",
    // cover: "/media/arithmetick/cover.webp",
    // video: "/media/arithmetick/reel.mp4",
    live: "https://arithmetick.rachelkenyani.com",
    status: "In closed testing on Google Play",
    role: "Sole designer and mobile developer",
    focus:
      "Offline-first Kenyan CBC maths for ages 6 to 10, physical co-play with bottle caps and fingers, Kenya Data Protection Act 2019 privacy choices, and Brijo the Owl in React Native and Expo",
    outcome: "Closed testing on Google Play with 12 testers",
    screens: [
      {
        src: "/media/arithmetick/profiles.webp",
        alt: "ArithmeTick's child profile picker",
        label: "profiles",
      },
      {
        src: "/media/arithmetick/map.webp",
        alt: "ArithmeTick's level map",
        label: "level map",
      },
      {
        src: "/media/arithmetick/level.webp",
        alt: "Brijo the owl reading a word problem",
        label: "word problem",
      },
    ],
  },
  {
    name: "Quiz Night Drama",
    href: "/projects/quiz-night-drama",
    key: "quiz-night-drama",
    tone: "pink",
    category: "Web app · Trivia",
    summary:
      "A quiz platform with host, team and venue views, now live with a Kenyan quiz club.",
    // cover: "/media/quiz-night-drama/cover.webp",
    // video: "/media/quiz-night-drama/reel.mp4",
    live: "https://quiz-night-drama.vercel.app/login",
    status: "Live with a Kenyan quiz club",
    role: "Sole designer and developer",
    focus:
      "Live multi-screen quiz platform across host, team and venue views, built for noisy rooms",
    outcome: "Live with a Kenyan quiz club, built in 7 weeks",
    device: "laptop",
    screens: [
      {
        src: "/media/quiz-night-drama/host-setup.webp",
        alt: "The host setting up a quiz night",
        label: "host setup",
      },
      {
        src: "/media/quiz-night-drama/screen-question.webp",
        alt: "A question on the venue screen",
        label: "venue question",
      },
      {
        src: "/media/quiz-night-drama/screen-drumroll.webp",
        alt: "The drumroll before an answer is revealed on the venue screen",
        label: "drumroll",
      },
    ],
  },
];

const HEADLINE = "Karibu sana.";
const HEADLINE_COLOURS = ["#F2B8C6", "#F08A5D", "#F6DCC0", "#FBF3EA"];

/**
 * "Karibu sana." flips through colours like a split-flap board: each letter scrolls up and out
 * while the same letter in the next colour scrolls up from below, one letter after another.
 */
function Headline({ still }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (still || index === HEADLINE_COLOURS.length - 1) {
      return undefined;
    }
    const id = setTimeout(() => setIndex(index + 1), 2800);
    return () => clearTimeout(id);
  }, [still, index]);

  const colour = HEADLINE_COLOURS[index];

  return (
    <div className="slots" aria-hidden="true">
      {HEADLINE.split("").map((letter, i) => (
        <span key={i} className="slot">
          <AnimatePresence initial={false} mode="popLayout">
            <MotionSpan
              key={index}
              className="slot__letter"
              style={{ color: colour }}
              initial={{ y: "130%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-130%" }}
              transition={{
                duration: 0.6,
                delay: i * 0.04,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </MotionSpan>
          </AnimatePresence>
        </span>
      ))}
    </div>
  );
}

/** A woven mat in a hero corner: slow ambient spin and scroll parallax. */
/**
 * A woven mat in a hero corner. It belongs to the welcome only: once the intro
 * text arrives (`settled`) it slides off-screen and fades out, leaving the
 * intro to the words and the marquee.
 */
function Mat({ mat, progress, reduce, settled }) {
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : mat.drift]);
  const outward = mat.side === "left" ? "-110%" : "110%";
  return (
    <MotionDiv
      className={`mat mat--${mat.side} ${settled ? "mat--settled" : ""}`}
      style={{ y }}
      aria-hidden="true"
    >
      <MotionDiv
        initial={false}
        animate={
          settled
            ? { x: reduce ? 0 : outward, opacity: 0 }
            : { x: 0, opacity: 1 }
        }
        transition={{ duration: reduce ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* A background, not an <img>, so Safari Reader leaves the decoration out. */}
        <span
          className={`mat__img mat__img--${mat.side}`}
          style={{ backgroundImage: `url("${mat.src}")`, aspectRatio: mat.ratio }}
        />
      </MotionDiv>
    </MotionDiv>
  );
}

/** Keeps one fixed background for the whole page: its colour follows the section in the middle of the screen, and each section's content fades in and out over it. */
function useSceneScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const scenes = [...document.querySelectorAll("[data-scene]")];
    const fading = [
      ...document.querySelectorAll(
        ".home > section, .marquee, .home-foot > .tuongee",
      ),
    ];
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.55;
      const active = scenes.find((el) => {
        const box = el.getBoundingClientRect();
        return box.top <= middle && box.bottom > middle;
      });
      if (active) {
        root.dataset.scene = active.dataset.scene;
      }
      // Each section's content is fully visible only while the switch line is inside it, and fades
      // as the line nears its edge, so text never lingers on the next section's background colour.
      const edge = window.innerHeight * 0.16;
      for (const el of fading) {
        const scene = el.closest("[data-scene]") ?? el;
        const box = scene.getBoundingClientRect();
        const inside = Math.min(middle - box.top, box.bottom - middle);
        el.style.opacity = String(Math.max(0, Math.min(1, inside / edge)));
      }
    };
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.scene;
    };
  }, []);
}

function Home() {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const journeyRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  useSceneScroll();
  // The hero fades while it un-pins, so the shared background shows through as About fades in.
  const stageOpacity = useTransform(heroProgress, (v) =>
    Math.min(1, Math.max(0, (0.8 - v) / 0.2)),
  );
  // Welcome shows briefly on arrival, then the intro takes over on its own
  // (sooner if the visitor starts scrolling), so nobody has to scroll to learn whose site this is.
  const [showIntro, setShowIntro] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(true), reduce ? 900 : 1600);
    const onScroll = () => {
      if (window.scrollY > 8) setShowIntro(true);
    };
    // At the very top, trying to scroll further up brings the welcome back;
    // scrolling down from it returns to the intro.
    const atTop = () => window.scrollY <= 8;
    const onWheel = (event) => {
      if (!atTop()) return;
      if (event.deltaY < -4) setShowIntro(false);
      else if (event.deltaY > 4) setShowIntro(true);
    };
    let touchY = null;
    const onTouchStart = (event) => {
      touchY = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event) => {
      const y = event.touches[0]?.clientY;
      if (touchY === null || y === undefined || !atTop()) return;
      if (y - touchY > 40) setShowIntro(false);
      else if (touchY - y > 40) setShowIntro(true);
    };
    const onKey = (event) => {
      if (!atTop() || event.target.closest?.("input, textarea, dialog")) return;
      if (["ArrowUp", "PageUp", "Home"].includes(event.key)) setShowIntro(false);
      else if (["ArrowDown", "PageDown", " "].includes(event.key)) setShowIntro(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce]);
  const swap = { duration: reduce ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] };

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
      <header id="top" className="karibu" ref={heroRef} data-scene="hero">
        <h1 className="visually-hidden">Rachel Kenyani, Product Designer and Software Developer</h1>
        <MotionDiv className="karibu__stage" style={{ opacity: stageOpacity }}>
          {MATS.map((mat) => (
            <Mat
              key={mat.side}
              mat={mat}
              progress={heroProgress}
              reduce={reduce}
              settled={showIntro}
            />
          ))}

          <div className="karibu__panels">
            <MotionDiv
              className="karibu__panel"
              initial={false}
              animate={
                showIntro
                  ? { opacity: 0, y: reduce ? 0 : -60 }
                  : { opacity: 1, y: 0 }
              }
              transition={swap}
              aria-hidden={showIntro}
            >
              <MotionDiv
                className="karibu__words"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Headline still={reduce || showIntro} />
                <p className="karibu__sub">Karibu Sana — welcome to my portfolio.</p>
              </MotionDiv>
            </MotionDiv>
            <MotionDiv
              className="karibu__panel"
              initial={false}
              animate={
                showIntro
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: reduce ? 0 : 60 }
              }
              transition={{ ...swap, delay: showIntro && !reduce ? 0.15 : 0 }}
            >
              <div className="karibu__words karibu__words--intro">
                <p className="karibu__intro">
                  <strong>
                    I'm Rachel Kenyani, a Product Designer and Software
                    Developer from Nairobi.
                  </strong>{" "}
                  For 3+ years I've designed and built web and mobile products
                  for EdTech, SaaS, sustainability and nonprofit teams, carrying
                  each one from first research to production.
                </p>
                <div className="karibu__cta">
                  <button
                    type="button"
                    className="karibu__replay"
                    tabIndex={showIntro ? 0 : -1}
                    onClick={() => setShowIntro(false)}
                  >
                    <span aria-hidden="true">↑</span> Back to the welcome
                  </button>
                </div>
              </div>
            </MotionDiv>
          </div>
        </MotionDiv>
      </header>

      <CaseContents items={HOME_CONTENTS} />
      <main className="home">
        <section
          id="about"
          data-scene="pink"
          className="about"
          aria-labelledby="about-title"
        >
          <div className="about__portrait">
            <span
              className="about__mat"
              style={{ backgroundImage: `url("${mood("kiondo-basket.webp")}")` }}
              aria-hidden="true"
            />
            <img
              src="/media/rachel.webp"
              alt="Rachel Kenyani"
              width="850"
              height="850"
            />
          </div>
          <Reveal className="about__text">
            <h2 id="about-title">About me</h2>
            <p className="about__lead">
              I'm a designer with a developer's mind. I design around people,
              then build what I design, so what I hand over actually works.
            </p>
            <p>
              I found my way into tech through a software development bootcamp.
              I went in to learn to code, and my creative side kept pulling me
              towards how things looked and felt to use. Instead of choosing one,
              I kept both, and I have grown them side by side ever since.
            </p>
            <p>
              Working across both changes how I design. I know what a screen
              costs to build before I hand it over, I prototype in real code when
              a static mockup can't answer the question, and I can sit with
              engineers and talk through the trade-offs in their terms.
            </p>
            <p>
              Before all of this I was a seamstress, drafting patterns and
              sewing garments to precise measurements. I still think like one:
              sound structure, care at the seams where parts meet, and pieces
              cut to be reused.
            </p>
            <dl className="numbers numbers--tape">
              {NUMBERS.map((item) => (
                <div key={item.label}>
                  <dt>{item.value}</dt>
                  <dd>{item.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="industries">
            <h3 className="industries__label">Industries I have worked for</h3>
            <ul className="industries__list">
              {INDUSTRIES.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </Reveal>
        </section>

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

        <section
          id="approach"
          data-scene="green"
          className="approach"
          aria-labelledby="approach-title"
        >
          <Reveal className="section-head">
            <h2 id="approach-title">How I design</h2>
            <p>
              The same approach runs through every product I work on, whatever
              the industry: understand the problem, design the whole system,
              build it with engineering and learn from how it is used.
            </p>
          </Reveal>
          <div className="journey" ref={journeyRef}>
            <JourneyRope containerRef={journeyRef} />
          <ol className="thread">
            {HOW_I_WORK.map((step, index) => {
              const StepIcon = step.Icon;
              return (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={index * 0.08}
                  className="thread__step card-host"
                >
                  <span className="thread__art">
                    <StepIcon />
                    <span className="thread__num">{index + 1}</span>
                  </span>
                  <div className="thread__card card card--accent">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
          </div>
          <Reveal className="thread__through">
            <span className="thread__art thread__art--small">
              <AccessIcon />
            </span>
            <div>
              <h3>Accessibility runs through every step</h3>
              <p>
                I design so people can use a product however they see, hear or
                move, and whatever device or connection they have. It shapes my
                colours, type, layouts and the code underneath.
              </p>
              <button
                type="button"
                className="thread__try"
                onClick={() => window.dispatchEvent(new Event("a11y:open"))}
              >
                Try the accessibility settings on this site
              </button>
            </div>
          </Reveal>
        </section>

        <section
          id="services"
          data-scene="pink"
          className="services-section"
          aria-labelledby="services-title"
        >
          <Reveal className="section-head stack__head">
            <h2 id="services-title">Services</h2>
            <p>Where I fit in a team, from the first question to the shipped screen.</p>
          </Reveal>
          <Reveal className="services">
            <ul className="services__list">
              {SERVICES.map((service, index) => (
                <li
                  key={service.name}
                  className="services__item card card--flood"
                  style={{ "--i": index }}
                >
                  <span className="card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <svg
                    className="services__icon card__icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d={service.icon} />
                  </svg>
                  <h4 className="services__name">{service.name}</h4>
                  <p className="services__text">{service.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Marquee className="section-ticker" words={SKILL_WORDS} />
        </section>

        <section
          id="skills"
          data-scene="green"
          className="skills"
          aria-labelledby="skills-title"
        >
          <Reveal className="section-head stack__head">
            <h2 id="skills-title">Tools</h2>
            <p>
              The tools I use every week, in the order a project meets them.
            </p>
          </Reveal>
          <div className="stack">
            {TOOLS.map((tools, index) => (
              <Reveal
                key={tools.group}
                className="stack__panel"
                delay={index * 0.08}
              >
                <h3>
                  {tools.group}
                </h3>
                <p className="stack__text">{tools.text}</p>
                <ul className="stack__tiles">
                  {tools.items.map((tool) => {
                    return (
                      <li key={tool.name} className="stack__tile card card--sm card--lift">
                        {tool.logo ? (
                          <img
                            className="stack__mark stack__mark--logo"
                            src={tool.logo}
                            alt=""
                            loading="lazy"
                          />
                        ) : (
                          <span
                            className="stack__mark"
                            style={{ background: tool.bg, color: tool.fg }}
                            aria-hidden="true"
                          >
                            {tool.mark}
                          </span>
                        )}
                        <span className="stack__name">{tool.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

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

export default function App() {
  return <Home />;
}
