import { useEffect, useRef, type InputHTMLAttributes, type Ref } from "react";
import { Check, Minus } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "./Icon";
import "./Checkbox.css";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  /** Some of the options it controls are on, not all. Shown as a minus; screen readers read it as mixed. */
  indeterminate?: boolean;
  ref?: Ref<HTMLInputElement>;
};

/**
 * Atom, new in Lux. A square option on its own, with no label. It is a native checkbox, so the role, the checked
 * state, Space to toggle and the form value come from the browser; `indeterminate` is set on the element, as the
 * platform expects. It needs a visible label next to it: give it `aria-label` or wrap it in a `label`.
 */
export function Checkbox({ indeterminate = false, className, ref, ...rest }: CheckboxProps) {
  const inner = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate, rest.checked]);
  return (
    <span className={cx("checkbox", className)}>
      <input
        {...rest}
        type="checkbox"
        className="checkbox__input"
        ref={(el) => {
          inner.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
      />
      <span className="checkbox__icon checkbox__icon--check" aria-hidden="true"><Icon icon={Check} size="sm" /></span>
      <span className="checkbox__icon checkbox__icon--minus" aria-hidden="true"><Icon icon={Minus} size="sm" /></span>
    </span>
  );
}
