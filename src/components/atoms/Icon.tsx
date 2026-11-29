import type { LucideIcon } from "lucide-react";

export type IconSize = "xs" | "sm" | "md" | "lg";

type IconProps = {
  icon: LucideIcon;
  size?: IconSize;
  /** Give a label only when the icon is the sole carrier of meaning. Otherwise it's hidden from assistive tech. */
  label?: string;
  className?: string;
};

/** Atom. Every icon in Prism goes through here so sizes come from size.icon.* and decorative icons stay silent. */
export function Icon({ icon: Glyph, size = "md", label, className }: IconProps) {
  return (
    <Glyph
      className={className}
      // Sizes come from the size.icon tokens (CSS variables), never from pixel literals.
      style={{ width: `var(--size-icon-${size})`, height: `var(--size-icon-${size})`, flex: "none" }}
      strokeWidth={size === "xs" || size === "sm" ? 2 : 1.75}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
    />
  );
}
