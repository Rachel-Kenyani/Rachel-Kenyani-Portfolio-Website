import { useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AnimatePresence, motion, useInView } from "framer-motion";

import ProjectCard from "./ui";
import { projects } from "./data/projects";

import "./Projects.scss";

const EASE = [0.22, 1, 0.36, 1];

const wrapVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26, filter: "blur(2px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

export default function Projects({ isActive }) {
  const ref = useRef(null);
  const MotionDiv = motion.div;
  const [sortBy, setSortBy] = useState("newest");
  const [activeTag, setActiveTag] = useState("All");
  const inView = useInView(ref, {
    margin: "-25% 0px -25% 0px",
    amount: 0.35,
  });

  const shouldShow = isActive || inView;
  const allTags = useMemo(() => {
    const tagSet = new Set();
    projects.forEach((p) => (p.tags || []).forEach((tag) => tagSet.add(tag)));
    return ["All", ...Array.from(tagSet).sort()];
  }, []);

  const parseDateScore = (value) => {
    if (!value) return 0;
    const yearMatch = value.match(/\d{4}/);
    const year = yearMatch ? Number(yearMatch[0]) : 0;
    const monthMatch = value.match(
      /(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
    );
    const monthMap = {
      jan: 1,
      feb: 2,
      mar: 3,
      apr: 4,
      may: 5,
      jun: 6,
      jul: 7,
      aug: 8,
      sep: 9,
      oct: 10,
      nov: 11,
      dec: 12,
    };
    const month = monthMatch ? monthMap[monthMatch[1].toLowerCase()] || 0 : 0;
    return year * 12 + month;
  };

  const visibleProjects = useMemo(() => {
    const filtered = projects.filter((p) => {
      if (activeTag === "All") return true;
      return (p.tags || []).includes(activeTag);
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "az") return a.title.localeCompare(b.title);
      const aScore = parseDateScore(a.year);
      const bScore = parseDateScore(b.year);
      return sortBy === "oldest" ? aScore - bScore : bScore - aScore;
    });

    return sorted;
  }, [activeTag, sortBy]);

  return (
    <section id="projects" className="py-4 projects" ref={ref}>
      <Container>
        <MotionDiv
          className="my-4"
          initial={false}
          animate={shouldShow ? "show" : "hidden"}
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: EASE },
            },
          }}
        >
          <div className="kicker">My Portfolio</div>
          <div className="projects-header d-flex justify-content-between mb-3">
            <h2 className="section-title">Work</h2>

            <div className="projects-controls d-flex gap-4">
              <div className="projects-sort">
                <span className="sort-label">Sort</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  aria-label="Sort projects"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="az">A → Z</option>
                </select>
              </div>

              <div className="projects-count d-flex align-items-center">
                {visibleProjects.length} project
                {visibleProjects.length === 1 ? "" : "s"}
              </div>
            </div>
          </div>

          <div
            className="d-flex flex-wrap gap-2"
            role="tablist"
            aria-label="Project tags"
          >
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`projects-tag ${activeTag === tag ? "is-active" : ""}`}
                role="tab"
                aria-selected={activeTag === tag}
              >
                {tag}
              </button>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          className="mt-3"
          initial={false}
          animate={shouldShow ? "show" : "hidden"}
          variants={wrapVariants}
        >
          <Row className="g-4">
            <AnimatePresence initial={false} mode="popLayout">
              {visibleProjects.map((p) => (
                <Col key={p.title} xs={12} md={6}>
                  <MotionDiv
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    animate="show"
                    exit={{ opacity: 0, y: 12, filter: "blur(2px)" }}
                  >
                    <ProjectCard p={p} />
                  </MotionDiv>
                </Col>
              ))}
            </AnimatePresence>
          </Row>

          <AnimatePresence>
            {visibleProjects.length === 0 && (
              <MotionDiv
                className="projects-empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                No matches yet. Try a different keyword or tag.
              </MotionDiv>
            )}
          </AnimatePresence>
        </MotionDiv>
      </Container>
    </section>
  );
}
