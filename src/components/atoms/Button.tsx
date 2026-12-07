import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import { Spinner } from "./Spinner";
import "./Button.css";

/**
 * Emphasis levels (the pyramid): high = primary (one per view); medium = tonal, secondary;
 * low = ghost. Destructive is high and replaces primary. Inverse variants are the same levels on dark.
 */
export type ButtonVariant =
  | "primary"
  | "tonal"
  /** Medium, in the AI light color: the action on a Lumen suggestion (accept, use this value). */
  | "aiLightSecondary"
  | "secondary"
  | "ghost"
  | "destructive"
  | "inversePrimary"
  | "inverseSecondary"
  | "inverseGhost"
  /** Confirms the AI's work. Dark pill meant to sit inside a Halo (shape="pill"). */
  | "aiLight";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  iconStart?: LucideIcon;
  iconEnd?: LucideIcon;
  /** Replaces the label with a spinner and keeps the button's width. */
  loading?: boolean;
  children: ReactNode;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

/** A link that looks like a Button: for going somewhere ("Ver todos"). Actions stay a Button. */
export function ButtonLink({ variant = "ghost", size = "md", className, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={cx("button", `button--${variant}`, `button--${size}`, className)} {...rest}>
      <span className="button__content">
        <span>{children}</span>
      </span>
    </a>
  );
}

/** Atom. Infinitive verb, 3 words max: "Pagar factura". One high-emphasis (primary) action per view. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", iconStart, iconEnd, loading, disabled, className, children, type = "button", ...rest },
  ref,
) {
  const iconSize = size === "lg" ? "md" : "sm";
  return (
    <button
      ref={ref}
      type={type}
      className={cx("button", `button--${variant}`, `button--${size}`, loading && "button--loading", className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span className="button__content">
        {iconStart && <Icon icon={iconStart} size={iconSize} />}
        <span>{children}</span>
        {iconEnd && <Icon icon={iconEnd} size={iconSize} />}
      </span>
      {loading && <Spinner size="sm" className="button__spinner" label={null} />}
    </button>
  );
});
