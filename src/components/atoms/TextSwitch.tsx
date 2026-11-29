import { cx } from "../../lib/cx";
import "./TextSwitch.css";

export type TextSwitchProps = {
  /** Visible label, one or two words. It names the setting. */
  label: string;
  checked: boolean;
  onToggle: () => void;
  /** Text shown in the pill when off, e.g. "Claro". */
  offText: string;
  /** Text shown in the pill when on, e.g. "Oscuro". */
  onText: string;
  tone?: "page" | "nav";
  className?: string;
};

/**
 * Atom. The text version of Switch: the same on/off setting, shown only as words. The pill names the current
 * option; clicking it moves to the other. No icon, no thumb: the words carry the state.
 */
export function TextSwitch({ label, checked, onToggle, offText, onText, tone = "page", className }: TextSwitchProps) {
  return (
    <button type="button" role="switch" aria-checked={checked} className={cx("text-switch", `text-switch--${tone}`, className)} onClick={onToggle}>
      <span className="text-switch__label">{label}</span>
      <span className="text-switch__pill">{checked ? onText : offText}</span>
    </button>
  );
}
