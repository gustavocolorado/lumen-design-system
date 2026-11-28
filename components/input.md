# Field and Input

Every form control sits inside a Field, which connects it to its label, helper text and messages.

## Anatomy

1. Label (`label.md`, `fg.highEmphasis`) with an optional required mark
2. Control
3. Helper text (`body.sm`, `fg.lowEmphasis`)
4. Error, warning or success message with an icon

## Control

| Property | Value |
|---|---|
| Heights | 32, 40 (default), 48. Same as Button |
| Border | 1px `border.control` |
| Radius | `md` |
| Text | `body.md`, `fg.highEmphasis` |
| Placeholder | An example value in `fg.lowEmphasis`, never the label repeated |

## Status

| Status | Border | Message |
|---|---|---|
| Focus | `border.focus` | — |
| Error | `border.critical` | What happened and how to fix it |
| Warning | `border.warning` | Doesn't block the user |
| Success | `border.success` | Confirms a valid value |
| Disabled | `border.base`, `bg.disabled` | — |
| Read only | No border, `bg.highlight` | — |

## Related inputs

Prism also has specialized inputs: currency (formats `$1,250.50` and blocks negatives), date picker, phone, PIN and search. They share this Field structure.
