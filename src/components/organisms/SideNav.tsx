import type { LucideIcon } from "lucide-react";
import { ChevronDown, ChevronUp, Menu, Moon, Sun, X } from "lucide-react";
import { useId, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import { IconButton } from "../atoms/IconButton";
import { Switch } from "../molecules/Switch";
import { useReducedMotion } from "../../lib/motion";
import { useMediaQuery } from "../../lib/media";
import { resolvedTheme, useTheme } from "../../lib/theme";
import logo from "../../../brand/logo-horizontal.svg";
import logoWhite from "../../../brand/logo-horizontal-white.svg";
import "./SideNav.css";

export type NavItem = { label: string; icon: LucideIcon; href: string; active?: boolean };

type SideNavProps = {
  company: string;
  companyMeta: string;
  items: NavItem[];
  footerItem?: NavItem;
  /** Product screens only: the site's "reduce motion" switch sits above the footer item. */
  motionSwitch?: boolean;
  /** Forces a layout. Left out, it follows the screen: mobile at 720px and below. */
  breakpoint?: "desktop" | "mobile";
};

/** Configuración's sections. Their destinations are placeholders until those screens exist. */
const settingsLinks = [
  { label: "Mi empresa", href: "#/home" },
  { label: "Mi plan", href: "#/home" },
  { label: "Seguridad", href: "#/home" },
];

/** Configuración: an expandable group in the sidebar footer. Its sections and settings sit inside it. */
function SettingsGroup({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const Icon_ = item.icon;
  return (
    <div className="side-nav__footer">
      <button type="button" className={cx("side-nav__item side-nav__group", open && "side-nav__item--active")} aria-expanded={open} aria-controls="side-nav-settings" onClick={() => setOpen((o) => !o)}>
        <Icon icon={Icon_} size="md" />
        <span className="side-nav__group-label">{item.label}</span>
        <Icon icon={open ? ChevronUp : ChevronDown} size="sm" />
      </button>
      {open && (
        <div id="side-nav-settings" className="side-nav__group-items">
          <div role="group" aria-labelledby="side-nav-cuenta" className="side-nav__section">
            <p id="side-nav-cuenta" className="side-nav__section-title">
              Cuenta
            </p>
            {settingsLinks.map((s) => (
              <a key={s.label} href={s.href} className="side-nav__sub">
                {s.label}
              </a>
            ))}
          </div>
          <div role="group" aria-labelledby="side-nav-accesibilidad" className="side-nav__section">
            <p id="side-nav-accesibilidad" className="side-nav__section-title">
              Accesibilidad
            </p>
            <ThemeSwitch tone="nav" />
            <MotionSwitch />
          </div>
        </div>
      )}
    </div>
  );
}


function MotionSwitch() {
  // Starts from the system's setting; once the person moves it, their choice is kept on this device.
  const [reducedMotion, setReducedMotion] = useReducedMotion();
  return (
    <Switch
      tone="nav"
      label="Reducir movimiento"
      checked={reducedMotion}
      stateText={reducedMotion ? "Movimiento reducido" : "Movimiento completo"}
      onToggle={() => setReducedMotion(!reducedMotion)}
    />
  );
}

/**
 * Tema: light or dark for the whole site, built on the Switch molecule. Uncontrolled, it changes the site theme;
 * controlled (checked + onToggle), it can drive another setting, like a page's own theme.
 */
export function ThemeSwitch({
  className,
  label,
  checked,
  onToggle,
  stateText,
  tone = "page",
  locale = "es",
}: {
  className?: string;
  label?: string;
  checked?: boolean;
  onToggle?: () => void;
  stateText?: string;
  tone?: "page" | "nav";
  /** Language of the label and state: "es" in the product, "en" on the case's presentation pages. */
  locale?: "es" | "en";
}) {
  const { theme, setTheme } = useTheme();
  const siteDark = resolvedTheme(theme) === "dark";
  const dark = checked ?? siteDark;
  return (
    <Switch
      className={className}
      label={label ?? (locale === "en" ? "Theme" : "Tema")}
      checked={dark}
      tone={tone}
      icon={<Icon icon={dark ? Moon : Sun} size="sm" />}
      stateText={stateText ?? (locale === "en" ? (dark ? "Dark mode" : "Light mode") : dark ? "Modo oscuro" : "Modo claro")}
      onToggle={onToggle ?? (() => setTheme(siteDark ? "light" : "dark"))}
    />
  );
}

/** Organism, new in Lux's kit (it existed only as a screenshot). The product's navy navigation. */
export function SideNav({ company, companyMeta, items, footerItem, motionSwitch, breakpoint }: SideNavProps) {
  const narrow = useMediaQuery("(max-width: 720px)");
  const compact = breakpoint ? breakpoint === "mobile" : narrow;
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const bar = useRef<HTMLDivElement>(null);
  const link = (item: NavItem) => (
    <a key={item.label} href={item.href} className={cx("side-nav__item", item.active && "side-nav__item--active")} aria-current={item.active ? "page" : undefined}>
      <Icon icon={item.icon} size="md" />
      {item.label}
    </a>
  );
  /* Both brand files, untouched: the theme decides which one shows. */
  const logos = (
    <>
      <img src={logo} alt="Lumen" className="side-nav__logo side-nav__logo--on-light" />
      <img src={logoWhite} alt="Lumen" className="side-nav__logo side-nav__logo--on-dark" />
    </>
  );
  const menu = (
    <>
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
      {footerItem && motionSwitch && <SettingsGroup item={footerItem} />}
      {footerItem && !motionSwitch && <div className="side-nav__footer">{link(footerItem)}</div>}
    </>
  );

  if (!compact) {
    return (
      <aside className="side-nav">
        {logos}
        {menu}
      </aside>
    );
  }

  // Compact: a disclosure, not a modal. It closes on Escape, on following a link and when focus leaves it,
  // so focus never ends up behind the open menu.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    bar.current?.querySelector("button")?.focus();
  };
  const onBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };
  const onFollow = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  };
  return (
    <aside className="side-nav side-nav--compact" tabIndex={-1} onKeyDown={onKeyDown} onBlur={onBlur}>
      <div className="side-nav__bar" ref={bar}>
        {logos}
        <IconButton
          icon={open ? X : Menu}
          label="Menú"
          size="md"
          className="side-nav__toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}
        />
      </div>
      <div id={menuId} className="side-nav__menu" hidden={!open} inert={!open} onClick={onFollow}>
        {menu}
      </div>
    </aside>
  );
}
