import { useId } from "react";
import { Bell, Search } from "lucide-react";
import { Icon } from "../atoms/Icon";
import { useMediaQuery } from "../../lib/media";
import "./TopBar.css";

type TopBarProps = {
  userInitials: string;
  userName: string;
  hasNotifications?: boolean;
};

/**
 * Organism, new in the kit. Global search, notifications and the user. The theme lives in the
 * product's Configuración, not here.
 */
export function TopBar({ userInitials, userName, hasNotifications }: TopBarProps) {
  const searchId = useId();
  // The long hint doesn't fit beside the actions on a phone.
  const narrow = useMediaQuery("(max-width: 720px)");
  return (
    <header className="top-bar">
      <form role="search" className="top-bar__search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={searchId} className="visually-hidden">
          Buscar
        </label>
        <Icon icon={Search} size="sm" className="top-bar__search-icon" />
        <input id={searchId} type="search" placeholder={narrow ? "Buscar" : "Buscar transacciones, tarjetas o proveedores"} className="top-bar__search-input" />
      </form>
      <div className="top-bar__actions">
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
