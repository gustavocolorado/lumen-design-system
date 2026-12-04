import { useLayoutEffect, useRef, type ReactNode } from "react";

export type ForcedStateName = "hover" | "pressed" | "focus";

// :hover, :active and :focus-within are also true for the elements around the one pointed at, so the class goes on
// the whole chain. :focus-visible is true only for the focused element itself, so that class goes on it alone.
const chainClass: Record<ForcedStateName, string> = { hover: "is-hover", pressed: "is-pressed", focus: "is-focus-within" };

let installed = false;

/**
 * Hover, pressed and focus only exist while someone points at, presses or tabs to a control. To show them at rest,
 * this copies every style rule that uses :hover, :active, :focus-visible or :focus-within, with the pseudo-class swapped for a
 * class (.is-hover, .is-pressed, .is-focus-visible, .is-focus-within). The component's own CSS stays the single source: nothing is restated.
 */
function installForcedStateStyles() {
  if (installed || typeof document === "undefined") return;
  installed = true;
  const swap = (css: string) =>
    css.replace(/:hover/g, ".is-hover").replace(/:active/g, ".is-pressed").replace(/:focus-visible/g, ".is-focus-visible").replace(/:focus-within/g, ".is-focus-within");
  const copies: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // a stylesheet from another origin can't be read
    }
    for (const rule of Array.from(rules)) {
      if (/:hover|:active|:focus-visible|:focus-within/.test(rule.cssText)) copies.push(swap(rule.cssText));
    }
  }
  const style = document.createElement("style");
  style.setAttribute("data-forced-states", "");
  style.textContent = copies.join("\n");
  document.head.appendChild(style);
}

const reachable = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), [role="tab"]';

/**
 * Catalog only. Shows what is inside in a state it is normally only in for a moment.
 * By default it takes the first control inside. `index` picks another one (the second tab, say), and `target` is a
 * selector for something that is not a control but is hovered (a drop zone). The state class also goes on the
 * elements around it, because a rule like ".field__box:focus-within" needs it on the box.
 * Keep what is inside static: a click that re-renders would drop the class.
 */
export function ForcedState({ state, index = 0, target, children }: { state: ForcedStateName; index?: number; target?: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    installForcedStateStyles();
    const root = ref.current;
    if (!root) return;
    const el = root.querySelectorAll(target ?? reachable)[index];
    if (!el) return;
    if (state === "focus") el.classList.add("is-focus-visible");
    for (let n: Element | null = el; n && n !== root; n = n.parentElement) n.classList.add(chainClass[state]);
  }, [state, index, target]);
  return (
    <span ref={ref} className="forced-state">
      {children}
    </span>
  );
}
