import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./Control.css";

export type ControlStatus = "default" | "error" | "warning" | "success" | "intelligence";

type Shared = {
  controlSize?: "sm" | "md" | "lg";
  status?: ControlStatus;
};

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> &
  Shared & {
    /** Text or symbol before the value, like "$". */
    prefix?: ReactNode;
    /** Text after the value, like "MXN". */
    suffix?: ReactNode;
  };

/**
 * Atom. The box a value lives in. On its own it has no label: wrap it in a Field.
 * `status="intelligence"` marks a value Clara Intelligence filled and nobody has changed yet.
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

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & Shared;

/** Atom. Native select styled as a control: keyboard and screen-reader behavior come from the platform. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { controlSize = "md", status = "default", className, children, ...rest },
  ref,
) {
  return (
    <span className={cx("control", "control--select", `control--${controlSize}`, `control--${status}`, rest.disabled && "control--disabled", className)}>
      <select ref={ref} className="control__input" {...rest}>
        {children}
      </select>
      <Icon icon={ChevronDown} size="sm" className="control__chevron" />
    </span>
  );
});
