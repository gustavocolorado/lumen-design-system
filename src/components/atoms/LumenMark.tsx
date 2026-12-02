import type { SVGProps } from "react";

/**
 * Atom. The Lumen isotype as an icon: an orb, an open orbit and a spark, in currentColor.
 * Use it where an icon says "Lumen did this" (provenance, suggestions). Same API as the other icons.
 */
export function LumenMark(props: SVGProps<SVGSVGElement>) {
  // Lucide-style props the Icon atom passes (strokeWidth) don't apply: the mark has its own proportions.
  const { strokeWidth: _strokeWidth, ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
      <circle cx="12" cy="12" r="6.3" fill="currentColor" />
      <path d="M21.86 11.14A9.9 9.9 0 1 1 12.86 2.14" stroke="currentColor" strokeWidth="2.85" strokeLinecap="round" />
      <circle cx="19" cy="5" r="1.65" fill="currentColor" />
    </svg>
  );
}
