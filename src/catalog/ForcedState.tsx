import { useLayoutEffect, useRef, type ReactNode } from "react";

export type ForcedStateName = "hover" | "pressed" | "focus";

const className: Record<ForcedStateName, string> = { hover: "is-hover", pressed: "is-pressed", focus: "is-focus" };

let installed = false;

/**
 * Hover, pressed and focus only exist while someone points at, presses or tabs to a control. To show them at rest,
 * this copies every style rule that uses :hover, :active or :focus-visible, with the pseudo-class swapped for a
 * class (.is-hover, .is-pressed, .is-focus). The component's own CSS stays the single source: nothing is restated.
 */
function installForcedStateStyles() {
  if (installed || typeof document === "undefined") return;
  installed = true;
  const swap = (css: string) => css.replace(/:hover/g, ".is-hover").replace(/:active/g, ".is-pressed").replace(/:focus-visible/g, ".is-focus");
  const copies: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // a stylesheet from another origin can't be read
    }
    for (const rule of Array.from(rules)) {
      if (/:hover|:active|:focus-visible/.test(rule.cssText)) copies.push(swap(rule.cssText));
    }
  }
  const style = document.createElement("style");
  style.setAttribute("data-forced-states", "");
  style.textContent = copies.join("\n");
  document.head.appendChild(style);
}

/** Catalog only. Shows what is inside in a state it is normally only in for a moment. */
export function ForcedState({ state, children }: { state: ForcedStateName; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    installForcedStateStyles();
    const root = ref.current;
    if (!root) return;
    const cls = className[state];
    // Only what a person can reach with the pointer or the keyboard, and the elements around it (a rule like
    // ".row:hover .track" needs the class on the row). Inner spans stay as they are, or they would draw their own ring.
    root.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), [role="tab"]').forEach((target) => {
      for (let el: Element | null = target; el && el !== root; el = el.parentElement) el.classList.add(cls);
    });
  }, [state]);
  return (
    <span ref={ref} className="forced-state">
      {children}
    </span>
  );
}
