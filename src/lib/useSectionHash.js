import { useEffect } from "react";

/**
 * Keeps the URL hash in step with the section on screen, so a refresh or a shared link
 * lands where the visitor actually was. Uses replaceState, so scrolling never adds
 * history entries, and clears the hash entirely when back at the top.
 */
export function useSectionHash(selector = "main > section[id], footer[id]") {
  useEffect(() => {
    let frame = 0;
    let current = window.location.hash.slice(1);

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let active = "";
      for (const section of document.querySelectorAll(selector)) {
        if (section.getBoundingClientRect().top <= line) active = section.id;
      }
      // At the very bottom the footer may never reach the line, so let it win there
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        const last = [...document.querySelectorAll(selector)].pop();
        if (last) active = last.id;
      }
      if (active === current) return;
      current = active;
      const url = `${window.location.pathname}${window.location.search}${active ? `#${active}` : ""}`;
      window.history.replaceState(window.history.state, "", url);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [selector]);
}
