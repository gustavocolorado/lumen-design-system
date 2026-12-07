import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "./Control.css";

/** What Input and Select share: the sizes and statuses of a control box. */
export type ControlStatus = "default" | "error" | "warning" | "success" | "aiLight";
export type ControlShared = {
  controlSize?: "sm" | "md" | "lg";
  status?: ControlStatus;
};

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> &
  ControlShared & {
    /** Text or symbol before the value, like "$". */
    prefix?: ReactNode;
    /** Text after the value, like "MXN". */
    suffix?: ReactNode;
  };

/**
 * Atom. The box a value lives in. On its own it has no label: wrap it in a Field.
 * `status="aiLight"` marks a value Lumen filled and nobody has changed yet.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { controlSize = "md", status = "default", prefix, suffix, className, readOnly, ...rest },
  ref,
) {
  return (
    <span
      className={cx(
        "control",
        `control--${controlSize}`,
        `control--${status}`,
        readOnly && "control--readonly",
        rest.disabled && "control--disabled",
        className,
      )}
    >
      {prefix && <span className="control__affix" aria-hidden="true">{prefix}</span>}
      <input ref={ref} className="control__input" readOnly={readOnly} {...rest} />
      {suffix && <span className="control__affix" aria-hidden="true">{suffix}</span>}
    </span>
  );
});
