import { useId, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../lib/motion";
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
  /** Optional visible label above the control, e.g. "Label". Without it, the control shows no text of its own. */
  label?: string;
  /** sm 32 px, md 40 px (default), lg 48 px option height. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Molecule, new in Prism. A small set of mutually exclusive views. Built on native radios, so arrow
 * keys move between segments and the group has a name. The dot is decoration: the label says it all.
 */
export function SegmentedControl({ legend, value, onChange, segments, tone = "default", label, size = "md", className }: SegmentedControlProps) {
  const name = useId();
  const groupRef = useRef<HTMLFieldSetElement>(null);
  // The selected option's box, so one thumb can slide between options instead of each option changing color at once.
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const [ready, setReady] = useState(false);
  // With reduced motion (the site's switch or the system), the thumb jumps to its place: no slide.
  const [reduced] = useReducedMotion();
  useLayoutEffect(() => {
    const measure = () => {
      const sel = groupRef.current?.querySelector<HTMLElement>(".segmented__option--selected");
      if (sel) setThumb({ x: sel.offsetLeft, w: sel.offsetWidth });
    };
    measure();
    // Animate from the second measure on: the first placement is instant, no slide on mount.
    setReady(true);
    window.addEventListener("resize", measure);
    // Measure again whenever the control gets its size (e.g. its section was hidden and is shown now).
    const ro = typeof ResizeObserver !== "undefined" && groupRef.current ? new ResizeObserver(measure) : null;
    if (ro && groupRef.current) ro.observe(groupRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [value, segments]);
  return (
    <div className="segmented-field">
      {label && <span className={cx("segmented__label", tone === "inverse" && "segmented__label--inverse")}>{label}</span>}
    <fieldset ref={groupRef} className={cx("segmented", `segmented--${tone}`, `segmented--${size}`, ready && !reduced && "segmented--animated", className)}>
      <legend className="visually-hidden">{legend}</legend>
      {thumb && <span className="segmented__thumb" aria-hidden="true" style={{ transform: `translateX(${thumb.x}px)`, width: thumb.w }} />}
      {segments.map((s) => (
        <label key={s.value} className={cx("segmented__option", s.value === value && "segmented__option--selected")}>
          <input type="radio" className="segmented__input" name={name} value={s.value} checked={s.value === value} onChange={() => onChange(s.value)} />
          {s.tone && <span className={cx("segmented__dot", `segmented__dot--${s.tone}`)} aria-hidden="true" />}
          {s.label}
        </label>
      ))}
    </fieldset>
    </div>
  );
}
