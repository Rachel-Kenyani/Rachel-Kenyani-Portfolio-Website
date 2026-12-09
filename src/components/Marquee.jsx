import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useReducedMotion } from "../lib/motion.js";

const MotionDiv = motion.div;

const wrap = (min, max, value) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

/** An endless ticker that speeds up with scroll velocity, then settles back. */
export default function Marquee({ words, speed = 2 }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) {
      return;
    }
    let move = -speed * (delta / 1000);
    move += move * Math.abs(boost.get());
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="marquee" aria-label={words.join(", ")}>
      <MotionDiv className="marquee__track" style={{ x }} aria-hidden="true">
        {[0, 1].map((copy) => (
          <span key={copy}>
            {words.map((word) => (
              <span key={word}>
                {word}
                <i />
              </span>
            ))}
          </span>
        ))}
      </MotionDiv>
    </div>
  );
}
