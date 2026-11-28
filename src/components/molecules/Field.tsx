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
  /** A single space, so CSS can tell an empty control from a filled one (:placeholder-shown). */
  placeholder: string;
};

type FieldProps = {
  label: string;
  /** Control id. Pass one when the screen needs to focus the field (e.g. from a ValidationSummary). */
  id?: string;
  /** Sits on the supporting-text row, at the end. E.g. a ConfidenceMarker. */
  labelAddon?: ReactNode;
  helper?: ReactNode;
  message?: ReactNode;
  status?: FieldStatus;
  required?: boolean;
  /** Extra content under the supporting text, e.g. a suggestion the user can accept. */
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children: (control: ControlProps) => ReactNode;
};

const statusIcon = { error: CircleAlert, warning: AlertTriangle, success: CheckCircle2 } as const;

/**
 * Molecule. Outlined text field (Material 3's pattern, Prism's tokens): the label rests inside the
 * box and floats into a notch in the outline when the field has focus or a value. The outline is a
 * fieldset/legend, so the notch is a real gap and works on any background. Helper and message sit
 * under it as supporting text; the label still names the control and errors set aria-invalid.
 */
export function Field({ label, id: idProp, labelAddon, helper, message, status = "default", required, footer, className, style, children }: FieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helperId = helper ? `${id}-helper` : undefined;
  const messageId = message ? `${id}-message` : undefined;
  const describedBy = [messageId, helperId].filter(Boolean).join(" ") || undefined;
  const text = required ? `${label} *` : label;

  return (
    <div className={cx("field", `field--${status}`, className)} style={style}>
      <div className="field__box">
        {children({ id, "aria-describedby": describedBy, "aria-invalid": status === "error" || undefined, required, placeholder: " " })}
        <label className="field__label" htmlFor={id}>
          {label}
          {required && (
            <span className="field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
        <fieldset className="field__outline" aria-hidden="true">
          <legend className="field__legend">
            <span>{text}</span>
          </legend>
        </fieldset>
      </div>
      {(message || helper || labelAddon) && (
        <div className="field__support">
          <div className="field__support-text">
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
          </div>
          {labelAddon && <span className="field__addon">{labelAddon}</span>}
        </div>
      )}
      {footer}
    </div>
  );
}
