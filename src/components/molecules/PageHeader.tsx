import type { ReactNode } from "react";
import "./PageHeader.css";

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Buttons, primary last (right). */
  actions?: ReactNode;
};

/** Molecule, new in Prism. A page's h1, a line of context and its main actions. */
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="page-header__text">
        <h1 className="page-header__title">{title}</h1>
        {description && <p className="page-header__description">{description}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
