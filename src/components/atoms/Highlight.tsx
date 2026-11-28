import type { ReactNode } from "react";
import "./Highlight.css";

/**
 * Atom, new in Prism. The accent (spring green, the website's color) as a marker stroke behind
 * a few words. It's the 10% in the 60/30/10 color split: one per screen at most, never on
 * status or on links. Text stays accent.fg (navy) in both modes so it keeps 12:1 on the green.
 */
export function Highlight({ children }: { children: ReactNode }) {
  return <mark className="highlight">{children}</mark>;
}
