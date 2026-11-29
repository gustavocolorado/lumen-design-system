import { useEffect, useState } from "react";

/**
 * Reduced motion. Where the switch starts is the system's "reduce motion" setting. Once the person moves the
 * switch, that choice is kept on this device and wins over the system. The choice lives on
 * <html data-motion="reduce|full">, so CSS (base.css) and JavaScript read the same value.
 */
const KEY = "prism-motion";
const EVENT = "prism-motion-change";
const systemQuery = "(prefers-reduced-motion: reduce)";

type Choice = "reduce" | "full";

function storedChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "reduce" || v === "full" ? v : null;
  } catch {
    return null;
  }
}

function systemAsksForLess(): boolean {
  try {
    return window.matchMedia(systemQuery).matches;
  } catch {
    return false;
  }
}

/** Call once at start-up: restores the person's saved choice before the first paint. */
export function initMotion() {
  const choice = storedChoice();
  if (choice) document.documentElement.setAttribute("data-motion", choice);
}

/** Whether motion is reduced right now: the person's choice first, then the system's setting. */
export function prefersReducedMotion(): boolean {
  const choice = document.documentElement.dataset.motion;
  if (choice === "reduce") return true;
  if (choice === "full") return false;
  return systemAsksForLess();
}

/** Saves the person's choice and applies it at once. */
export function setReducedMotion(reduce: boolean) {
  const choice: Choice = reduce ? "reduce" : "full";
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    // Storage blocked: the choice still applies for this visit.
  }
  document.documentElement.setAttribute("data-motion", choice);
  window.dispatchEvent(new Event(EVENT));
}

/** Whether motion is reduced, and a setter. Re-renders when the choice or the system setting changes. */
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
      // No media query support: the switch still works from the person's choice.
    }
    return () => {
      window.removeEventListener(EVENT, sync);
      mql?.removeEventListener("change", sync);
    };
  }, []);
  return [reduced, setReducedMotion];
}
