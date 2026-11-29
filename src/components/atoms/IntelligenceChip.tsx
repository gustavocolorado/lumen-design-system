import "./IntelligenceChip.css";

/**
 * Atom. The Clara Intelligence chip: the sparkle mark and the word "Clara". Decorative mark; the label is text.
 * markOnly drops the label for places where the surrounding text already names the AI (e.g. a banner).
 */
export function IntelligenceChip({ label = "Clara", markOnly = false, className }: { label?: string; markOnly?: boolean; className?: string }) {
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
