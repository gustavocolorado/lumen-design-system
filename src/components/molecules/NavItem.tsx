import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./NavItem.css";

export type NavItemProps = { label: string; icon: LucideIcon; href: string; active?: boolean };

/** Molecule. One destination in the side navigation: an icon and its name. It uses the navigation colors. */
export function NavItem({ label, icon, href, active }: NavItemProps) {
  return (
    <a href={href} className={cx("side-nav__item", active && "side-nav__item--active")} aria-current={active ? "page" : undefined}>
      <Icon icon={icon} size="md" />
      {label}
    </a>
  );
}
