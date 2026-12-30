import { useRef } from "react";

import {
  AccessIcon,
  BuildIcon,
  FrameIcon,
  IterateIcon,
  ResearchIcon,
  SystemIcon,
} from "../../components/ApproachIcons.jsx";
import JourneyRope from "../../components/JourneyRope.jsx";
import { Reveal } from "../../components/soft.jsx";

const HOW_I_WORK = [
  {
    title: "Frame the problem",
    Icon: FrameIcon,
    text: "I start with the people, the context they work in and the business goal, so we agree on what success looks like before anything gets designed.",
  },
  {
    title: "Research with real users",
    Icon: ResearchIcon,
    text: "Interviews, observation and quick usability tests with the people who will actually use the product, wherever they use it.",
  },
  {
    title: "Design the whole system",
    Icon: SystemIcon,
    text: "Complete flows, including empty states, errors and edge cases, built on shared components and a design system that keeps the product consistent as it grows.",
  },
  {
    title: "Build with engineering",
    Icon: BuildIcon,
    text: "I weigh trade-offs early, hand over specs and working components, and can build features across the frontend and backend.",
  },
  {
    title: "Test and iterate",
    Icon: IterateIcon,
    text: "I put prototypes and working builds in front of the people who will use them, watch where they get stuck, fix it and test again.",
  },
];

export default function Approach() {
  const journeyRef = useRef(null);
  return (
    <section
      id="approach"
      data-scene="green"
      className="approach"
      aria-labelledby="approach-title"
    >
      <Reveal className="section-head">
        <h2 id="approach-title">How I design</h2>
        <p>
          The same approach runs through every product I work on, whatever
          the industry: understand the problem, design the whole system,
          build it with engineering, then test and improve it.
        </p>
      </Reveal>
      <div className="journey" ref={journeyRef}>
        <JourneyRope containerRef={journeyRef} />
      <ol className="thread">
        {HOW_I_WORK.map((step, index) => {
          const StepIcon = step.Icon;
          return (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 0.08}
              className="thread__step card-host"
            >
              <span className="thread__art">
                <StepIcon />
                <span className="thread__num">{index + 1}</span>
              </span>
              <div className="thread__card card card--accent">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
      </div>
      <Reveal className="thread__through">
        <span className="thread__art thread__art--small">
          <AccessIcon />
        </span>
        <div>
          <h3>Accessibility runs through every step</h3>
          <p>
            I design so people can use a product however they see, hear or
            move, and whatever device or connection they have. It shapes my
            colours, type, layouts and the code underneath.
          </p>
          <button
            type="button"
            className="thread__try"
            onClick={() => window.dispatchEvent(new Event("a11y:open"))}
          >
            Try the accessibility settings on this site
          </button>
        </div>
      </Reveal>
    </section>
  );
}
