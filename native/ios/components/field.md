# Field and inputs, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** adapted · **Based on:** `Field.tsx`, `Control.tsx`, `CurrencyInput.tsx`, `input.md`

## Contract (same as web)

A visible label, then value, then message or helper. Messages carry a symbol and say how to fix the problem. Money shows `$`; the currency code appears only for foreign amounts. The stored value is a number.

## iOS rendering

| Web | iOS |
|---|---|
| Outlined box, 56 px, floating label | Row with the label above the value; minimum 56 pt, grows with text |
| Focus: 2 px `field.outlineFocus` | System cursor and keyboard focus ring; label turns `field.labelFocus` |
| Hover | Not applicable |
| Read only: `bg.highlight` | `LabeledContent` |
| Disabled | `.disabled(true)` with system dimming |
| `Select` | `Picker` with menu or navigation style |
| Date input | `DatePicker` |

## Tokens

`field.label`, `field.labelFocus`, `field.value`, `fg.warning`, `fg.critical`. The `field.outline*` tokens aren't used.
