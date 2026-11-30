# ConfidenceMarker, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** shared · **Based on:** `ConfidenceMarker.tsx`

## Composition

**Atomic level:** atom · **Built from:** SF Symbol, text · **Used by:** AIField

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| State color | `intelligence.fg`, `fg.warning`, `fg.critical`, `fg.success`, `fg.lowEmphasis` | Same |
| Text | `label.sm` → Footnote | Inter, scaling with Dynamic Type instead of a fixed 12 px |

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
