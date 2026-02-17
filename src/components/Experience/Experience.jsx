import { useRef } from "react";
import { Container } from "react-bootstrap";
import { motion, useInView } from "framer-motion";

import { experience } from "./data/experience";
import "./Experience.scss";

const EASE = [0.22, 1, 0.36, 1];

const timelineVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22, filter: "blur(2px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

// “Draw” the center line
const railVariants = {
  hidden: { scaleY: 0, opacity: 0.6 },
  show: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE },
  },
};

function Experience({ isActive }) {
  const ref = useRef(null);
  const MotionDiv = motion.div;
  const inView = useInView(ref, {
    margin: "-20% 0px -20% 0px",
    amount: 0.3,
  });

  const shouldShow = isActive || inView;

  return (
    <section id="experience" className="experience" ref={ref}>
      <Container>
        <MotionDiv
          className="experience-block"
          initial={false}
          animate={shouldShow ? "show" : "hidden"}
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, ease: EASE },
            },
          }}
        >
          <div className="kicker">Background</div>
          <h2 className="section-title">Experience</h2>

          <div className="experience-timeline-wrap">
            <MotionDiv
              className="experience-center-rail"
              initial={false}
              animate={shouldShow ? "show" : "hidden"}
              variants={railVariants}
              style={{ transformOrigin: "top" }}
            />

            {/* Timeline items */}
            <MotionDiv
              className="experience-timeline-desktop d-grid gap-4"
              initial={false}
              animate={shouldShow ? "show" : "hidden"}
              variants={timelineVariants}
            >
              {experience.map((item, idx) => {
                const side = idx % 2 === 0 ? "left" : "right";
                return (
                  <MotionDiv
                    key={`${item.company}-${item.period}`}
                    className={`experience-item ${side}`}
                    variants={itemVariants}
                  >
                    {/* LEFT SIDE */}
                    <div className="experience-side experience-left py-2 pe-3 text-end d-flex flex-column justify-content-end">
                      {side === "left" ? (
                        <>
                          <div className="experience-left-period">
                            {item.period}
                          </div>
                          <h3 className="experience-company">{item.company}</h3>
                          <div className="experience-role">{item.role}</div>
                        </>
                      ) : (
                        <div className="experience-ghost" />
                      )}
                    </div>

                    {/* CENTER DOT */}
                    <div className="experience-mid">
                      <motion.span
                        className="experience-dot"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={
                          shouldShow
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0.6, opacity: 0 }
                        }
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="experience-side experience-right py-2 ps-3">
                      {side === "right" ? (
                        <>
                          <div className="experience-right-period d-flex align-items-center">
                            {item.period}
                          </div>
                          <h3 className="experience-company">{item.company}</h3>
                          <div className="experience-role">{item.role}</div>
                        </>
                      ) : (
                        <div className="experience-ghost" />
                      )}
                    </div>
                  </MotionDiv>
                );
              })}
            </MotionDiv>

            {/* Mobile timeline */}
            <MotionDiv
              className="experience-timeline-mobile"
              initial={false}
              animate={shouldShow ? "show" : "hidden"}
              variants={timelineVariants}
            >
              {experience.map((item) => (
                <MotionDiv
                  key={`${item.company}-${item.period}-mobile`}
                  className="experience-mobile-item"
                  variants={itemVariants}
                >
                  <div className="experience-mid">
                    <motion.span
                      className="experience-dot"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={
                        shouldShow
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0.6, opacity: 0 }
                      }
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <div className="experience-mobile-content">
                    <div className="experience-right-period">{item.period}</div>
                    <h3 className="experience-company">{item.company}</h3>
                    <div className="experience-role">{item.role}</div>
                  </div>
                </MotionDiv>
              ))}
            </MotionDiv>
          </div>
        </MotionDiv>
      </Container>
    </section>
  );
}

export default Experience;
