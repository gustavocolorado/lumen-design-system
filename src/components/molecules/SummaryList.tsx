import { cx } from "../../lib/cx";
import { SummaryRow, type SummaryRowProps } from "./SummaryRow";
import "./SummaryList.css";

export type SummaryItem = SummaryRowProps;

/**
 * Molecule, new in Lux. Label and value pairs read as a description list: what the user is
 * about to confirm. The emphasis row (the amount) uses amount.lg and sits last.
 */
export function SummaryList({ items, className }: { items: SummaryItem[]; className?: string }) {
  return (
    <dl className={cx("summary-list", className)}>
      {items.map((item) => (
        <SummaryRow key={item.label} {...item} />
      ))}
    </dl>
  );
}
