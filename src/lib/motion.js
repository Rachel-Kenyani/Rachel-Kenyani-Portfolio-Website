import { useSyncExternalStore } from "react";
import { useReducedMotion as useSystemReducedMotion } from "framer-motion";

const KEY = "motion";
const listeners = new Set();

const readPaused = () => typeof document !== "undefined" && document.documentElement.dataset.motion === "off";

/** Applies the saved choice before first paint so nothing starts moving and then stops. */
export function restoreMotionChoice() {
  try {
    if (localStorage.getItem(KEY) === "off") {
      document.documentElement.dataset.motion = "off";
    }
  } catch {
    // Storage can be blocked; motion then simply stays on.
  }
}

export function setMotionPaused(paused) {
  if (paused) {
    document.documentElement.dataset.motion = "off";
  } else {
    delete document.documentElement.dataset.motion;
  }
  try {
    localStorage.setItem(KEY, paused ? "off" : "on");
  } catch {
    // Ignore blocked storage; the choice still holds for this visit.
  }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** True when the visitor paused motion on this site. */
export function useMotionPaused() {
  return useSyncExternalStore(subscribe, readPaused, () => false);
}

/** True when motion should stop: the system's reduced-motion setting, or the site's pause button. */
export function useReducedMotion() {
  const system = useSystemReducedMotion();
  const paused = useMotionPaused();
  return Boolean(system) || paused;
}
