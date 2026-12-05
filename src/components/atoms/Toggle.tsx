import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Toggle.css";

export type ToggleProps = {
  checked: boolean;
  disabled?: boolean;
  /** page: the page's own colors. nav: the navigation's colors (the product sidebar). */
  tone?: "page" | "nav";
  /** An icon in the thumb (e.g. sun or moon). Decoration: the label of the component that holds the Toggle says what it does. */
  icon?: ReactNode;
  /** Draws the focus ring at rest. Real keyboard focus is shown by the component that holds the Toggle (Switch). */
  focus?: boolean;
  className?: string;
};

/**
 * Atom, new in Lux. The switch on its own: a 40 × 24 px track and a 20 px thumb, with no label and no behavior.
 * It is hidden from assistive technology on purpose: the component that holds it (Switch) owns the role, the name
 * and the state text. A Switch molecule adds the label.
 */
export function Toggle({ checked, disabled, tone = "page", icon, focus, className }: ToggleProps) {
  return (
    <span className={cx("toggle", `toggle--${tone}`, checked && "toggle--checked", disabled && "toggle--disabled", focus && "toggle--focus", className)} aria-hidden="true">
      <span className="toggle__thumb">{icon}</span>
    </span>
  );
}
