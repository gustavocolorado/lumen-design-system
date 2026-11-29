import { useEffect, useState } from "react";
import { cx } from "../../lib/cx";
import { prefersReducedMotion } from "../../lib/motion";
import "./Count.css";

type CountProps = {
  /** Already formatted, e.g. "$1,284,560.40". Digits roll; everything else stays put. */
  value: string;
  className?: string;
};

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Atom, new in Prism. A number that arrives by rolling, like an odometer: each digit column
 * slides to its value, the last digit first (motion.count.*). When the value changes, only the
 * digits that changed move. Screen readers get the plain value once; the columns are hidden.
 * With reduced motion the global rule makes the roll instant, so the number simply appears.
 */
export function Count({ value, className }: CountProps) {
  // With reduced motion the number is already at its value on first paint: no roll, not even a 0.01ms one.
  const [rolled, setRolled] = useState(prefersReducedMotion);
  useEffect(() => {
    if (rolled) return;
    const id = requestAnimationFrame(() => setRolled(true));
    return () => cancelAnimationFrame(id);
  }, [rolled]);

  const chars = [...value];
  const digitCount = chars.filter((c) => DIGITS.includes(c)).length;
  let seen = 0;

  return (
    <span className={cx("count", className)}>
      <span className="visually-hidden">{value}</span>
      <span className="count__glyphs" aria-hidden="true">
        {chars.map((c, i) => {
          if (!DIGITS.includes(c)) {
            return (
              <span key={i} className="count__static">
                {c}
              </span>
            );
          }
          seen += 1;
          const fromRight = digitCount - seen;
          return (
            <span key={i} className="count__digit" style={{ "--count-order": fromRight } as React.CSSProperties}>
              {/* The final digit, invisible, sizes the column: proportional figures keep their own width. */}
              <span className="count__sizer">{c}</span>
              <span className="count__strip" style={{ "--count-value": rolled ? Number(c) : 0 } as React.CSSProperties}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
