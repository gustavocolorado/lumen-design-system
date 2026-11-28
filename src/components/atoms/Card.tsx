import { useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { Sparkle, type LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./Card.css";

/** Where the insight decor gathers: the grid fades out from here and the halo sits here. */
export type InsightFocus = "top-right" | "bottom-right" | "bottom-left" | "top-left";
/** A decorative sparkle: position in % of the card, size, and a delay so they don't twinkle together. */
export type InsightSparkle = { x: number; y: number; size?: "sm" | "md"; delay?: number };

type Insight = {
  focus?: InsightFocus;
  /** strong: the halo of the main card on a page; soft: the others. */
  glow?: "strong" | "soft";
  sparkles?: InsightSparkle[];
  /** The card's one action, in a corner cut out of the card. */
  cornerAction?: { label: string; icon: LucideIcon; onClick?: () => void };
};

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article" | "aside";
  padding?: "none" | "md" | "lg";
  /** insight: a key card with a subtle grid, a brand halo and sparkles (decorative), and an optional corner action. */
  variant?: "default" | "insight";
  insight?: Insight;
  children: ReactNode;
};

const focusAt: Record<InsightFocus, [string, string]> = {
  "top-right": ["90%", "10%"],
  "bottom-right": ["82%", "88%"],
  "bottom-left": ["15%", "95%"],
  "top-left": ["10%", "10%"],
};

/**
 * Atom. A surface: bg.surface, radius.card and shadow.card, no border.
 * Replaces "boxes inside boxes": the surface separates from the page by tone and elevation.
 * Don't nest cards; inside a card, group with spacing or border.subtle dividers.
 *
 * variant="insight" (from design/handoff/cards-sparkle): the surface carries a grid (effect.gridLine),
 * a halo (effect.glow*) and sparkles (effect.sparkle), all decorative and aria-hidden. With a corner
 * action, the bottom-right corner is cut out for real (clip-path from the radius and size tokens), so
 * whatever is behind the card shows through. Motion uses motion.effect.* and stops with reduced motion.
 */
export function Card({ as: Tag = "div", padding = "lg", variant = "default", insight, className, style, children, ...rest }: CardProps) {
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const clip = useCutout(surfaceRef, variant === "insight" && Boolean(insight?.cornerAction));

  if (variant !== "insight") {
    return (
      <Tag className={cx("card", `card--pad-${padding}`, className)} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  const [x, y] = focusAt[insight?.focus ?? "bottom-right"];
  const corner = insight?.cornerAction;
  return (
    <Tag
      className={cx("card", "card--insight", `card--glow-${insight?.glow ?? "soft"}`, corner && "card--cut", `card--pad-${padding}`, className)}
      style={{ ...style, "--insight-x": x, "--insight-y": y } as CSSProperties}
      {...rest}
    >
      <span ref={surfaceRef} className="card__surface" aria-hidden="true" style={clip ? { clipPath: clip } : undefined}>
        <span className="card__glow" />
        <span className="card__grid" />
        {insight?.sparkles?.map((s, i) => (
          <Sparkle
            key={i}
            className={cx("card__sparkle", `card__sparkle--${s.size ?? "md"}`)}
            style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.delay ?? 0}ms` }}
          />
        ))}
      </span>
      <div className="card__content">{children}</div>
      {corner && (
        <button type="button" className="card__corner-action" aria-label={corner.label} onClick={corner.onClick}>
          <Icon icon={corner.icon} size="md" />
        </button>
      )}
    </Tag>
  );
}

/** Reads a token in px from the root, so the cut-out follows the tokens and not hard-coded numbers. */
function tokenPx(name: string) {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
}

/**
 * The cut-out corner as a clip-path, rebuilt when the card resizes. Clockwise from the top-left:
 * the card's own corners use radius.card; the hole is the corner action plus a space-2 gap around it,
 * its inner corner rounds with radius.xl + space-1 and its two mouths with space-5.
 */
function useCutout(ref: React.RefObject<HTMLSpanElement | null>, enabled: boolean) {
  const [clip, setClip] = useState<string>();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const build = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const R = tokenPx("--radius-card");
      const C = tokenPx("--size-control-lg") + tokenPx("--space-3") + 2 * tokenPx("--space-2");
      const r = tokenPx("--radius-xl") + tokenPx("--space-1");
      const f = tokenPx("--space-5");
      if (!w || !h || !C) return;
      setClip(
        `path('M ${R} 0 H ${w - R} A ${R} ${R} 0 0 1 ${w} ${R} V ${h - C - f} A ${f} ${f} 0 0 1 ${w - f} ${h - C} ` +
          `H ${w - C + r} A ${r} ${r} 0 0 0 ${w - C} ${h - C + r} V ${h - f} A ${f} ${f} 0 0 1 ${w - C - f} ${h} ` +
          `H ${R} A ${R} ${R} 0 0 1 0 ${h - R} V ${R} A ${R} ${R} 0 0 1 ${R} 0 Z')`,
      );
    };
    build();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, enabled]);
  return clip;
}

export type CardInsight = Insight;
