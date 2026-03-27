import { useRef } from "react";
import { Container } from "react-bootstrap";
import { motion, useInView } from "framer-motion";
import { trackEvent } from "../../lib/analytics.js";

import "./Contact.scss";

export default function Contact({ isActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-25% 0px -25% 0px" });
  const MotionDiv = motion.div;

  return (
    <section id="contact" className="pt-4" ref={ref}>
      <Container>
        <MotionDiv
          initial="hide"
          animate={isActive || inView ? "show" : "hide"}
          variants={{
            show: { opacity: 1, y: 0 },
            hide: { opacity: 0, y: 18 },
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="contact-card d-flex flex-column flex-md-row align-items-start align-items-md-center gap-4"
        >
          <div className="contact-copy">
            <h2 className="section-title mb-2">
              <span>Let's</span>
              <br />
              <span>Work Together</span>
            </h2>
            <p className="muted mb-4">
              Want to collaborate or hire me? Send an email and I’ll reply as
              soon as I can.
            </p>
          </div>

          <div className="contact-actions d-flex flex-column gap-3">
            <div className="btn d-flex justify-content-center py-3 px-4 bg-dark bg-opacity-25 rounded-pill border">
              <a
                className="text-decoration-none text-light text-center"
                href="mailto:rachelkenyani@gmail.com"
                onClick={() =>
                  trackEvent("contact_link_click", {
                    contact_method: "email",
                    link_location: "contact_section",
                  })
                }
              >
                Email me
              </a>
            </div>

            <div className="upwork d-flex justify-content-center py-3 px-4 bg-dark bg-opacity-25 rounded-pill">
              <a
                className="text-decoration-none text-light text-center"
                href="https://www.upwork.com/freelancers/~015a91e602316eb878"
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("contact_link_click", {
                    contact_method: "upwork",
                    link_location: "contact_section",
                  })
                }
              >
                Hire me on UpWork
              </a>
            </div>
          </div>
        </MotionDiv>
      </Container>
    </section>
  );
}
