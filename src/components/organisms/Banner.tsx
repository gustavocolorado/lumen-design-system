import type { ReactNode } from "react";
import { Megaphone, Sparkles, X } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./Banner.css";

type BannerProps = {
  variant?: "info" | "intelligence";
  /** Small label above the title, e.g. "Clara Intelligence". */
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  /** Buttons. On the intelligence variant use the inverse button variants. */
  actions?: ReactNode;
  onDismiss?: () => void;
  className?: string;
};

/**
 * Organism. A page-level announcement, one per page at most.
 * The intelligence variant changed: navy surface with the gradient as a hairline and icon,
 * instead of text on the gradient (white on its magenta end is 3.65:1 and fails AA).
 * The "featured" (teal) variant is cut: nothing in Home or the invoice flow uses it.
 */
export function Banner({ variant = "info", eyebrow, title, description, actions, onDismiss, className }: BannerProps) {
  return (
    <section className={cx("banner", `banner--${variant}`, className)} aria-label={eyebrow ?? title}>
      <span className="banner__mark" aria-hidden="true">
        <Icon icon={variant === "intelligence" ? Sparkles : Megaphone} size="md" />
      </span>
      <div className="banner__body">
        {eyebrow && <p className="banner__eyebrow">{eyebrow}</p>}
        <p className="banner__title">{title}</p>
        {description && <p className="banner__description">{description}</p>}
      </div>
      {actions && <div className="banner__actions">{actions}</div>}
      {onDismiss && (
        <button type="button" className="banner__dismiss" onClick={onDismiss} aria-label="Cerrar anuncio">
          <Icon icon={X} size="sm" />
        </button>
      )}
    </section>
  );
}
