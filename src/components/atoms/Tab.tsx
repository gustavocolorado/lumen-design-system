import type { ButtonHTMLAttributes, Ref } from "react";
import { cx } from "../../lib/cx";
import "./Tab.css";

export type TabProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label: string;
  selected?: boolean;
  /** Status dot color. Without it, no dot. Decoration only: the label carries the meaning. */
  tone?: "success" | "warning" | "critical" | "neutral";
  ref?: Ref<HTMLButtonElement>;
};

/**
 * Atom, new in Lux. One tab: a label, a 3 px line when it is selected and an optional status dot.
 * The bar that groups tabs, with its arrow-key navigation and tab order, is the Tabs molecule.
 */
export function Tab({ label, selected = false, tone, className, ref, ...rest }: TabProps) {
  return (
    <button ref={ref} type="button" role="tab" aria-selected={selected} className={cx("tab", selected && "tab--selected", className)} {...rest}>
      {tone && <span className={cx("tab__dot", `tab__dot--${tone}`)} aria-hidden="true" />}
      {label}
    </button>
  );
}
