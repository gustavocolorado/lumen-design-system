import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Card.css";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article" | "aside";
  padding?: "none" | "md" | "lg";
  children: ReactNode;
};

/**
 * Atom. A surface: bg.surface, radius.card and shadow.card, no border.
 * Replaces "boxes inside boxes": the surface separates from the page by tone and elevation.
 * Don't nest cards; inside a card, group with spacing or border.subtle dividers.
 */
export function Card({ as: Tag = "div", padding = "lg", className, children, ...rest }: CardProps) {
  return (
    <Tag className={cx("card", `card--pad-${padding}`, className)} {...rest}>
      {children}
    </Tag>
  );
}
