import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./NavItem.css";

export type NavItemProps = {
  label: string;
  icon: LucideIcon;
  href: string;
  active?: boolean;
  /** Icon only, for a collapsed side navigation. The label still names the link. */
  collapsed?: boolean;
};

/** Molecule. One destination in a side navigation: an icon and its name. It uses the navigation colors. */
export function NavItem({ label, icon, href, active, collapsed }: NavItemProps) {
  return (
    <a
      href={href}
      className={cx("side-nav__item", active && "side-nav__item--active", collapsed && "side-nav__item--collapsed")}
      aria-current={active ? "page" : undefined}
      title={collapsed ? label : undefined}
    >
      <Icon icon={icon} size="md" />
      {collapsed ? <span className="visually-hidden">{label}</span> : label}
    </a>
  );
}
