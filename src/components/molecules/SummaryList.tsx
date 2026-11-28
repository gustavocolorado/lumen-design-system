import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./SummaryList.css";

export type SummaryItem = { label: string; value: ReactNode; emphasis?: boolean };

/**
 * Molecule, new in Prism. Label and value pairs read as a description list: what the user is
 * about to confirm. The emphasis row (the amount) uses amount.lg and sits last.
 */
export function SummaryList({ items, className }: { items: SummaryItem[]; className?: string }) {
  return (
    <dl className={cx("summary-list", className)}>
      {items.map((item) => (
        <div key={item.label} className={cx("summary-list__row", item.emphasis && "summary-list__row--emphasis")}>
          <dt className="summary-list__label">{item.label}</dt>
          <dd className="summary-list__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
