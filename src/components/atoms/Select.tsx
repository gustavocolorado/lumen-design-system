import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import type { ControlShared } from "./Input";
import "./Control.css";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & ControlShared;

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
