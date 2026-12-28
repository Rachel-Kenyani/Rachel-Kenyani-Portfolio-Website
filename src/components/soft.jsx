import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../lib/motion.js";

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

/** A real screenshot in a light phone frame. */
export function Phone({ src, alt, className = "", eager = false }) {
  return (
    <figure className={`phone ${className}`}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </figure>
  );
}

/** A real screenshot in a light browser frame. */
export function Browser({ src, alt, className = "", eager = false }) {
  return (
    <figure className={`browser ${className}`}>
      <span className="browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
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

/** An envelope: for the email action. */
export function MailIcon() {
  return (
    <svg className="icon icon--mail" viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2.2" y="4.2" width="15.6" height="11.6" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path className="icon__flap" d="M2.8 5.4 10 10.8l7.2-5.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
