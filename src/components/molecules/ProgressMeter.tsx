import { cx } from "../../lib/cx";
import { ProgressBar } from "../atoms/ProgressBar";
import "./ProgressMeter.css";

export type ProgressMeterProps = {
  /** Names the meter, e.g. "Línea de crédito utilizada". Also names the bar for assistive tech. */
  label: string;
  /** The numbers in text, e.g. "$380,000.00 de $500,000.00". Read aloud as the bar's value. */
  valueText: string;
  value: number;
  max?: number;
  className?: string;
};

/**
 * Molecule. A ProgressBar with its text: the label on the left, the numbers on the right and the bar
 * underneath. The numbers always stay in text, so the bar never carries the information alone.
 */
export function ProgressMeter({ label, valueText, value, max = 100, className }: ProgressMeterProps) {
  return (
    <div className={cx("progress-meter", className)}>
      <div className="progress-meter__row" aria-hidden="true">
        <span className="progress-meter__label">{label}</span>
        <span className="progress-meter__value">{valueText}</span>
      </div>
      <ProgressBar label={label} value={value} max={max} valueText={valueText} />
    </div>
  );
}
