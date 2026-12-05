import type { InputHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import "./Radio.css";

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size">;

/**
 * Atom, new in Lux. A round option on its own, with no label. It is a native radio, so the role, the checked state,
 * the arrow keys inside a group (same `name`) and the form value come from the browser. It needs a visible label
 * or a legend next to it: give it `aria-label` or wrap it in a `label`.
 */
export function Radio({ className, ...rest }: RadioProps) {
  return <input type="radio" className={cx("radio", className)} {...rest} />;
}
