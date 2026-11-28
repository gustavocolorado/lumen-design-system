import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Card } from "../atoms/Card";
import { Count } from "../atoms/Count";
import "./StatCard.css";

type StatCardProps = {
  label: string;
  /** Already formatted: "$485,320.18". It rolls in with Count. */
  value: string;
  /** A line under the value: an account, a comparison, a Tag. */
  meta?: ReactNode;
  /**
   * accent: the one number the page is about, on Clara blue (the 10% of 60/30/10, same as the primary action).
   * One per page at most.
   */
  tone?: "default" | "accent";
};

/** Molecule, new in Prism (Home used one-off boxes). A key number with its label and context. */
export function StatCard({ label, value, meta, tone = "default" }: StatCardProps) {
  return (
    <Card as="section" className={cx("stat-card", `stat-card--${tone}`)} aria-label={label}>
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">
        <Count value={value} />
      </p>
      {meta && <div className="stat-card__meta">{meta}</div>}
    </Card>
  );
}
