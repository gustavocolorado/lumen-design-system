import { useId, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { cx } from "../../lib/cx";
import { Card, type InsightSparkle } from "../atoms/Card";
import { Icon } from "../atoms/Icon";
import "./IntelligenceCard.css";

type IntelligenceCardProps = {
  /** One sentence each: what Clara noticed and why it matters. */
  insights: string[];
  /** The corner action: where the insight leads, e.g. "Revisar sugerencias". */
  actionLabel: string;
  onAction?: () => void;
  className?: string;
};

const sparkles: InsightSparkle[] = [
  { x: 69, y: 50, size: "md", delay: 0 },
  { x: 86, y: 30, size: "sm", delay: 1600 },
  { x: 57, y: 80, size: "sm", delay: 3100 },
];

/**
 * Organism, new in Prism (design/handoff/cards-sparkle). Clara Intelligence's insight card: the
 * sparkle chip says the AI wrote it, the insight reads as one sentence, the dots move between insights
 * (each a 24px target, the current one marked aria-current) and the cut-out corner leads to the detail.
 * Insights only change when the user asks: no autoplay, so nothing moves text out from under anyone.
 */
export function IntelligenceCard({ insights, actionLabel, onAction, className }: IntelligenceCardProps) {
  const [current, setCurrent] = useState(0);
  const textId = useId();
  return (
    <Card
      as="section"
      variant="insight"
      aria-label="Clara Intelligence"
      className={cx("intelligence-card", className)}
      insight={{ focus: "bottom-right", glow: "strong", sparkles, cornerAction: { label: actionLabel, icon: ArrowUpRight, onClick: onAction } }}
    >
      <span className="intelligence-card__chip">
        <Icon icon={Sparkles} size="sm" className="intelligence-card__chip-icon" />
        Clara Intelligence
      </span>
      <div className="intelligence-card__body">
        {insights.length > 1 && (
          <div className="intelligence-card__dots" role="group" aria-label="Insights">
            {insights.map((_, i) => (
              <button
                key={i}
                type="button"
                className="intelligence-card__dot"
                aria-label={`Insight ${i + 1} de ${insights.length}`}
                aria-current={i === current ? "true" : undefined}
                aria-controls={textId}
                onClick={() => setCurrent(i)}
              >
                <span />
              </button>
            ))}
          </div>
        )}
        <p id={textId} className="intelligence-card__text" aria-live="polite">
          {insights[current]}
        </p>
      </div>
    </Card>
  );
}
