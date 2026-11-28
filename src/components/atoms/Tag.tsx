import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./Tag.css";

export type TagStatus = "neutral" | "info" | "success" | "warning" | "critical" | "advice" | "intelligence";

type TagProps = {
  status?: TagStatus;
  /**
   * tint (default): solid tinted pill. glass: translucent tint on dark backgrounds (navy.800+).
   * glass-light: translucent tint on light backgrounds (white, #F3F5F8). Both use status text color (5.3:1+ or 4.5:1+ contrast).
   */
  variant?: "tint" | "glass" | "glass-light";
  icon?: LucideIcon;
  children: string;
  className?: string;
};

/** Atom. A record's status in 1-2 words. The label always carries the meaning; color only reinforces it. */
export function Tag({ status = "neutral", variant = "tint", icon, children, className }: TagProps) {
  return (
    <span className={cx("tag", `tag--${status}`, variant && `tag--${variant}`, className)}>
      {icon && <Icon icon={icon} size="sm" />}
      {children}
    </span>
  );
}
