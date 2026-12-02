import { useId } from "react";
import { AlertTriangle, CheckCircle2, CircleAlert } from "lucide-react";
import { LumenMark } from "../atoms/LumenMark";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./ValidationSummary.css";

export type ValidationItem = {
  /** Field key, passed back to onSelect so the screen can focus the field. */
  key: string;
  label: string;
  detail: string;
  severity: "review" | "mismatch";
};

type ValidationSummaryProps = {
  items: ValidationItem[];
  /** Fields Lumen read with high confidence, for the "all good" count. */
  confidentCount: number;
  onSelect: (key: string) => void;
  /** Id for the heading, so the screen can move focus to it when reading finishes. */
  headingId?: string;
  className?: string;
};

/* Title, meta line and order are the component's contract on every platform. */
export function summaryTitle(count: number) {
  if (count === 0) return "Lumen leyó todo con confianza";
  return count === 1 ? "1 dato necesita tu revisión" : `${count} datos necesitan tu revisión`;
}

export function summaryMeta(confidentCount: number, flagged: number) {
  const read = `${confidentCount} ${confidentCount === 1 ? "dato leído" : "datos leídos"} con confianza alta.`;
  return flagged > 0 ? `${read} Revisa el resto antes de pagar.` : read;
}

/** Mismatches go first: they're the ones that cost money. */
export function sortBySeverity<T extends { severity: "review" | "mismatch" }>(items: T[]) {
  return [...items].sort((a, b) => (a.severity === b.severity ? 0 : a.severity === "mismatch" ? -1 : 1));
}

/**
 * Organism, new in Prism. The review's table of contents: what Lumen read well, what needs a look and
 * what doesn't add up. Each item jumps to its field. Mismatches go first: they're the ones that cost money.
 */
export function ValidationSummary({ items, confidentCount, onSelect, headingId, className }: ValidationSummaryProps) {
  const autoId = useId();
  const titleId = headingId ?? autoId;
  const sorted = sortBySeverity(items);
  const title = summaryTitle(items.length);

  return (
    <section className={cx("validation-summary", items.length === 0 && "validation-summary--clear", className)} aria-labelledby={titleId}>
      <header className="validation-summary__head">
        <Icon icon={items.length === 0 ? CheckCircle2 : LumenMark} size="md" className="validation-summary__icon" />
        <div>
          <h2 id={titleId} className="validation-summary__title" tabIndex={-1}>
            {title}
          </h2>
          <p className="validation-summary__meta">{summaryMeta(confidentCount, items.length)}</p>
        </div>
      </header>
      {sorted.length > 0 && (
        <ul className="validation-summary__list">
          {sorted.map((item) => (
            <li key={item.key}>
              <button type="button" className={cx("validation-summary__item", `validation-summary__item--${item.severity}`)} onClick={() => onSelect(item.key)}>
                <Icon icon={item.severity === "mismatch" ? CircleAlert : AlertTriangle} size="sm" />
                <span className="validation-summary__text">
                  <span className="validation-summary__label">{item.label}</span>
                  <span className="validation-summary__detail">{item.detail}</span>
                </span>
                <span className="validation-summary__go">Revisar</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
