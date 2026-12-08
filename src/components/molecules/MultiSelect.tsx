import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cx } from "../../lib/cx";
import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";
import { CheckboxField } from "./CheckboxField";
import { Field } from "./Field";
import "./MultiSelect.css";

export type MultiSelectOption = { value: string; label: string };

export type MultiSelectProps = {
  label: string;
  options: MultiSelectOption[];
  /** The chosen values. Empty means no filter at all. */
  value: string[];
  onChange: (value: string[]) => void;
  /** What the box says with nothing chosen, e.g. "Todas las cuentas". */
  emptyText: string;
  /** How the choices combine, when it isn't obvious. Shown above the options. */
  hint?: string;
  clearLabel?: string;
  /** Controls the list from outside; leave it out so the component opens and closes itself. */
  open?: boolean;
  className?: string;
};

/**
 * Molecule, new in Lux. Several choices out of a short list, in the space of one field: a button that shows what is
 * chosen and opens a group of checkboxes. The list stays open while choosing and each change applies at once.
 */
export function MultiSelect({ label, options, value, onChange, emptyText, hint, clearLabel = "Quitar selección", open: openProp, className }: MultiSelectProps) {
  const [openState, setOpen] = useState(false);
  const open = openProp ?? openState;
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const hintId = useId();

  const chosen = options.filter((o) => value.includes(o.value));
  const text = !chosen.length ? emptyText : chosen.length === 1 ? chosen[0].label : `${chosen[0].label} +${chosen.length - 1}`;

  // Pointing or tabbing anywhere else closes the list. Blur alone won't do: Safari doesn't focus what is clicked.
  useEffect(() => {
    if (!openState) return;
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [openState]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !openState) return;
    // Closes the list only, not a dialog around it.
    e.preventDefault();
    e.stopPropagation();
    setOpen(false);
    trigger.current?.focus();
  };

  const toggle = (v: string) => {
    const next = value.includes(v) ? value.filter((x) => x !== v) : [...value, v];
    // In the order of the list, not the order of the clicks.
    onChange(options.map((o) => o.value).filter((x) => next.includes(x)));
  };

  return (
    <div ref={root} className={cx("multi-select", className)} onKeyDown={onKeyDown}>
      <Field label={label}>
        {(control) => (
          <span className="control control--select control--md control--default">
            <button
              ref={trigger}
              id={control.id}
              type="button"
              className="control__input multi-select__trigger"
              // The label alone would hide what is chosen.
              aria-label={`${label}: ${chosen.length ? chosen.map((o) => o.label).join(", ") : emptyText}`}
              aria-expanded={open}
              aria-controls={open ? panelId : undefined}
              onClick={() => {
                trigger.current?.focus();
                setOpen(!openState);
              }}
            >
              {text}
            </button>
            <Icon icon={open ? ChevronUp : ChevronDown} size="sm" className="control__chevron" />
          </span>
        )}
      </Field>
      {open && (
        <div id={panelId} className="multi-select__panel" role="group" aria-label={label} aria-describedby={hint ? hintId : undefined}>
          {hint && <p id={hintId} className="multi-select__hint">{hint}</p>}
          <div className="multi-select__options">
            {options.map((o) => (
              <CheckboxField key={o.value} className="multi-select__option" label={o.label} checked={value.includes(o.value)} onChange={() => toggle(o.value)} />
            ))}
          </div>
          {chosen.length > 0 && (
            <Button
              className="multi-select__clear"
              variant="ghost"
              size="sm"
              onClick={() => {
                onChange([]);
                // This button disappears with the choices: leave the focus somewhere that stays.
                trigger.current?.focus();
              }}
            >
              {clearLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
