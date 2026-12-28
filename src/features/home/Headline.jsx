import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MotionSpan = motion.span;

const HEADLINE = "Karibu sana.";
const HEADLINE_COLOURS = ["#F2B8C6", "#F08A5D", "#F6DCC0", "#FBF3EA"];

/**
 * "Karibu sana." flips through colours like a split-flap board: each letter scrolls up and out
 * while the same letter in the next colour scrolls up from below, one letter after another.
 */
export default function Headline({ still }) {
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
