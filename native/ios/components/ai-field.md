# AIField, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** adapted · **Based on:** `AIField.tsx`, `Field.tsx`

## Composition

**Atomic level:** molecule · **Built from:** Field, Input, ConfidenceMarker, Button (intelligenceSecondary) · **Used by:** review screen

| Use | Tokens on iOS | Difference from web, and why |
|---|---|---|
| Row | `bg.surface`, edge `border.warning` or `border.critical` | A leading edge replaces web's outline |
| Clara's values | `intelligence.bg`, `intelligence.border` | `gradient.halo` and `shadow.halo` aren't ported: a static stroke carries the meaning |
| Suggestion | `intelligence.bg`, `intelligence.fg`, `fg.highEmphasis`, `radius.control` | Same |
| Motion | `motion.intelligence.reveal` and `.stagger` | Skipped with Reduce Motion |

## Contract (same as web)

- Six provenance states (see [ConfidenceMarker](confidence-marker.md)).
- A message says why the field needs attention and what to do.
- A suggestion says **where it comes from**, then offers one action. Accepting it keeps focus on the field.
- Editing hands the value to the user: the state becomes `edited` and Intelligence styling goes away.

## Anatomy

| Part | Web | iOS |
|---|---|---|
| Container | Outlined box with the label inside | Row in a grouped `Section`; no outline |
| Label | Floats inside the box | Always on top, never floats |
| Input | `Input`, `CurrencyInput`, date input | `TextField`, money field, `DatePicker(.compact)` |
| State | Outline color | Leading 4 pt edge, plus symbol and text |
| Suggestion | Tinted box with a small button | Same tinted box (`intelligence.bg`) with source text and a bordered button |
| Required mark | Asterisk | None; every field on this screen is required |

## States

| State | Edge | Input background | Light effect |
|---|---|---|---|
| read | None | `intelligence.bg` | One sweep on arrival (reading step only) |
| suggested | None | `intelligence.bg` | Static `intelligence.border` stroke until confirmed or edited |
| review | `border.warning` | `bg.surface` | None |
| mismatch | `border.critical` | `bg.surface` | None |
| edited, confirmed | None | `bg.surface` | None |

Web's animated ring (Halo) isn't ported in 0.1: it's a CSS mask technique, and the static stroke carries the same meaning. With Reduce Motion, the sweep is skipped.

## Types

| Kind | Keyboard and input | Note |
|---|---|---|
| Text (RFC) | `.autocorrectionDisabled()`, `.textInputAutocapitalization(.characters)` | Validates 12 characters for companies |
| Money | `.decimalPad` plus a "Listo" button in the keyboard toolbar | The decimal pad has no return key. Formats as `$18,336.40` when editing ends |
| Date | `DatePicker(.compact)`, locale `es_MX` | Check the system output against `05 nov 2026`; it may need a custom label |

A `DatePicker` can't be empty and shows no outline. For a `review` date, the row state and "Es correcta" carry the doubt.

## Accessibility

Label, value, state and message read as one element. The suggestion button is separate and also a custom action. Value changes made by a suggestion are announced.

## Shared source

Web and the mockup take each field's message and suggestion from `src/flow/copy.tsx`. The mockup shows the finished review, so it doesn't draw the tinted input on values Clara read, or the arrival sweep.
