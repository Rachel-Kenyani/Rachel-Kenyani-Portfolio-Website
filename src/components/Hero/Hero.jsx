import { motion } from "framer-motion";
import { Container } from "react-bootstrap";
import { trackEvent } from "../../lib/analytics.js";
import "./Hero.scss";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero({ isActive, onGoProjects }) {
  const MotionDiv = motion.div;

  return (
    <section
      id="hero"
      className="hero position-relative overflow-hidden d-flex flex-column justify-content-end align-items-center"
    >
      <img
        className="hero-bg position-absolute object-fit-cover"
        src={"/IMG_6890.png"}
        alt="An image of Rachel Kenyani wearing glasses, a navy striped button-up shirt over a dark top, and light jeans stands on a balcony, leaning against a white railing with lush green trees and climbing plants in the background."
      />
      <div className="hero-overlay position-absolute" />

      <Container className="h-100 d-flex align-items-center justify-content-center">
        <MotionDiv
          className="hero-content position-relative py-4 d-flex flex-column justify-content-center"
          initial={false}
          animate={isActive ? "active" : "inactive"}
          variants={{
            active: {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              transition: { duration: 0.75, ease: EASE },
            },
            inactive: {
              opacity: 0.18,
              y: -10,
              scale: 0.992,
              filter: "blur(1.5px)",
              transition: { duration: 0.65, ease: EASE },
            },
          }}
        >
          <h1 className="hero-title text-center">
            Hi, I'm Rachel Kenyani!
            <br />
            A Product Designer
            <br />
            based in Nairobi, Kenya.
          </h1>

          <div className="hero-actions d-flex flex-column align-items-center">
            <a
              href={"/Rachel Kenyani CV.pdf"}
              target="_blank"
              rel="noreferrer"
              className="pill-btn border my-4 d-inline-flex align-items-center justify-content-center px-4 py-2 rounded-pill text-decoration-none text-light bg-dark bg-opacity-25"
              onClick={() =>
                trackEvent("resume_click", {
                  file_name: "Rachel Kenyani CV.pdf",
                  link_location: "hero",
                })
              }
            >
              View My Resume
            </a>

            <div className="d-flex align-items-center justify-content-center gap-4">
              <div className="d-flex gap-3">
                <a
                  className="social-dot rounded-pill border align-items-center justify-content-center text-light text-decoration-none bg-dark bg-opacity-25"
                  href="https://www.behance.net/rachelkenyani"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Behance"
                >
                  Be
                </a>
                <a
                  className="social-dot rounded-pill border align-items-center justify-content-center text-light text-decoration-none bg-dark bg-opacity-25"
                  href="https://www.linkedin.com/in/rachel-kenyani/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
              </div>
            </div>
          </div>

          <button
            className="scroll-cue"
            onClick={() => onGoProjects("projects", "hero_scroll_cue")}
            aria-label="Scroll to projects"
          >
            <span className="scroll-dot" />
            <span className="scroll-dot" />
            <span className="scroll-dot" />
            <span className="scroll-arrow">⌄</span>
          </button>
        </MotionDiv>
      </Container>
    </section>
  );
}
