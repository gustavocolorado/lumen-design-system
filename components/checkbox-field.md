# CheckboxField

A Checkbox with its label: a choice that can be on together with others, or one thing to accept.

**Level:** molecule · **Code:** `src/components/molecules/CheckboxField.tsx` · **Figma:** `CheckboxField`

## Anatomy

1. **Control:** a [Checkbox](checkbox.md) atom.
2. **Label:** `label.md`, `fg.highEmphasis`.
3. **Description** (optional): `body.sm`, `fg.lowEmphasis`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | required | What is accepted or included |
| `description` | `string` | — | What it means, or why it can't be changed |
| `indeterminate` | `boolean` | `false` | Some of the options it controls are on, not all |
| `checked`, `disabled`, `onChange` | native checkbox | — | Passed to the input |

## Use it when

- Several options can be on at once, or the person accepts something before continuing.
- For a setting that takes effect at once, use [Switch](switch.md). When only one option can be picked, use [RadioField](radio-field.md).

## States

Unchecked, checked, mixed, hover, focus and disabled. Pointing at the label shows the control's hover.

It has no error state yet: when a form needs one, add it here, not in a screen.

## Accessibility

- The label is the accessible name and the description is read as its description. The whole line is clickable and at least 24 px high.
- Space toggles it. Several related options go in a `fieldset` with a `legend`.
