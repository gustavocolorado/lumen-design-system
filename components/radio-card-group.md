# RadioCardGroup

Choose one option when each option needs more than a label: a description, an amount or an icon.

## Anatomy

Each option is a [RadioCard](radio-card.md): a bordered card with a [Radio](radio.md) atom, a title (`label.md`), a description (`body.sm`) and optional extra content on the right, like a balance.

## States

| State | Look |
|---|---|
| Default | 1px `border.base` |
| Hover | `border.hover` |
| Selected | 2px `primary.base` border, `bg.selected` |
| Disabled | `bg.disabled`, `fg.disabled`, with the reason in the description |
| Focus | `border.focus` ring |

## Use for

- Picking where the money comes from: "Cuenta Lumen •• 4417, $485,320.18 disponibles"
- Picking a plan or a delivery option

For 5 or more options, or when the options are just labels, use a Select or a Radio Group.
