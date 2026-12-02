# AIField

A Field whose value Lumen read. Molecule: Field, input, ConfidenceMarker and Button.

## Anatomy

Label, value, ConfidenceMarker, reason (when it needs attention) and at most one suggestion with its action.

## States

| Provenance | Treatment |
|---|---|
| `read` | One beam of light as the value arrives, then nothing |
| `suggested` | A lit ring until the person confirms or edits |
| `review` | Warning status and a reason |
| `mismatch` | Error status and a reason |
| `edited` / `confirmed` | Default field; the person owns the value |

## Behavior and accessibility

- Editing the value makes it `edited`.
- When a suggestion is accepted its button disappears and focus moves to the field.
- With reduced motion the light doesn't travel.
- iOS version: [native/ios](../native/ios/components/ai-field.md).
