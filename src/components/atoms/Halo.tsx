import { useEffect, useState, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Halo.css";

export type HaloMode = "rest" | "sweep" | "orbit";

type HaloProps = {
  children: ReactNode;
  /**
   * rest: a quiet ring, the AI touched this.
   * sweep: one pass of light around the edge, the AI just finished something. Replays when `cue` changes.
   * orbit: the light keeps circling, the AI is working right now. Only while it really is.
   */
  mode?: HaloMode;
  /** Change it to play the sweep again (e.g. a counter bumped when the AI finishes). */
  cue?: number | string;
  /** Radius of what's inside, so the ring follows it. Defaults to radius.card. */
  shape?: "card" | "control" | "pill";
  /** Soft colored light around the edge. */
  glow?: boolean;
  className?: string;
};

/**
 * Atom, new in Prism. Clara Intelligence as light: the brand gradient drawn as a 1px ring around
 * what the AI made, with a bright trail that moves only when there's a reason (finished, working).
 * It's decoration: what the AI did is always said in text too. Reduced motion keeps the ring and
 * drops the travel.
 */
export function Halo({ children, mode = "rest", cue, shape = "card", glow = false, className }: HaloProps) {
  // Remount the trail so the sweep animation restarts whenever the cue changes.
  const [run, setRun] = useState(0);
  useEffect(() => setRun((r) => r + 1), [cue]);

  return (
    <div className={cx("halo", `halo--${mode}`, `halo--${shape}`, glow && "halo--glow", className)}>
      {glow && <span className="halo__glow" aria-hidden="true" />}
      {children}
      <span className="halo__ring" aria-hidden="true" />
      {mode !== "rest" && <span key={run} className="halo__trail" aria-hidden="true" />}
    </div>
  );
}

/** The Clara Intelligence mark as a point of light: one ring of the gradient on the dark surface. */
export function HaloOrb({ size = "md", working = false }: { size?: "sm" | "md" | "lg"; working?: boolean }) {
  return <span className={cx("halo-orb", `halo-orb--${size}`, working && "halo-orb--working")} aria-hidden="true" />;
}
