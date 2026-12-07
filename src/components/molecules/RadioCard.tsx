import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Radio } from "../atoms/Radio";
import "./RadioCard.css";

export type RadioCardProps = {
  value: string;
  /** Radios with the same name form one choice. */
  name: string;
  title: string;
  description?: string;
  /** Content on the right, like an available balance. */
  aside?: ReactNode;
  checked: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  className?: string;
};

/**
 * Molecule. One option that needs more than a label: a Radio atom with its title, description and figure,
 * all of it clickable. Use it inside a RadioCardGroup, which names the choice.
 */
export function RadioCard({ value, name, title, description, aside, checked, disabled, onChange, className }: RadioCardProps) {
  return (
    <label className={cx("radio-card", disabled && "radio-card--disabled", className)}>
      <Radio className="radio-card__radio" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange(value)} />
      <span className="radio-card__text">
        <span className="radio-card__title">{title}</span>
        {description && <span className="radio-card__description">{description}</span>}
      </span>
      {aside && <span className="radio-card__aside">{aside}</span>}
    </label>
  );
}
