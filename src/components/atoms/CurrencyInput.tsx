import { useState, type ComponentProps } from "react";
import { Input } from "./Control";

const display = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const raw = (value: number | null) => (value === null ? "" : String(value));

type CurrencyInputProps = Omit<ComponentProps<typeof Input>, "value" | "onChange" | "type" | "prefix" | "suffix"> & {
  value: number | null;
  onValueChange: (value: number | null) => void;
  /** The code shown after the amount. Defaults to "MXN"; foreign amounts pass theirs ("USD"). */
  currency?: string;
};

/**
 * Atom. An Input for money, to place in a Field. Shows "$18,336.40 MXN" at rest, plain digits while editing,
 * blocks negatives and stores the number, not the text.
 *
 * The draft remembers which value it was typed for. If the value changes from outside while
 * the field has focus (e.g. the user accepts Lumen's suggested total), the field shows the new value
 * instead of keeping stale text.
 */
export function CurrencyInput({ value, onValueChange, currency = "MXN", onFocus, onBlur, ...rest }: CurrencyInputProps) {
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState<{ text: string; value: number | null } | null>(null);

  const text = focused ? (draft && draft.value === value ? draft.text : raw(value)) : value === null ? "" : display.format(value);

  return (
    <Input
      {...rest}
      type="text"
      inputMode="decimal"
      prefix="$"
      suffix={currency}
      value={text}
      onFocus={(e) => {
        setFocused(true);
        setDraft(null);
        onFocus?.(e);
      }}
      onChange={(e) => {
        const next = e.target.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");
        const parsed = next === "" || next === "." ? null : Number(next);
        setDraft({ text: next, value: parsed });
        onValueChange(parsed);
      }}
      onBlur={(e) => {
        setFocused(false);
        setDraft(null);
        onBlur?.(e);
      }}
    />
  );
}
