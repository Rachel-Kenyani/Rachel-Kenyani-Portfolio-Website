import { useEffect } from "react";

/** Keeps one fixed background for the whole page: its colour follows the section in the middle of the screen, and each section's content fades in and out over it. */
export function useSceneScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const scenes = [...document.querySelectorAll("[data-scene]")];
    const fading = [
      ...document.querySelectorAll(
        ".home > section, .marquee, .home-foot > .tuongee",
      ),
    ];
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.55;
      const active = scenes.find((el) => {
        const box = el.getBoundingClientRect();
        return box.top <= middle && box.bottom > middle;
      });
      if (active) {
        root.dataset.scene = active.dataset.scene;
      }
      // Each section's content is fully visible only while the switch line is inside it, and fades
      // as the line nears its edge, so text never lingers on the next section's background colour.
      const edge = window.innerHeight * 0.16;
      for (const el of fading) {
        const scene = el.closest("[data-scene]") ?? el;
        const box = scene.getBoundingClientRect();
        const inside = Math.min(middle - box.top, box.bottom - middle);
        el.style.opacity = String(Math.max(0, Math.min(1, inside / edge)));
      }
    };
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.scene;
    };
  }, []);
}
