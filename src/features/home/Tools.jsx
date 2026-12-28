import { Reveal } from "../../components/soft.jsx";
import { TOOLS } from "./tools.js";

export default function Tools() {
  return (
    <section
      id="skills"
      data-scene="green"
      className="skills"
      aria-labelledby="skills-title"
    >
      <Reveal className="section-head stack__head">
        <h2 id="skills-title">Tools</h2>
        <p>
          The tools I use every week, in the order a project meets them.
        </p>
      </Reveal>
      <div className="stack">
        {TOOLS.map((tools, index) => (
          <Reveal
            key={tools.group}
            className="stack__panel"
            delay={index * 0.08}
          >
            <h3>
              {tools.group}
            </h3>
            <p className="stack__text">{tools.text}</p>
            <ul className="stack__tiles">
              {tools.items.map((tool) => {
                return (
                  <li key={tool.name} className="stack__tile card card--sm card--lift">
                    {tool.logo ? (
                      <img
                        className="stack__mark stack__mark--logo"
                        src={tool.logo}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <span
                        className="stack__mark"
                        style={{ background: tool.bg, color: tool.fg }}
                        aria-hidden="true"
                      >
                        {tool.mark}
                      </span>
                    )}
                    <span className="stack__name">{tool.name}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
