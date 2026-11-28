import { cx } from "../../lib/cx";
import "./ProgressBar.css";

type ProgressBarProps = {
  /** Names the bar for assistive tech, e.g. "Línea de crédito utilizada". */
  label: string;
  value: number;
  max?: number;
  /** Read aloud instead of the bare percentage, e.g. "$380,000.00 de $500,000.00". */
  valueText?: string;
  className?: string;
};

/**
 * Atom, new in Prism. How much of something is used. A real progressbar; the numbers are always
 * shown in text next to it too, so the bar never carries the information alone.
 */
export function ProgressBar({ label, value, max = 100, valueText, className }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      className={cx("progress-bar", className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText}
    >
      <span className="progress-bar__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
