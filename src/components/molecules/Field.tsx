import { useId, type CSSProperties, type ReactNode } from "react";
import { CheckCircle2, CircleAlert, AlertTriangle } from "lucide-react";
import { cx } from "../../lib/cx";
import { Halo } from "../atoms/Halo";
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
  /**
   * Clara Intelligence filled this value (Luz de IA, the standard for any field):
   * read = one beam of light along the outline as the value arrives, then nothing (low emphasis);
   * suggested = a lit ring and glow until the user confirms or edits it (medium emphasis).
   * Leave it out once the value is the user's.
   */
  intelligence?: "read" | "suggested";
  /** Change it to play the light again, e.g. the value after a suggestion is accepted. */
  intelligenceCue?: string | number;
  /** Wait before the beam, e.g. to stagger fields as Clara finds them. */
  intelligenceDelay?: string;
  className?: string;
  style?: CSSProperties;
  children: (control: ControlProps) => ReactNode;
};

const statusIcon = { error: CircleAlert, warning: AlertTriangle, success: CheckCircle2 } as const;

/**
 * Molecule. Outlined text field (Material 3's outlined container, Prism's tokens). The label stays
 * inside the box: centered at rest, at the top inside edge when the field has focus or a value.
 * It never crosses the outline, so status colors and the Luz de IA ring have the edge to themselves.
 * Helper and message sit under it as supporting text; the label names the control and errors set aria-invalid.
 * `intelligence` adds the Luz de IA standard for values Clara filled (see the prop).
 */
export function Field({
  label,
  id: idProp,
  labelAddon,
  helper,
  message,
  status = "default",
  required,
  footer,
  intelligence,
  intelligenceCue,
  intelligenceDelay,
  className,
  style,
  children,
}: FieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helperId = helper ? `${id}-helper` : undefined;
  const messageId = message ? `${id}-message` : undefined;
  const describedBy = [messageId, helperId].filter(Boolean).join(" ") || undefined;


  return (
    <div className={cx("field", `field--${status}`, intelligence && `field--${intelligence}`, className)} style={style}>
      <div className="field__box">
        {/* Always wrapped, so the control never remounts when the light turns on or off (focus stays). */}
        <Halo
          shape="control"
          mode={intelligence ? "sweep" : "rest"}
          ring={intelligence === "suggested"}
          glow={intelligence === "suggested"}
          cue={intelligenceCue}
          delay={intelligenceDelay}
        >
          {children({ id, "aria-describedby": describedBy, "aria-invalid": status === "error" || undefined, required, placeholder: " " })}
        </Halo>
        <label className="field__label" htmlFor={id}>
          {label}
          {required && (
            <span className="field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
        <span className="field__outline" aria-hidden="true" />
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
