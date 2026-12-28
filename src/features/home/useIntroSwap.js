import { useEffect, useState } from "react";

export function useIntroSwap(reduce) {
  // Welcome shows briefly on arrival, then the intro takes over on its own
  // (sooner if the visitor starts scrolling), so nobody has to scroll to learn whose site this is.
  const [showIntro, setShowIntro] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(true), reduce ? 900 : 1600);
    const onScroll = () => {
      if (window.scrollY > 8) setShowIntro(true);
    };
    // At the very top, trying to scroll further up brings the welcome back;
    // scrolling down from it returns to the intro.
    const atTop = () => window.scrollY <= 8;
    const onWheel = (event) => {
      if (!atTop()) return;
      if (event.deltaY < -4) setShowIntro(false);
      else if (event.deltaY > 4) setShowIntro(true);
    };
    let touchY = null;
    const onTouchStart = (event) => {
      touchY = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event) => {
      const y = event.touches[0]?.clientY;
      if (touchY === null || y === undefined || !atTop()) return;
      if (y - touchY > 40) setShowIntro(false);
      else if (touchY - y > 40) setShowIntro(true);
    };
    const onKey = (event) => {
      if (!atTop() || event.target.closest?.("input, textarea, dialog")) return;
      if (["ArrowUp", "PageUp", "Home"].includes(event.key)) setShowIntro(false);
      else if (["ArrowDown", "PageDown", " "].includes(event.key)) setShowIntro(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce]);
  return [showIntro, setShowIntro];
}
