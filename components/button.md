# Button

Starts an action: submit a form, open a panel, run something that takes time.

## Variants

| Variant | Use for | Avoid |
|---|---|---|
| primary | The single most important action on the screen | More than one per view |
| secondary | Supporting actions next to a primary, like Cancel or Back | Using it with no primary nearby |
| ghost | Tertiary actions in toolbars and table rows | Actions the user must find |
| destructive | Irreversible actions, like delete or revoke | Anything reversible |
| inversePrimary, inverseSecondary, inverseGhost | The same hierarchy on dark or colored surfaces | Light backgrounds |

Primary uses `primary.base` with `fg.onPrimary`. Secondary has a 1px `primary.base` border.

## Sizes

| Size | Height | Label |
|---|---|---|
| sm | `size.control.sm` (32) | `label.sm` |
| md (default) | `size.control.md` (40) | `label.md` |
| lg | `size.control.lg` (48) | `label.lg` |

Radius `md`. Icons sit before or after the label.

## States

Hover (`primary.hover`), pressed (`primary.active`), focus (2px ring `border.focus`), disabled and loading. While loading, a spinner replaces the label and the button keeps its width.

## Writing

Infinitive verbs, 3 words or fewer: "Pagar factura", "Continuar". Destructive buttons name the consequence: "Bloquear tarjeta", not "Sí".
