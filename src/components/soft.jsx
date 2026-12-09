import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "../lib/motion.js";

import { trackEvent } from "../lib/analytics.js";

const MotionDiv = motion.div;
const MotionPath = motion.path;

export const EMAIL = "rachelkenyani@gmail.com";
export const CV_PATH = "/Rachel Kenyani CV.pdf";

/** Fades and lifts its children once as they scroll into view. */
export function Reveal({ children, delay = 0, className, as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? motion.li : MotionDiv;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** A coiled kiondo spiral, the sisal basket's weave, built as one Archimedean path. */
const KIONDO_PATH = (() => {
  const turns = 4.2;
  const steps = 260;
  const maxR = 92;
  let d = "";
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * turns * Math.PI * 2;
    const r = 6 + (maxR - 6) * (i / steps);
    const x = (100 + r * Math.cos(t)).toFixed(1);
    const y = (100 + r * Math.sin(t)).toFixed(1);
    d += `${i ? "L" : "M"}${x} ${y}`;
  }
  return d;
})();

/**
 * The signature kiondo coil. By default it draws itself in once as it enters view;
 * pass a scroll `progress` motion value to tie the drawing to scrolling instead.
 */
export function Kiondo({ className = "", tone = "pink", progress }) {
  const reduce = useReducedMotion();
  const scrollDrawn = Boolean(progress) && !reduce;
  return (
    <svg className={`kiondo kiondo--${tone} ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      {scrollDrawn ? (
        <MotionPath className="kiondo__coil" d={KIONDO_PATH} style={{ pathLength: progress }} />
      ) : (
        <>
          <MotionPath
            className="kiondo__coil"
            d={KIONDO_PATH}
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
          <MotionPath
            className="kiondo__stitch"
            d={KIONDO_PATH}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 2.1 }}
          />
        </>
      )}
    </svg>
  );
}

/** A strand of Maasai-style beads, used as a quiet divider. */
export function Beads({ className = "" }) {
  return <div className={`beads ${className}`} role="presentation" />;
}

/** A beaded strand along the top of the page that fills as you read. */
export function BeadProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <MotionDiv className="bead-progress" style={{ scaleX }} aria-hidden="true" />;
}

/** A real screenshot in a light phone frame. */
export function Phone({ src, alt, className = "" }) {
  return (
    <figure className={`phone ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}

/** A real screenshot in a light browser frame. */
export function Browser({ src, alt, className = "" }) {
  return (
    <figure className={`browser ${className}`}>
      <span className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}

/** A phone that slowly cycles through several real screens. Static when motion is reduced. */
export function PhoneLoop({ screens, className = "", interval = 3200 }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || screens.length < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % screens.length), interval);
    return () => clearInterval(id);
  }, [reduce, screens.length, interval]);

  return (
    <figure className={`phone phone--loop ${className}`}>
      {screens.map((screen, i) => (
        <img
          key={screen.src}
          src={screen.src}
          alt={i === index ? screen.alt : ""}
          aria-hidden={i === index ? undefined : true}
          className={i === index ? "is-on" : ""}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </figure>
  );
}

export function ArrowIcon() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteNav({ current }) {
  return (
    <header className="nav">
      <Link to="/" className="nav__name" aria-current={current === "home" ? "page" : undefined}>
        Rachel Kenyani
      </Link>
      <nav aria-label="Main">
        <ul>
          <li>
            <Link to="/projects/arithmetick" aria-current={current === "arithmetick" ? "page" : undefined}>
              ArithmeTick
            </Link>
          </li>
          <li>
            <Link to="/projects/quiz-night-drama" aria-current={current === "quiz" ? "page" : undefined}>
              Quiz Night Drama
            </Link>
          </li>
          <li>
            <a
              className="nav__cv"
              href={CV_PATH}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("resume_click", { file_name: "Rachel Kenyani CV.pdf", link_location: "nav" })}
            >
              CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

/** Email and CV buttons, shared by the home contact and case study close. */
export function ContactActions({ location }) {
  return (
    <div className="actions">
      <a
        className="btn btn--primary"
        href={`mailto:${EMAIL}`}
        onClick={() => trackEvent("contact_link_click", { contact_method: "email", link_location: location })}
      >
        {EMAIL}
      </a>
      <a
        className="btn btn--soft"
        href={CV_PATH}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("resume_click", { file_name: "Rachel Kenyani CV.pdf", link_location: location })}
      >
        Download my CV
      </a>
    </div>
  );
}

export function SiteFoot() {
  return (
    <footer className="foot">
      <p>Rachel Kenyani, Product Designer. Nairobi, open to remote and relocation.</p>
      <ul>
        <li>
          <a href="https://www.linkedin.com/in/rachel-kenyani/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="https://www.behance.net/rachelkenyani" target="_blank" rel="noreferrer">
            Behance
          </a>
        </li>
        <li>
          <a
            href="https://www.upwork.com/freelancers/~015a91e602316eb878"
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("contact_link_click", { contact_method: "upwork", link_location: "footer" })}
          >
            Upwork
          </a>
        </li>
      </ul>
    </footer>
  );
}
