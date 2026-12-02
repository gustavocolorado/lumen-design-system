import "./IntelligenceChip.css";

/** The simple Lumen sparkle: the chip's star alone, without the circle, in the Intelligence green. Decorative. */
export function LumenSpark({ className }: { className?: string }) {
  return <span className={["lumen-spark", className].filter(Boolean).join(" ")} aria-hidden="true" />;
}

/**
 * Atom. The Lumen chip: the sparkle mark and the word "Lumen". Decorative mark; the label is text.
 * markOnly drops the label for places where the surrounding text already names the AI (e.g. a banner).
 */
export function IntelligenceChip({ label = "Lumen", markOnly = false, className }: { label?: string; markOnly?: boolean; className?: string }) {
  const mark = (
    // In the logo's style (a concave four-point star cut out of a circle) but not the logo.
    <span className="intelligence-chip__mark" aria-hidden="true" />
  );
  if (markOnly) return <span className={["intelligence-chip", className].filter(Boolean).join(" ")}>{mark}</span>;
  return (
    <span className={["intelligence-chip", className].filter(Boolean).join(" ")}>
      {mark}
      {label}
    </span>
  );
}
