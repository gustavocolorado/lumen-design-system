# Currency Input

A numeric input for money. It uses the Field structure, like any Input.

## Behavior

- Formats as the user types: thousands separators and two decimals (`$1,250.50`).
- Blocks negative values.
- Takes an optional symbol at the start (`$`) and a currency code at the end (`MXN`).
- Opens the decimal keypad on mobile.
- Stores the plain number (`1250.5`), not the formatted text.

## Variant: Amount and currency

Combines the amount with a searchable currency picker in one field. The picker can be locked so only the amount is editable.

## Guidelines

- Show the currency code only for foreign amounts. Mexican pesos show just `$`.
- Amounts align right in tables but left in forms.
