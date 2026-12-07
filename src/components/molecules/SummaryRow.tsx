import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./SummaryRow.css";

export type SummaryRowProps = {
  label: string;
  value: ReactNode;
  /** The row that matters most, usually the total: the value takes the amount style. */
  emphasis?: boolean;
};

/** Molecule. One label and value pair. It renders `dt` and `dd`, so it goes inside a `dl`: use SummaryList. */
export function SummaryRow({ label, value, emphasis }: SummaryRowProps) {
  return (
    <div className={cx("summary-list__row", emphasis && "summary-list__row--emphasis")}>
      <dt className="summary-list__label">{label}</dt>
      <dd className="summary-list__value">{value}</dd>
    </div>
  );
}
