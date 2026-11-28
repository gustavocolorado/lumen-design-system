import { useId } from "react";
import { Bell, Moon, Search, Sun } from "lucide-react";
import { Icon } from "../atoms/Icon";
import "./TopBar.css";

type TopBarProps = {
  userInitials: string;
  userName: string;
  hasNotifications?: boolean;
  /** The mode showing now. With onToggleTheme, adds the light/dark switch. */
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
};

/**
 * Organism, new in the kit. Global search, the light/dark switch, notifications and the user.
 * The switch is an icon button named by what it does ("Cambiar a modo oscuro"), so the icon
 * (moon or sun) is never the only cue.
 */
export function TopBar({ userInitials, userName, hasNotifications, theme, onToggleTheme }: TopBarProps) {
  const searchId = useId();
  return (
    <header className="top-bar">
      <form role="search" className="top-bar__search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={searchId} className="visually-hidden">
          Buscar
        </label>
        <Icon icon={Search} size="sm" className="top-bar__search-icon" />
        <input id={searchId} type="search" placeholder="Buscar transacciones, tarjetas o proveedores" className="top-bar__search-input" />
      </form>
      <div className="top-bar__actions">
        {onToggleTheme && (
          <button
            type="button"
            className="top-bar__icon-button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
          >
            <Icon icon={theme === "dark" ? Sun : Moon} size="md" />
          </button>
        )}
        <button type="button" className="top-bar__icon-button" aria-label={hasNotifications ? "Notificaciones, hay nuevas" : "Notificaciones"}>
          <Icon icon={Bell} size="md" />
          {hasNotifications && <span className="top-bar__dot" aria-hidden="true" />}
        </button>
        <button type="button" className="top-bar__avatar" aria-label={`Cuenta de ${userName}`}>
          {userInitials}
        </button>
      </div>
    </header>
  );
}
