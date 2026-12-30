import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { useReducedMotion } from "../../lib/motion.js";
import Headline from "./Headline.jsx";
import { useIntroSwap } from "./useIntroSwap.js";

const MotionDiv = motion.div;

const mood = (file) => `/media/mood/${file}`;

const MATS = [
  {
    src: mood("kiondo-basket.webp"),
    ratio: "435 / 438",
    side: "left",
    drift: -90,
  },
  {
    src: mood("mat-orange.webp"),
    ratio: "600 / 618",
    side: "right",
    drift: 90,
  },
];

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
          style={{
            backgroundImage: `url("${mat.src}")`,
            aspectRatio: mat.ratio,
          }}
        />
      </MotionDiv>
    </MotionDiv>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  // The hero fades while it un-pins, so the shared background shows through as About fades in.
  const stageOpacity = useTransform(heroProgress, (v) =>
    Math.min(1, Math.max(0, (0.8 - v) / 0.2)),
  );
  const [showIntro, setShowIntro] = useIntroSwap(reduce);
  const swap = { duration: reduce ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] };

  return (
    <header id="top" className="karibu" ref={heroRef} data-scene="hero">
      <h1 className="visually-hidden">
        Rachel Kenyani, Product Designer with a strong front-end background
      </h1>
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
              <p className="karibu__sub">
                Karibu Sana — welcome to my portfolio.
              </p>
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
                  I'm Rachel Kenyani, a Product Designer from Nairobi with a
                  strong front-end background.
                </strong>{" "}
                For 3+ years, I've designed and built web and mobile products
                for EdTech, SaaS, sustainability, and nonprofit teams. Depending
                on what a team needs, I've handled work ranging from UX research
                and interface design to design systems and production code.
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
  );
}
