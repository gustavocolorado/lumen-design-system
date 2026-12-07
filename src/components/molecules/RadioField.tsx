import { useId } from "react";
import { cx } from "../../lib/cx";
import { Radio, type RadioProps } from "../atoms/Radio";
import "./ChoiceField.css";

export type RadioFieldProps = RadioProps & {
  /** Visible label. It names the option. */
  label: string;
  /** A second line, e.g. what choosing it means or why it can't be chosen. */
  description?: string;
};

/**
 * Molecule. A Radio atom with its label: one option of a choice where only one can be picked. Give the options of a
 * choice the same `name` and put them in a `fieldset` with a `legend`. For options with a figure, use RadioCard.
 */
export function RadioField({ label, description, className, ...rest }: RadioFieldProps) {
  const id = useId();
  return (
    <label className={cx("choice-field", rest.disabled && "choice-field--disabled", className)}>
      <Radio aria-labelledby={`${id}-label`} aria-describedby={description ? `${id}-description` : undefined} {...rest} />
      <span className="choice-field__text">
        <span id={`${id}-label`} className="choice-field__label">{label}</span>
        {description && <span id={`${id}-description`} className="choice-field__description">{description}</span>}
      </span>
    </label>
  );
}
