import { useEffect, useState } from "react";

/** Sticky contents list for a case study, highlighting the section on screen. Wide screens only. */
export default function CaseContents({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id;
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
      const first = document.getElementById(items[0]?.id);
      const footer = document.getElementById("contact");
      const footerNear = footer && footer.getBoundingClientRect().top < window.innerHeight * 0.85;
      setVisible(Boolean(first && first.getBoundingClientRect().top < window.innerHeight * 0.6) && !footerNear);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav className={`case-toc${visible ? " is-visible" : ""}`} aria-label="On this page">
      <p className="case-toc__title">On this page</p>
      <span className="case-toc__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(window.history.state, "", `#${item.id}`);
              }}
            >
              <span className="case-toc__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
