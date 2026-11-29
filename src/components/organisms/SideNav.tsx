import type { LucideIcon } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import { useReducedMotion } from "../../lib/motion";
import logo from "../../../brand/logo.svg";
import logoWhite from "../../../brand/logo-white.svg";
import "./SideNav.css";

export type NavItem = { label: string; icon: LucideIcon; href: string; active?: boolean };

type SideNavProps = {
  company: string;
  companyMeta: string;
  items: NavItem[];
  footerItem?: NavItem;
  /** Product screens only: the site's "reduce motion" switch sits above the footer item. */
  motionSwitch?: boolean;
};

function MotionSwitch() {
  const [reducedMotion, setReducedMotion] = useReducedMotion();
  return (
    <button type="button" role="switch" aria-checked={reducedMotion} className="side-nav__switch" onClick={() => setReducedMotion(!reducedMotion)}>
      <span className="side-nav__switch-label">Reducir movimiento</span>
      <span className="side-nav__switch-track" aria-hidden="true">
        <span className="side-nav__switch-thumb" />
      </span>
    </button>
  );
}

/** Organism, new in Prism's kit (it existed only as a screenshot). The product's navy navigation. */
export function SideNav({ company, companyMeta, items, footerItem, motionSwitch }: SideNavProps) {
  const link = (item: NavItem) => (
    <a key={item.label} href={item.href} className={cx("side-nav__item", item.active && "side-nav__item--active")} aria-current={item.active ? "page" : undefined}>
      <Icon icon={item.icon} size="md" />
      {item.label}
    </a>
  );
  return (
    <aside className="side-nav">
      {/* Both brand files, untouched: the theme decides which one shows. */}
      <img src={logo} alt="Clara" className="side-nav__logo side-nav__logo--on-light" />
      <img src={logoWhite} alt="Clara" className="side-nav__logo side-nav__logo--on-dark" />
      <button type="button" className="side-nav__company">
        <span className="side-nav__company-text">
          <span className="side-nav__company-name">{company}</span>
          <span className="side-nav__company-meta">{companyMeta}</span>
        </span>
        <Icon icon={ChevronDown} size="sm" />
      </button>
      <nav aria-label="Principal" className="side-nav__nav">
        {items.map(link)}
      </nav>
      {(footerItem || motionSwitch) && (
        <div className="side-nav__footer">
          {motionSwitch && <MotionSwitch />}
          {footerItem && link(footerItem)}
        </div>
      )}
    </aside>
  );
}
