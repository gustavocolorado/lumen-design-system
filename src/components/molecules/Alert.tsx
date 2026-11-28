import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, CircleAlert, Info, Lightbulb, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./Alert.css";

export type AlertStatus = "neutral" | "info" | "success" | "warning" | "critical" | "advice";

const icons: Record<AlertStatus, LucideIcon> = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  critical: CircleAlert,
  advice: Lightbulb,
};

type AlertProps = {
  status?: AlertStatus;
  title: string;
  children?: ReactNode;
  /** A plain link-style action by default, per the spec. Pass a Button for more weight. */
  action?: ReactNode;
  onDismiss?: () => void;
  /** Announce it when it appears (an error after an action). Leave off for alerts present on load. */
  live?: boolean;
  className?: string;
};

/** Molecule. A message about this screen: what happened and what to do next. */
export function Alert({ status = "neutral", title, children, action, onDismiss, live, className }: AlertProps) {
  const role = live ? (status === "critical" || status === "warning" ? "alert" : "status") : undefined;
  return (
    <div className={cx("alert", `alert--${status}`, className)} role={role}>
      <Icon icon={icons[status]} size="md" className="alert__icon" />
      <div className="alert__body">
        <p className="alert__title">{title}</p>
        {children && <div className="alert__description">{children}</div>}
        {action && <div className="alert__action">{action}</div>}
      </div>
      {onDismiss && (
        <button type="button" className="alert__dismiss" onClick={onDismiss} aria-label="Cerrar aviso">
          <Icon icon={X} size="sm" />
        </button>
      )}
    </div>
  );
}
