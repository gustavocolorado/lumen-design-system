import { cx } from "../../lib/cx";
import "./EdgeLight.css";

type EdgeLightProps = {
  /** bottom: a card or banner, the light under it. top: a chip, the light on its top edge. */
  edge?: "bottom" | "top";
  className?: string;
};

/**
 * Atom, new in Prism. Clara Intelligence's light at rest on one edge: a thin segment of the
 * Intelligence gradient (yellow → spring green → sky blue → Clara blue) with a soft glow of the same
 * colors. It marks what Clara suggests (a next step, a quiet suggestion). Decorative and still;
 * place it inside a `position: relative` parent.
 */
export function EdgeLight({ edge = "bottom", className }: EdgeLightProps) {
  return <span className={cx("edge-light", `edge-light--${edge}`, className)} aria-hidden="true" />;
}
