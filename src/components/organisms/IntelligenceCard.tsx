import { useEffect, useId, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import { Card, type InsightSparkle } from "../atoms/Card";
import "./IntelligenceCard.css";

export type Insight = {
  /** What Clara noticed. One short sentence, no final period. */
  title: string;
  /** Why it matters or what to do about it. One sentence. */
  description: string;
};

type IntelligenceCardProps = {
  insights: Insight[];
  /** Medium action in the cut-out corner, with an arrow: where the insight leads. Default "Revisar". */
  actionLabel?: string;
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
 * sparkle chip says the AI wrote it, each insight is a title with a short paragraph, the dots move between insights
 * (each a 24px target, the current one marked aria-current) and the cut-out corner leads to the detail.
 * Insights rotate on their own (every 6s) and pause on hover, on focus, with the pause button
 * (WCAG 2.2.2) and with reduced motion. While rotating the text isn't announced; when the user picks
 * an insight it is, politely.
 */
const ROTATE_MS = 6000; // motion.effect.rotate from tokens
export function IntelligenceCard({ insights, actionLabel = "Revisar", onAction, className }: IntelligenceCardProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const textId = useId();
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const rotating = insights.length > 1 && !paused && !held && !reduced;

  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % insights.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [rotating, insights.length]);
  return (
    <Card
      as="section"
      variant="insight"
      aria-label="Clara Intelligence"
      className={cx("intelligence-card", className)}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
      insight={{
        focus: "bottom-right",
        glow: "strong",
        sparkles,
        orbit: true,
        corner: (
          <>
            {/* PLAYGROUND: the card's own corner buttons (handoff look), not the system Button yet. */}
            <button type="button" className="card__corner-action" onClick={onAction}>
              {actionLabel}
              <Icon icon={ArrowUpRight} size="md" />
            </button>
          </>
        ),
      }}
    >
      <div className="intelligence-card__head">
        <span className="intelligence-card__chip">
          {/* In the logo's style (a concave four-point star cut out of a circle) but not the logo: the
              circle is the Intelligence gradient and has no notch. */}
          <span className="intelligence-card__mark" aria-hidden="true" />
          Clara Intelligence
        </span>
      </div>
      <div className="intelligence-card__body">
        <div id={textId} className="intelligence-card__text" aria-live={picked && !rotating ? "polite" : "off"} aria-atomic="true">
          <div key={current} className="intelligence-card__line">
            <p className="intelligence-card__title">{insights[current].title}</p>
            <p className="intelligence-card__description">{insights[current].description}</p>
          </div>
        </div>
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
                onClick={() => {
                  setCurrent(i);
                  setPicked(true);
                }}
              >
                <span />
              </button>
            ))}
            <button
              type="button"
              className="intelligence-card__dot intelligence-card__toggle"
              aria-label={paused ? "Reanudar insights" : "Pausar insights"}
              onClick={() => setPaused((p) => !p)}
            >
              <Icon icon={paused ? Play : Pause} size="sm" />
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
