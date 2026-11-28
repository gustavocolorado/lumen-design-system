import { cx } from "../../lib/cx";
import "./EdgeLight.css";

type EdgeLightProps = {
  /** bottom: a card or banner, the light under it. top: a chip or a control, the light on its top edge. */
  edge?: "bottom" | "top";
  className?: string;
};

/**
 * Atom, new in Prism. Clara's accent light: a thin segment of the accent gradient (spring green →
 * sky blue → Clara blue) on one edge, with a soft glow of the same colors. It marks a brand moment
 * (something new, a suggested next step) and is not Clara Intelligence: the AI keeps its purple light.
 * Decorative and still; place it inside a `position: relative` parent.
 */
export function EdgeLight({ edge = "bottom", className }: EdgeLightProps) {
  return <span className={cx("edge-light", `edge-light--${edge}`, className)} aria-hidden="true" />;
}
