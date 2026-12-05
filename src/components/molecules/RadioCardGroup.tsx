import { useId, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Radio } from "../atoms/Radio";
import "./RadioCardGroup.css";

export type RadioCardOption = {
  value: string;
  title: string;
  description?: string;
  /** Content on the right, like an available balance. */
  aside?: ReactNode;
  disabled?: boolean;
};

type RadioCardGroupProps = {
  legend: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioCardOption[];
  className?: string;
};

/**
 * Molecule. One choice that needs more than a label ("Cuenta Lumen •• 4417, $485,320.18 disponibles").
 * Each card is a Radio atom with its title, description and figure. Real radio inputs inside a fieldset: arrow keys move between options, the legend names the group.
 */
export function RadioCardGroup({ legend, name, value, onChange, options, className }: RadioCardGroupProps) {
  const fallbackName = useId();
  return (
    <fieldset className={cx("radio-card-group", className)}>
      <legend className="radio-card-group__legend">{legend}</legend>
      <div className="radio-card-group__options">
        {options.map((option) => (
          <label key={option.value} className={cx("radio-card", option.disabled && "radio-card--disabled")}>
            <Radio
              className="radio-card__radio"
              name={name ?? fallbackName}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
            />
            <span className="radio-card__text">
              <span className="radio-card__title">{option.title}</span>
              {option.description && <span className="radio-card__description">{option.description}</span>}
            </span>
            {option.aside && <span className="radio-card__aside">{option.aside}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
