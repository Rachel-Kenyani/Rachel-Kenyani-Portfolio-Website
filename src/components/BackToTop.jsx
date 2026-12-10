import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

import { useReducedMotion } from "../lib/motion.js";
import { trackEvent } from "../lib/analytics.js";

const MotionButton = motion.button;
const MotionImg = motion.img;
const MotionSpan = motion.span;

const BEADS = 18;
const RADIUS = 34;
const TRAIL = 14;
const BEAD_COLOURS = ["#f2b8c6", "#7a1e33", "#efe3cc", "#c0582f", "#c3e2cd"];

/**
 * Back to top: a cowrie rosette ringed by beads that thread on as you scroll.
 * Click it and the cowrie launches up the page, shedding beads, and the page follows it home.
 */
export default function BackToTop() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const spin = useTransform(progress, [0, 1], [0, 540]);
  const [visible, setVisible] = useState(false);
  const [lit, setLit] = useState(0);
  const [launching, setLaunching] = useState(false);
  const [trail, setTrail] = useState(0);
  const [welcome, setWelcome] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight * 0.8);
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setLit(Math.round(value * BEADS));
  });

  useEffect(() => {
    if (!welcome) return undefined;
    const timer = window.setTimeout(() => setWelcome(false), 1800);
    return () => window.clearTimeout(timer);
  }, [welcome]);

  const goUp = () => {
    trackEvent("back_to_top_click", { scroll_percent: Math.round(scrollYProgress.get() * 100) });
    if (reduce) {
      window.scrollTo({ top: 0, behavior: "auto" });
      document.getElementById("top")?.focus?.({ preventScroll: true });
      return;
    }
    setLaunching(true);
    setTrail((count) => count + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => {
      setLaunching(false);
      setWelcome(true);
    }, 1100);
  };

  return (
    <>
      <AnimatePresence>
        {(visible || launching) && (
          <MotionButton
            key="up"
            type="button"
            className="up"
            aria-label="Back to top"
            onClick={goUp}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 120, rotate: -90 }}
            animate={
              launching
                ? { y: "-110vh", rotate: 720, scale: 1.25, transition: { duration: 0.9, ease: [0.5, 0, 0.75, 0] } }
                : { opacity: 1, y: 0, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 16 } }
            }
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.6, transition: { duration: 0.3 } }}
            whileHover={reduce || launching ? undefined : { scale: 1.08 }}
            whileTap={reduce ? undefined : { scale: 0.88 }}
          >
            <svg className="up__ring" viewBox="-44 -44 88 88" aria-hidden="true">
              {Array.from({ length: BEADS }, (_, index) => {
                const angle = (index / BEADS) * Math.PI * 2 - Math.PI / 2;
                const on = index < lit;
                return (
                  <circle
                    key={index}
                    className={on ? "up__bead is-on" : "up__bead"}
                    cx={Math.cos(angle) * RADIUS}
                    cy={Math.sin(angle) * RADIUS}
                    r={on ? 3.6 : 2.2}
                    style={{ "--bead": BEAD_COLOURS[index % BEAD_COLOURS.length] }}
                  />
                );
              })}
            </svg>
            <MotionImg className="up__cowrie" src="/art/cowries.svg" alt="" style={{ rotate: reduce ? 0 : spin }} />
            <span className="up__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="up__label" aria-hidden="true">
              Back to top
            </span>
          </MotionButton>
        )}
      </AnimatePresence>

      {/* Beads shaken loose on launch */}
      <AnimatePresence>
        {launching && (
          <span key={trail} className="up__trail" aria-hidden="true">
            {Array.from({ length: TRAIL }, (_, index) => {
              const drift = (index % 2 ? 1 : -1) * (12 + ((index * 37) % 46));
              return (
                <MotionSpan
                  key={index}
                  className="up__spark"
                  style={{ background: BEAD_COLOURS[index % BEAD_COLOURS.length] }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: drift,
                    y: [0, -60 - index * 28, 40 + index * 6],
                    opacity: [1, 1, 0],
                    scale: [1, 1.2, 0.4],
                  }}
                  transition={{ duration: 1.1, delay: index * 0.035, ease: "easeOut" }}
                />
              );
            })}
          </span>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {welcome && (
          <MotionSpan
            className="up__welcome"
            role="status"
            initial={{ opacity: 0, y: -30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 420, damping: 18 } }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
          >
            Karibu tena! <small>Welcome back to the top</small>
          </MotionSpan>
        )}
      </AnimatePresence>
    </>
  );
}
