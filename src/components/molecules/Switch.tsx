import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Toggle } from "../atoms/Toggle";
import "./Switch.css";

export type SwitchProps = {
  /** Visible label, one or two words. It names the setting. */
  label: string;
  checked: boolean;
  onToggle: () => void;
  /** Read as the state by screen readers, e.g. "Modo oscuro" or "Lado a lado". Defaults to "On" / "Off". */
  stateText?: string;
  /** An icon in the thumb (e.g. sun or moon). Optional: the switch works without it. */
  icon?: ReactNode;
  /** page: the page's own colors. nav: the navigation's colors (the product sidebar). */
  tone?: "page" | "nav";
  disabled?: boolean;
  className?: string;
};

/**
 * Molecule. A labelled on/off switch, built from the Toggle atom plus a label: the label names the setting, the track shows the state, and the thumb can carry
 * an icon. The state is also read as text, so the switch never relies on color or position alone.
 */
export function Switch({ label, checked, onToggle, stateText, icon, tone = "page", disabled, className }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={cx("switch", `switch--${tone}`, className)}
      onClick={onToggle}
    >
      <span className="switch__label">{label}</span>
      <Toggle checked={checked} disabled={disabled} tone={tone} icon={icon} />
      <span className="visually-hidden">{stateText ?? (checked ? "On" : "Off")}</span>
    </button>
  );
}
