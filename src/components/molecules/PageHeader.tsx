import type { ElementType, ReactNode } from "react";
import "./PageHeader.css";

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Buttons, primary last (right). */
  actions?: ReactNode;
  /** The title's heading level. 1 on a page of its own; use another one when the header sits inside content that already has headings. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};

/** Molecule, new in Lux. A page's h1, a line of context and its main actions. */
export function PageHeader({ title, description, actions, headingLevel = 1 }: PageHeaderProps) {
  const Title: ElementType = `h${headingLevel}`;
  return (
    <header className="page-header">
      <div className="page-header__text">
        <Title className="page-header__title">{title}</Title>
        {description && <p className="page-header__description">{description}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
