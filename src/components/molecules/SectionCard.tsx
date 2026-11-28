import { useId, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Card } from "../atoms/Card";
import "./SectionCard.css";

type SectionCardProps = {
  title: string;
  /** Right side of the header: a "Ver todos" link or a Select. */
  action?: ReactNode;
  /** "flush" lets tables and lists touch the card's edges. */
  body?: "padded" | "flush";
  className?: string;
  children: ReactNode;
};

/**
 * Molecule, new in Prism. A titled section of a page on a Card. Home repeated this header
 * (title + "Ver todos") three times as one-off markup; now it's one component.
 */
export function SectionCard({ title, action, body = "padded", className, children }: SectionCardProps) {
  const id = useId();
  return (
    <Card as="section" padding="none" className={cx("section-card", className)} aria-labelledby={id}>
      <header className="section-card__header">
        <h2 id={id} className="section-card__title">
          {title}
        </h2>
        {action}
      </header>
      <div className={cx("section-card__body", `section-card__body--${body}`)}>{children}</div>
    </Card>
  );
}
