import { useId, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Card } from "../atoms/Card";
import "./SectionCard.css";

export type Figure = { label: string; value: string };

type SectionCardProps = {
  title: string;
  /** Key figures above the content, e.g. the totals over a chart. They wrap as the card narrows. */
  figures?: Figure[];
  /** Right side of the header: a ghost ButtonLink ("Ver todos") or a Select. */
  action?: ReactNode;
  /** "flush" lets tables and lists touch the card's edges. */
  body?: "padded" | "flush";
  className?: string;
  children: ReactNode;
};

/**
 * Molecule, new in Lux. A titled section of a page on a Card. Home repeated this header
 * (title + "Ver todos") three times as one-off markup; now it's one component.
 */
export function SectionCard({ title, figures, action, body = "padded", className, children }: SectionCardProps) {
  const id = useId();
  return (
    <Card as="section" padding="none" className={cx("section-card", className)} aria-labelledby={id}>
      <header className="section-card__header">
        <h2 id={id} className="section-card__title">
          {title}
        </h2>
        {action}
      </header>
      <div className={cx("section-card__body", `section-card__body--${body}`)}>
        {figures && (
          <dl className="section-card__figures">
            {figures.map((f) => (
              <div key={f.label} className="section-card__figure">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {children}
      </div>
    </Card>
  );
}
