import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./IconButton.css";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  icon: LucideIcon;
  /** Required: the icon is the only cue, so the button is named by what it does ("Ampliar gráfica"). */
  label: string;
  size?: "sm" | "md";
};

/** Atom, new in Prism. A low-emphasis action shown only as an icon, with a 32 or 40px target. */
export function IconButton({ icon, label, size = "sm", className, type = "button", ...rest }: IconButtonProps) {
  return (
    <button type={type} className={cx("icon-button", `icon-button--${size}`, className)} aria-label={label} title={label} {...rest}>
      <Icon icon={icon} size={size === "sm" ? "sm" : "md"} />
    </button>
  );
}
