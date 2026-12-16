import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "../lib/motion.js";

const MotionDiv = motion.div;

/** Page bands whose background shows the texture. It sits under their content, so images, logos and mockups stay clean. */
const HOSTS = ".karibu__stage, .about, .approach, .xp, .skills, .services-section, .work2, .words, .tuongee, .cs-hero, .cs-band";

/** A woven texture that shows through wherever the pointer goes, plus a beaded ring that trails the normal pointer and grows over anything clickable. Mouse and trackpad only. */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled] = useState(() => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (!enabled || reduce) {
      return undefined;
    }
    let host = null;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const next = event.target.closest?.(HOSTS) ?? null;
      if (host && host !== next) {
        host.style.removeProperty("--lx");
        host.style.removeProperty("--ly");
      }
      host = next;
      if (host) {
        const box = host.getBoundingClientRect();
        host.style.setProperty("--lx", `${event.clientX - box.left}px`);
        host.style.setProperty("--ly", `${event.clientY - box.top}px`);
      }
      setActive(Boolean(event.target.closest?.("a, button")));
      document.documentElement.classList.toggle("on-dark", Boolean(event.target.closest(".karibu__stage, .tuongee, .cs-hero, .menu")));
    };
    window.addEventListener("pointermove", move);
    return () => {
      document.documentElement.classList.remove("on-dark");
      window.removeEventListener("pointermove", move);
    };
  }, [enabled, reduce, x, y]);

  if (!enabled || reduce) {
    return null;
  }
  return (
    <MotionDiv className={`cursor-ring ${active ? "is-active" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <svg viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="20" pathLength="100" />
      </svg>
    </MotionDiv>
  );
}
