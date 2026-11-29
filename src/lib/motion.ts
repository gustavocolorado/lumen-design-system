import { useEffect, useState } from "react";

/**
 * Motion setting. Default: the system's "reduce motion" preference. The site's switch stores an explicit choice.
 * The choice lives on <html data-motion="reduce|full">, so CSS (base.css) and JavaScript read the same value.
 */
const KEY = "prism-motion";
const EVENT = "prism-motion-change";
const systemQuery = "(prefers-reduced-motion: reduce)";

export type MotionChoice = "reduce" | "full" | null;

function storedChoice(): MotionChoice {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "reduce" || v === "full" ? v : null;
  } catch {
    return null;
  }
}

function apply(choice: MotionChoice) {
  const root = document.documentElement;
  if (choice) root.setAttribute("data-motion", choice);
  else root.removeAttribute("data-motion");
}

/** Call once at start-up: restores the saved choice before the first paint of the app. */
export function initMotion() {
  apply(storedChoice());
}

/** Whether motion should be reduced right now: the site's choice first, then the system preference. */
export function prefersReducedMotion(): boolean {
  const choice = document.documentElement.dataset.motion;
  if (choice === "reduce") return true;
  if (choice === "full") return false;
  try {
    return window.matchMedia(systemQuery).matches;
  } catch {
    return false;
  }
}

export function setMotionChoice(choice: Exclude<MotionChoice, null>) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    // Private windows can block storage: the choice still applies for this visit.
  }
  apply(choice);
  window.dispatchEvent(new Event(EVENT));
}

/** Whether motion is reduced, and a setter that makes an explicit choice. Re-renders when the choice changes. */
export function useReducedMotion(): [boolean, (reduce: boolean) => void] {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const sync = () => setReduced(prefersReducedMotion());
    window.addEventListener(EVENT, sync);
    let mql: MediaQueryList | null = null;
    try {
      mql = window.matchMedia(systemQuery);
      mql.addEventListener("change", sync);
    } catch {
      // No media query support: the explicit choice still works.
    }
    return () => {
      window.removeEventListener(EVENT, sync);
      mql?.removeEventListener("change", sync);
    };
  }, []);
  return [reduced, (r) => setMotionChoice(r ? "reduce" : "full")];
}
