# RadioField

A Radio with its label: one option of a choice where only one can be picked.

**Level:** molecule · **Code:** `src/components/molecules/RadioField.tsx` · **Figma:** `RadioField`

## Anatomy

1. **Control:** a [Radio](radio.md) atom.
2. **Label:** `label.md`, `fg.highEmphasis`. It names the option.
3. **Description** (optional): `body.sm`, `fg.lowEmphasis`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | required | Names the option |
| `description` | `string` | — | What choosing it means, or why it can't be chosen |
| `checked`, `disabled`, `name`, `value`, `onChange` | native radio | — | Passed to the input |

## Use it when

- Only one option of a short list can be picked and each needs just a name.
- For an option with a description and a figure in a card, use [RadioCard](radio-card.md). For five or more options, use a Select. For a setting that is on or off, use [Switch](switch.md).

## States

Default, hover, selected, focus and disabled. Pointing at the label shows the control's hover. Disabled dims the label and the control; say why in the description.

## Accessibility

- The label is the accessible name and the description is read as its description. The whole line is clickable and at least 24 px high.
- Put the options of one choice in a `fieldset` with a `legend` and give them the same `name`: arrow keys move between them.
