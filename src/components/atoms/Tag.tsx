import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./Tag.css";

export type TagStatus = "neutral" | "info" | "success" | "warning" | "critical" | "advice" | "intelligence";

type TagProps = {
  status?: TagStatus;
  icon?: LucideIcon;
  children: string;
  className?: string;
};

/** Atom. A record's status in 1-2 words. The label always carries the meaning; color only reinforces it. */
export function Tag({ status = "neutral", icon, children, className }: TagProps) {
  return (
    <span className={cx("tag", `tag--${status}`, className)}>
      {icon && <Icon icon={icon} size="sm" />}
      {children}
    </span>
  );
}
