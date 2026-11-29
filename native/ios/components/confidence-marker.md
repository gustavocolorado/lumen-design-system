# ConfidenceMarker, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** shared · **Based on:** `ConfidenceMarker.tsx`

## Contract (same as web)

| State | Label | Color token | SF Symbol |
|---|---|---|---|
| read | Leído por Clara | `intelligence.fg` | `sparkle` |
| suggested | Sugerido por Clara | `intelligence.fg` | `sparkle` |
| review | Revisa este dato | `fg.warning` | `exclamationmark.triangle` |
| mismatch | No cuadra | `fg.critical` | `exclamationmark.circle` |
| edited | Editado por ti | `fg.lowEmphasis` | `pencil.line` |
| confirmed | Confirmado por ti | `fg.success` | `checkmark.circle` |

Always symbol plus words.

## iOS rendering

A `Label` with `Prism.Typography.labelSm`. Web keeps it on one line; iOS lets it wrap so large text sizes don't truncate it.

VoiceOver reads it as part of its field, not as a separate element. The symbol is hidden from accessibility.

## Open

- Confirm that `sparkle` can stand for Clara's AI mark. If not, ship the mark as a custom symbol.
- Parity gap in the mockup: it shows a state only on flagged fields, with "Revisar." instead of "Revisa este dato". Web marks every field.
