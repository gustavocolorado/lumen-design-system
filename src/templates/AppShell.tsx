import type { ReactNode } from "react";
import { BarChart3, CreditCard, Home, Receipt, Settings, Users, Wallet } from "lucide-react";
import { SideNav, TopBar, type NavItem } from "../components/organisms";
import { resolvedTheme, useTheme } from "../lib/theme";
import "./AppShell.css";

export type Section = "inicio" | "tarjetas" | "gastos" | "pagos" | "proveedores" | "reportes";

const items: Array<NavItem & { id: Section }> = [
  { id: "inicio", label: "Inicio", icon: Home, href: "#/home" },
  { id: "tarjetas", label: "Tarjetas", icon: CreditCard, href: "#/home" },
  { id: "gastos", label: "Gastos", icon: Receipt, href: "#/home" },
  { id: "pagos", label: "Pagos", icon: Wallet, href: "#/pagar" },
  { id: "proveedores", label: "Proveedores", icon: Users, href: "#/home" },
  { id: "reportes", label: "Reportes", icon: BarChart3, href: "#/home" },
];

type AppShellProps = { active: Section; children: ReactNode };

/**
 * Template. The product's frame: navy SideNav, TopBar and a scrolling content area.
 * Measured from screens/home.png at 1440px: 232px nav, 56px top bar, 32px content gutters.
 */
export function AppShell({ active, children }: AppShellProps) {
  const { theme, setTheme } = useTheme();
  const showing = resolvedTheme(theme);
  return (
    <div className="app-shell">
      <SideNav
        company="Grupo Andino Comercial"
        companyMeta="México · MXN"
        items={items.map((i) => ({ ...i, active: i.id === active }))}
        footerItem={{ label: "Configuración", icon: Settings, href: "#/home" }}
        motionSwitch
      />
      <div className="app-shell__main">
        <TopBar
          userInitials="MO"
          userName="Mariana Ortega"
          hasNotifications
          theme={showing}
          onToggleTheme={() => setTheme(showing === "dark" ? "light" : "dark")}
        />
        <main className="app-shell__content">{children}</main>
      </div>
    </div>
  );
}
