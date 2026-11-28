import { Children, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Sequence.css";

type SequenceProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Atom, new in Prism. Brings a page's sections in, in reading order: each one rises 8px and
 * settles (motion.easing.arrival), motion.sequence.stagger apart. Solid things arrive by moving,
 * never by a long fade. It runs once, on arrival; with reduced motion everything is simply there.
 */
export function Sequence({ children, className }: SequenceProps) {
  return (
    <div className={cx("sequence", className)}>
      {Children.toArray(children).map((child, i) => (
        <div key={i} className="sequence__item" style={{ "--sequence-index": i } as CSSProperties}>
          {child}
        </div>
      ))}
    </div>
  );
}
