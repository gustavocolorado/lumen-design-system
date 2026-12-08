import type { ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./Accordion.css";

export type AccordionItem = { id: string; title: string; content: ReactNode };

/**
 * Molecule, new in Lux. Sections that open and close one by one, for long information that most people skip.
 * Each one is a native `details`, so the keyboard and the open state come from the browser. Several can be open.
 */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  return (
    <div className={cx("accordion", className)}>
      {items.map((item) => (
        <details key={item.id} className="accordion__item">
          <summary className="accordion__summary">
            {item.title}
            <Icon icon={Plus} size="sm" className="accordion__icon accordion__icon--open" />
            <Icon icon={Minus} size="sm" className="accordion__icon accordion__icon--close" />
          </summary>
          <div className="accordion__content">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
