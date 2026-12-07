import { useId, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { RadioCard } from "./RadioCard";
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
 * Each option is a RadioCard. Real radio inputs inside a fieldset: arrow keys move between options, the legend names the group.
 */
export function RadioCardGroup({ legend, name, value, onChange, options, className }: RadioCardGroupProps) {
  const fallbackName = useId();
  return (
    <fieldset className={cx("radio-card-group", className)}>
      <legend className="radio-card-group__legend">{legend}</legend>
      <div className="radio-card-group__options">
        {options.map((option) => (
          <RadioCard
            key={option.value}
            {...option}
            name={name ?? fallbackName}
            checked={value === option.value}
            onChange={onChange}
          />
        ))}
      </div>
    </fieldset>
  );
}
