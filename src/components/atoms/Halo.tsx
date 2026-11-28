import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Halo.css";

export type HaloMode = "rest" | "sweep" | "orbit";

type HaloProps = {
  children: ReactNode;
  /**
   * rest: a quiet ring, the AI touched this.
   * sweep: one pass of light along the edge, the AI just finished something. Replays when `cue` changes.
   * orbit: the light keeps travelling the edge, the AI is working right now. Only while it really is.
   */
  mode?: HaloMode;
  /** Change it to play the sweep again (e.g. a counter bumped when the AI finishes). */
  cue?: number | string;
  /** Radius of what's inside, so the ring follows it. Defaults to radius.card. */
  shape?: "card" | "control" | "pill";
  /** Soft colored light around the edge. */
  glow?: boolean;
  /** The quiet gradient ring. Off for things that only flash once (a value Clara just read). */
  ring?: boolean;
  /** Wait before the sweep starts, e.g. to stagger fields as Clara finds them. */
  delay?: string;
  /** A gap in the top edge, in px from the left, where a floated field label sits, so the light never crosses it. */
  notch?: { left: number; width: number };
  className?: string;
};

/**
 * Atom, new in Prism. Clara Intelligence as light: the brand gradient drawn as a ring around what
 * the AI made, and a beam of light that travels along that edge only when there's a reason
 * (working, just finished). The beam is a still conic gradient rotating behind a ring-shaped mask,
 * so the light follows the stroke of any shape. It's decoration: what the AI did is always said in
 * text too. Reduced motion keeps the ring and drops the travel.
 */
export function Halo({ children, mode = "rest", cue, shape = "card", glow = false, ring = true, delay, notch, className }: HaloProps) {
  // Remount the trail so the sweep animation restarts whenever the cue changes.
  const [run, setRun] = useState(0);
  useEffect(() => setRun((r) => r + 1), [cue]);

  const style = {
    ...(delay ? { "--halo-delay": delay } : {}),
    ...(notch ? { "--halo-notch-left": `${notch.left}px`, "--halo-notch-width": `${notch.width}px` } : {}),
  } as CSSProperties;

  return (
    <div className={cx("halo", `halo--${mode}`, `halo--${shape}`, glow && "halo--glow", notch && "halo--notched", className)} style={style}>
      {glow && <span className="halo__glow" aria-hidden="true" />}
      {children}
      {ring && <span className="halo__ring" aria-hidden="true" />}
      {mode !== "rest" && (
        <span key={run} className="halo__trail" aria-hidden="true">
          <span className="halo__beam" />
        </span>
      )}
    </div>
  );
}
