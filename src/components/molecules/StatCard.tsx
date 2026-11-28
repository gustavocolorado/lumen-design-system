import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Card, type CardInsight } from "../atoms/Card";
import { Count } from "../atoms/Count";
import "./StatCard.css";

type StatCardProps = {
  label: string;
  /** Already formatted: "$485,320.18". It rolls in with Count. */
  value: string;
  /** Next to the value, smaller: "de $500,000.00". */
  valueSuffix?: string;
  /** A line under the value: an account, a comparison, a Tag. */
  meta?: ReactNode;
  /**
   * accent: the one number the page is about, on Clara blue (the 10% of 60/30/10, same as the primary action).
   * One per page at most.
   */
  tone?: "default" | "accent";
  /** The insight card look (grid, halo, sparkles). Use it on a dark theme scope, like the Home row. */
  insight?: CardInsight;
  /** Top right of an insight card, e.g. a glass Tag. */
  aside?: ReactNode;
  /** Under the value, e.g. a ProgressBar. */
  footer?: ReactNode;
  /** Buttons at the bottom (medium or low emphasis: the page keeps its one high action). */
  actions?: ReactNode;
};

/** Molecule, new in Prism (Home used one-off boxes). A key number with its label and context. */
export function StatCard({ label, value, valueSuffix, meta, tone = "default", insight, aside, footer, actions }: StatCardProps) {
  return (
    <Card
      as="section"
      variant={insight ? "insight" : "default"}
      insight={insight}
      className={cx("stat-card", `stat-card--${tone}`, insight && "stat-card--insight")}
      aria-label={label}
    >
      <div className="stat-card__head">
        <p className="stat-card__label">{label}</p>
        {aside}
      </div>
      <div className="stat-card__body">
        <p className="stat-card__value">
          <Count value={value} />
          {valueSuffix && <span className="stat-card__suffix"> {valueSuffix}</span>}
        </p>
        {meta && <div className="stat-card__meta">{meta}</div>}
        {footer && <div className="stat-card__footer">{footer}</div>}
        {actions && <div className="stat-card__actions">{actions}</div>}
      </div>
    </Card>
  );
}
