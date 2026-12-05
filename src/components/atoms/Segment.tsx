import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Segment.css";

export type SegmentProps = {
  label: string;
  /** Status dot, always paired with the label. Decoration: the label carries the meaning. */
  dot?: "success" | "warning" | "critical" | "neutral";
  /** inverse: on a dark stage. */
  tone?: "default" | "inverse";
  /** sm 32 px, md 40 px (default), lg 48 px. */
  size?: "sm" | "md" | "lg";
  /** The visual state. `hover` shows the hover look at rest; real hover and focus also come from the pointer and the keyboard. */
  state?: "default" | "hover" | "selected";
  /** The native radio SegmentedControl puts inside: it covers the whole option, so the option is the click target. */
  children?: ReactNode;
  className?: string;
};

/**
 * Atom, new in Lux. One option of a SegmentedControl: a label in a pill with its tone, size and state.
 * It is the presentational part; the group, its radios and its sliding selection are the SegmentedControl molecule.
 */
export function Segment({ label, dot, tone = "default", size = "md", state = "default", children, className }: SegmentProps) {
  return (
    <label className={cx("segment", `segment--${tone}`, `segment--${size}`, state !== "default" && `segment--${state}`, className)}>
      {children}
      {dot && <span className={cx("segment__dot", `segment__dot--${dot}`)} aria-hidden="true" />}
      {label}
    </label>
  );
}
