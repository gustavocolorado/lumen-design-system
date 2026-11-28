import { useId, type CSSProperties, type ReactNode } from "react";
import { CheckCircle2, CircleAlert, AlertTriangle } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import "./Field.css";

export type FieldStatus = "default" | "error" | "warning" | "success";

export type ControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  required?: boolean;
};

type FieldProps = {
  label: string;
  /** Control id. Pass one when the screen needs to focus the field (e.g. from a ValidationSummary). */
  id?: string;
  /** Rendered after the label, e.g. a ConfidenceMarker. */
  labelAddon?: ReactNode;
  helper?: ReactNode;
  message?: ReactNode;
  status?: FieldStatus;
  required?: boolean;
  /** Extra content under the message, e.g. a suggestion the user can accept. */
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children: (control: ControlProps) => ReactNode;
};

const statusIcon = { error: CircleAlert, warning: AlertTriangle, success: CheckCircle2 } as const;

/**
 * Molecule. Label + control + helper + message, wired for assistive tech:
 * the label names the control, helper and message describe it, errors set aria-invalid.
 */
export function Field({ label, id: idProp, labelAddon, helper, message, status = "default", required, footer, className, style, children }: FieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helperId = helper ? `${id}-helper` : undefined;
  const messageId = message ? `${id}-message` : undefined;
  const describedBy = [messageId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cx("field", className)} style={style}>
      <div className="field__label-row">
        <label className="field__label" htmlFor={id}>
          {label}
          {required && <span className="field__required" aria-hidden="true"> *</span>}
        </label>
        {labelAddon}
      </div>
      {children({ id, "aria-describedby": describedBy, "aria-invalid": status === "error" || undefined, required })}
      {message && (
        <p id={messageId} className={cx("field__message", `field__message--${status}`)}>
          {status !== "default" && <Icon icon={statusIcon[status]} size="sm" />}
          <span>{message}</span>
        </p>
      )}
      {helper && (
        <p id={helperId} className="field__helper">
          {helper}
        </p>
      )}
      {footer}
    </div>
  );
}
