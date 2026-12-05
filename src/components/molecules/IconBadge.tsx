import { cx } from "../../lib/cx";
import { Icon, type IconComponent } from "../atoms/Icon";
import "./IconBadge.css";

export type IconBadgeSurface = "surface" | "selected";

type IconBadgeProps = {
  icon: IconComponent;
  /** The zone the badge sits on: "surface" (default) draws the circle in bg.selected; "selected" draws it in bg.surface so it stays visible. */
  surface?: IconBadgeSurface;
  className?: string;
};

/**
 * Molecule. The 48 px circle that holds one 24 px icon, such as the Upload icon of FileUpload.
 * It is decorative: the text next to it says what it means.
 */
export function IconBadge({ icon, surface = "surface", className }: IconBadgeProps) {
  return (
    <span className={cx("icon-badge", `icon-badge--on-${surface}`, className)} aria-hidden="true">
      <Icon icon={icon} size="lg" />
    </span>
  );
}
