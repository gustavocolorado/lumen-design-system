# Currency Input

A numeric input for money. It uses the Field structure, like any Input.

## Behavior

- Formats as the user types: thousands separators and two decimals (`$1,250.50`).
- Blocks negative values.
- Shows the symbol at the start (`$`) and the currency code at the end (`MXN` by default; pass `currency` for foreign amounts).
- Opens the decimal keypad on mobile.
- Stores the plain number (`1250.5`), not the formatted text.

## Variant: Amount and currency

Combines the amount with a searchable currency picker in one field. The picker can be locked so only the amount is editable.

## Guidelines

- The code is always shown, pesos included, so the currency is never implied. Foreign amounts pass their own code (`USD`).
- Amounts align right in tables but left in forms.
