import { useId } from "react";
import { cx } from "../../lib/cx";
import { Checkbox, type CheckboxProps } from "../atoms/Checkbox";
import "./ChoiceField.css";

export type CheckboxFieldProps = CheckboxProps & {
  /** Visible label. It says what is accepted or included. */
  label: string;
  /** A second line, e.g. what it means or why it can't be changed. */
  description?: string;
};

/**
 * Molecule. A Checkbox atom with its label: a choice that can be on together with others. For a setting that takes
 * effect at once, use Switch.
 */
export function CheckboxField({ label, description, className, ...rest }: CheckboxFieldProps) {
  const id = useId();
  return (
    <label className={cx("choice-field", rest.disabled && "choice-field--disabled", className)}>
      <Checkbox aria-labelledby={`${id}-label`} aria-describedby={description ? `${id}-description` : undefined} {...rest} />
      <span className="choice-field__text">
        <span id={`${id}-label`} className="choice-field__label">{label}</span>
        {description && <span id={`${id}-description`} className="choice-field__description">{description}</span>}
      </span>
    </label>
  );
}
