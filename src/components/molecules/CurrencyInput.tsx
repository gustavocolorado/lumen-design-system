import { useState, type ComponentProps } from "react";
import { Input } from "../atoms/Control";

const display = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type CurrencyInputProps = Omit<ComponentProps<typeof Input>, "value" | "onChange" | "type" | "prefix" | "suffix"> & {
  value: number | null;
  onValueChange: (value: number | null) => void;
  /** Only foreign currencies show their code. Pesos show just "$". */
  currency?: string;
};

/**
 * Molecule. Money in a Field. Shows "$18,336.40" at rest, plain digits while editing,
 * blocks negatives and stores the number, not the text.
 */
export function CurrencyInput({ value, onValueChange, currency = "MXN", onFocus, onBlur, ...rest }: CurrencyInputProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? (value === null ? "" : display.format(value));

  return (
    <Input
      {...rest}
      type="text"
      inputMode="decimal"
      prefix="$"
      suffix={currency === "MXN" ? undefined : currency}
      value={text}
      onFocus={(e) => {
        setDraft(value === null ? "" : String(value));
        onFocus?.(e);
      }}
      onChange={(e) => {
        const next = e.target.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");
        setDraft(next);
        onValueChange(next === "" ? null : Number(next));
      }}
      onBlur={(e) => {
        setDraft(null);
        onBlur?.(e);
      }}
    />
  );
}
