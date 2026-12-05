import { useRef, type KeyboardEvent } from "react";
import { cx } from "../../lib/cx";
import "./Tabs.css";

export type TabItem = {
  id: string;
  label: string;
  /** Color of the status dot when the bar has `status="dot"`. Ignored with `status="none"`. Decoration only: the label carries the meaning. */
  tone?: "success" | "warning" | "critical" | "neutral";
};

export type TabsProps = {
  /** Names the group for screen readers, e.g. "Niveles del catálogo". */
  label: string;
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** hug: each tab is as wide as its label (default). fill: the tabs share the row width equally. */
  width?: "hug" | "fill";
  /** none: no dots (default). dot: every tab shows a status dot, colored by its `tone`. All tabs or none, never mixed. */
  status?: "none" | "dot";
  className?: string;
};

/**
 * Molecule. Switches between views: each tab stands for a section of the page. The selected tab is marked
 * with an indicator and a heavier label. Keyboard: Left and Right move between tabs (wrapping), Home and End
 * go to the first and last, and the focused tab is the only Tab stop (roving focus).
 * For choosing one value among options on the same screen, use SegmentedControl instead.
 */
export function Tabs({ label, items, value, onChange, width = "hug", status = "none", className }: TabsProps) {
  const refs = useRef(new Map<string, HTMLButtonElement>());

  const move = (index: number) => {
    const next = items[(index + items.length) % items.length];
    onChange(next.id);
    refs.current.get(next.id)?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight") move(index + 1);
    else if (e.key === "ArrowLeft") move(index - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(items.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div role="tablist" aria-label={label} className={cx("tabs", `tabs--${width}`, className)}>
      {items.map((item, i) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              if (el) refs.current.set(item.id, el);
              else refs.current.delete(item.id);
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={cx("tabs__tab", selected && "tabs__tab--selected")}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {status === "dot" && <span className={cx("tabs__dot", `tabs__dot--${item.tone ?? "neutral"}`)} aria-hidden="true" />}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
