import type { ReactNode } from "react";
import "./Highlight.css";

/**
 * Atom, new in Prism. Spring green (the website's call-to-action color, part of the 10%) as a
 * marker stroke behind a few words. One per screen at most, never on status or on links.
 * Text is navy (accent.onHighlight) so it keeps 12:1 on the green in both modes.
 */
export function Highlight({ children }: { children: ReactNode }) {
  return <mark className="highlight">{children}</mark>;
}
