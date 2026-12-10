import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "../lib/motion.js";

import { Kiondo } from "./soft.jsx";
import { trackEvent } from "../lib/analytics.js";

const MotionDiv = motion.div;
const MotionButton = motion.button;

const SPRING = { type: "spring", stiffness: 260, damping: 20 };

/** Where each slot (left, centre, right) sits when the fan is closed or open. */
const SLOTS = {
  rest: [
    { x: -18, y: 0, rotate: -6, scale: 0.94 },
    { x: 0, y: 0, rotate: 0, scale: 1 },
    { x: 18, y: 0, rotate: 6, scale: 0.94 },
  ],
  open: [
    { x: -118, y: 20, rotate: -12, scale: 0.92 },
    { x: 0, y: -12, rotate: 0, scale: 1 },
    { x: 118, y: 20, rotate: 12, scale: 0.92 },
  ],
};

/** Laptops are wider, so they fan out less and the side screens sit further back. */
const LAPTOP_SLOTS = {
  rest: [
    { x: -40, y: 10, rotate: 0, scale: 0.8 },
    { x: 0, y: 0, rotate: 0, scale: 1 },
    { x: 40, y: 10, rotate: 0, scale: 0.8 },
  ],
  open: [
    { x: -145, y: -26, rotate: -4, scale: 0.64 },
    { x: 0, y: 24, rotate: 0, scale: 1 },
    { x: 145, y: -26, rotate: 4, scale: 0.64 },
  ],
};

/**
 * A project card whose three real screens fan out on hover (or when scrolled into view on touch).
 * Clicking a side screen brings it to the front.
 */
export default function ProjectCard({ project }) {
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { amount: 0.6 });
  const [hovered, setHovered] = useState(false);
  const [order, setOrder] = useState([0, 1, 2]);
  const videoRef = useRef(null);

  const playReel = () => {
    if (!reduce && videoRef.current) videoRef.current.play().catch(() => {});
  };
  const stopReel = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  const fanned = !reduce && (hovered || inView);
  const slots = project.device === "laptop" ? LAPTOP_SLOTS : SLOTS;
  const pose = fanned ? slots.open : slots.rest;

  const bringForward = (screenIndex) => {
    setOrder((current) => {
      const next = [...current];
      const from = next.indexOf(screenIndex);
      [next[from], next[1]] = [next[1], next[from]];
      return next;
    });
  };

  return (
    <article
      className={`fan card card--flood fan--${project.tone}${project.device === "laptop" ? " fan--laptop" : ""}`}
      onMouseEnter={() => {
        setHovered(true);
        playReel();
      }}
      onMouseLeave={() => {
        setHovered(false);
        stopReel();
      }}
      onFocus={playReel}
      onBlur={stopReel}
    >
      {project.cover ? (
        <div className="fan__cover">
          <img src={project.cover} alt="" loading="lazy" />
          {project.video && (
            <video
              ref={videoRef}
              src={project.video}
              poster={project.cover}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
            />
          )}
        </div>
      ) : (
        <div className="fan__stage" ref={stageRef}>
          <Kiondo className="fan__kiondo" tone="white" />
          {project.screens.map((screen, screenIndex) => {
            const slot = order.indexOf(screenIndex);
            const isCentre = slot === 1;
            const style = { zIndex: isCentre ? 3 : 1 };
            const card = (
              <img
                src={screen.src}
                alt={isCentre ? screen.alt : ""}
                loading="lazy"
              />
            );

            return isCentre ? (
              <MotionDiv
                key={screen.src}
                className="fan__card"
                animate={pose[slot]}
                transition={SPRING}
                style={style}
              >
                {card}
              </MotionDiv>
            ) : (
              <MotionButton
                key={screen.src}
                type="button"
                className="fan__card fan__card--side"
                aria-label={`Bring the ${screen.label} screen to the front`}
                animate={pose[slot]}
                whileHover={reduce ? undefined : { y: pose[slot].y - 6 }}
                transition={SPRING}
                style={style}
                onClick={() => bringForward(screenIndex)}
              >
                {card}
              </MotionButton>
            );
          })}
        </div>
      )}

      <div className="fan__text">
        <p className="fan__category">{project.category}</p>
        <h3>
          <Link
            to={project.href}
            onClick={() =>
              trackEvent("project_open", {
                project: project.key,
                link_location: "home_card_title",
              })
            }
          >
            {project.name}
          </Link>
        </h3>

        <p className="fan__summary">{project.summary}</p>
      </div>
    </article>
  );
}
