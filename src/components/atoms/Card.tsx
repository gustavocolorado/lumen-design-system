import { useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { Sparkle } from "lucide-react";
import { cx } from "../../lib/cx";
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
  /** What the decorations are drawn as. circles (default): three small dots inside soft discs, Lumen's orb: the positions in `sparkles` first, then the focus point's presets to make three,
   *  snapped to the nearest crossing of the grid lines and kept inside the card. sparkle: the four-point stars at the positions in `sparkles`. */
  mark?: "sparkle" | "circles";
  /** Lumen's light orbiting the card's outline, cut-out corner included. */
  orbit?: boolean;
  /** Actions in a corner cut out of the card; the cut follows their size. */
  corner?: ReactNode;
};

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article" | "aside";
  padding?: "none" | "md" | "lg";
  /** insight: a key card with a subtle grid, a brand halo and sparkles (decorative), and an optional corner action. */
  variant?: "default" | "insight";
  insight?: Insight;
  children: ReactNode;
};

/** Three scattered circles per focus point, placed where the grid is still visible. Card snaps them to the grid. */
const circleMarks: Record<InsightFocus, InsightSparkle[]> = {
  "top-right": [{ x: 86, y: 22, size: "md", delay: 0 }, { x: 64, y: 12, size: "sm", delay: 1800 }, { x: 92, y: 58, size: "sm", delay: 3200 }],
  "bottom-right": [{ x: 80, y: 82, size: "md", delay: 0 }, { x: 92, y: 50, size: "sm", delay: 1800 }, { x: 62, y: 92, size: "sm", delay: 3200 }],
  "bottom-left": [{ x: 19, y: 86, size: "md", delay: 0 }, { x: 8, y: 56, size: "sm", delay: 1800 }, { x: 40, y: 94, size: "sm", delay: 3200 }],
  "top-left": [{ x: 14, y: 20, size: "md", delay: 0 }, { x: 36, y: 10, size: "sm", delay: 1800 }, { x: 8, y: 56, size: "sm", delay: 3200 }],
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
  const cornerRef = useRef<HTMLDivElement>(null);
  const { clip, ring } = useCutout(surfaceRef, cornerRef, variant === "insight" && Boolean(insight?.corner));

  if (variant !== "insight") {
    return (
      <Tag className={cx("card", `card--pad-${padding}`, className)} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  const [x, y] = focusAt[insight?.focus ?? "bottom-right"];
  const corner = insight?.corner;
  // Circles by default, always three: the caller's positions first, completed from the focus point's presets. An explicit empty `sparkles` list means no decoration at all.
  const circles = (insight?.mark ?? "circles") === "circles";
  const own = insight?.sparkles ?? [];
  const marks = circles
    ? own.length === 0 && insight?.sparkles
      ? []
      : [...own, ...circleMarks[insight?.focus ?? "bottom-right"]].slice(0, 3)
    : own;
  return (
    <Tag
      className={cx("card", "card--insight", `card--glow-${insight?.glow ?? "soft"}`, Boolean(corner) && "card--cut", insight?.orbit && "card--orbit", `card--pad-${padding}`, className)}
      style={{ ...style, "--insight-x": x, "--insight-y": y } as CSSProperties}
      {...rest}
    >
      <span ref={surfaceRef} className="card__surface" aria-hidden="true" style={clip ? { clipPath: clip } : undefined}>
        <span className="card__glow" />
        <span className="card__grid" />
        {marks.map((s, i) => {
          const place = { left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.delay ?? 0}ms` };
          return circles ? (
            <span
              key={i}
              className={cx("card__circle", `card__circle--${s.size ?? "md"}`)}
              style={{ "--at-x": `${s.x}%`, "--at-y": `${s.y}%`, animationDelay: place.animationDelay } as CSSProperties}
            />
          ) : (
            <Sparkle key={i} className={cx("card__sparkle", `card__sparkle--${s.size ?? "md"}`)} style={place} />
          );
        })}
      </span>
      {insight?.orbit && ring && (
        <>
          <span className="card__orbit-ring" aria-hidden="true" style={{ clipPath: ring }} />
          <span className="card__orbit-trail" aria-hidden="true" style={{ clipPath: ring }}>
            <span className="card__orbit-beam" />
          </span>
        </>
      )}
      <div className="card__content">{children}</div>
      {corner && (
        <div ref={cornerRef} className="card__corner">
          {corner}
        </div>
      )}
    </Tag>
  );
}

/** Reads a token in px from the root, so the cut-out follows the tokens and not hard-coded numbers. */
function tokenPx(name: string) {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
}

/**
 * The cut-out corner as a clip-path, rebuilt when the card or its corner actions resize. Clockwise from
 * the top-left: the card's own corners use radius.card; the hole is the corner actions plus a space-2 gap
 * around them, its inner corner rounds with radius.xl + space-1 and its two mouths with space-5.
 */
function useCutout(ref: React.RefObject<HTMLSpanElement | null>, cornerRef: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [paths, setPaths] = useState<{ clip?: string; ring?: string }>({});
  useLayoutEffect(() => {
    const el = ref.current;
    const cornerEl = cornerRef.current;
    if (!enabled || !el || !cornerEl) return;
    const build = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const R = tokenPx("--radius-card");
      const gap = 2 * tokenPx("--space-2");
      const Cw = cornerEl.offsetWidth + gap;
      const Ch = cornerEl.offsetHeight + gap;
      const r = tokenPx("--radius-xl") + tokenPx("--space-1");
      const f = tokenPx("--space-5");
      if (!w || !h || !Cw) return;
      // The outline inset by d: card corners and mouths shrink, the hole's inner corner grows.
      const outline = (d: number) => {
        const [L, T, Rt, B] = [d, d, w - d, h - d];
        const [hx, hy, Rc, F, r2] = [w - Cw - d, h - Ch - d, R - d, f - d, r + d];
        return (
          `M ${L + Rc} ${T} H ${Rt - Rc} A ${Rc} ${Rc} 0 0 1 ${Rt} ${T + Rc} V ${hy - F} A ${F} ${F} 0 0 1 ${Rt - F} ${hy} ` +
          `H ${hx + r2} A ${r2} ${r2} 0 0 0 ${hx} ${hy + r2} V ${B - F} A ${F} ${F} 0 0 1 ${hx - F} ${B} ` +
          `H ${L + Rc} A ${Rc} ${Rc} 0 0 1 ${L} ${B - Rc} V ${T + Rc} A ${Rc} ${Rc} 0 0 1 ${L + Rc} ${T} Z`
        );
      };
      const stroke = 1.5;
      setPaths({ clip: `path('${outline(0)}')`, ring: `path(evenodd, '${outline(0)} ${outline(stroke)}')` });
    };
    build();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(build);
    ro.observe(el);
    ro.observe(cornerEl);
    return () => ro.disconnect();
  }, [ref, cornerRef, enabled]);
  return paths;
}

export type CardInsight = Insight;
