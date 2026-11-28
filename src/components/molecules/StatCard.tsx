import type { ReactNode } from "react";
import { Card } from "../atoms/Card";
import "./StatCard.css";

type StatCardProps = {
  label: string;
  /** Already formatted: "$485,320.18". */
  value: string;
  /** A line under the value: an account, a comparison, a Tag. */
  meta?: ReactNode;
};

/** Molecule, new in Prism (Home used one-off boxes). A key number with its label and context. */
export function StatCard({ label, value, meta }: StatCardProps) {
  return (
    <Card as="section" className="stat-card" aria-label={label}>
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
      {meta && <div className="stat-card__meta">{meta}</div>}
    </Card>
  );
}
