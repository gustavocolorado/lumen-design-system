import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./Tag.css";

export type TagStatus = "neutral" | "info" | "success" | "warning" | "critical" | "advice" | "intelligence";

type TagProps = {
  status?: TagStatus;
  /**
   * tint (default): solid tinted pill. glass: a translucent tint that lets an insight card's surface
   * through (glass.* tokens), with the status text color. Glass exists for neutral, info, success and
   * critical; other statuses fall back to tint.
   */
  variant?: "tint" | "glass";
  icon?: LucideIcon;
  children: string;
  className?: string;
};

/** Atom. A record's status in 1-2 words. The label always carries the meaning; color only reinforces it. */
export function Tag({ status = "neutral", variant = "tint", icon, children, className }: TagProps) {
  return (
    <span className={cx("tag", `tag--${status}`, variant === "glass" && "tag--glass", className)}>
      {icon && <Icon icon={icon} size="sm" />}
      {children}
    </span>
  );
}
