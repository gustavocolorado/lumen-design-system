import type { ReactNode } from "react";
import "./Highlight.css";

/**
 * Atom, new in Prism. Sky blue (brand "soft fills") as a marker stroke behind a few words.
 * One per screen at most, never on status or on links. On dark surfaces the text turns navy
 * (accent.onHighlight) so it keeps its contrast on the sky blue.
 */
export function Highlight({ children }: { children: ReactNode }) {
  return <mark className="highlight">{children}</mark>;
}
