import { useId } from "react";
import { cx } from "../../lib/cx";
import "./SegmentedControl.css";

export type Segment = { value: string; label: string; /** Status dot, always paired with the label. */ tone?: "success" | "warning" | "critical" | "neutral" };

type SegmentedControlProps = {
  legend: string;
  value: string;
  onChange: (value: string) => void;
  segments: Segment[];
  /** inverse: on a dark stage. */
  tone?: "default" | "inverse";
  className?: string;
};

/**
 * Molecule, new in Prism. A small set of mutually exclusive views. Built on native radios, so arrow
 * keys move between segments and the group has a name. The dot is decoration: the label says it all.
 */
export function SegmentedControl({ legend, value, onChange, segments, tone = "default", className }: SegmentedControlProps) {
  const name = useId();
  return (
    <fieldset className={cx("segmented", `segmented--${tone}`, className)}>
      <legend className="visually-hidden">{legend}</legend>
      {segments.map((s) => (
        <label key={s.value} className={cx("segmented__option", s.value === value && "segmented__option--selected")}>
          <input type="radio" className="segmented__input" name={name} value={s.value} checked={s.value === value} onChange={() => onChange(s.value)} />
          {s.tone && <span className={cx("segmented__dot", `segmented__dot--${s.tone}`)} aria-hidden="true" />}
          {s.label}
        </label>
      ))}
    </fieldset>
  );
}
