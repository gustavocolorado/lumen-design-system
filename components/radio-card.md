# RadioCard

One option that needs more than a label, as a card that can be chosen. The choice itself is a [RadioCardGroup](radio-card-group.md).

**Level:** molecule · **Code:** `src/components/molecules/RadioCard.tsx` · **Figma:** `RadioCard`

## Anatomy

A bordered card with a [Radio](radio.md) atom, a title (`label.md`), an optional description (`body.sm`) and optional content on the right, like a balance.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value`, `name` | `string` | required | The option and the choice it belongs to |
| `title` | `string` | required | Names the option |
| `description` | `string` | — | A line of context |
| `aside` | `ReactNode` | — | A figure on the right |
| `checked` | `boolean` | required | Whether it is the chosen one |
| `disabled` | `boolean` | `false` | Say why in the description |
| `onChange` | `(value: string) => void` | required | Called when it is chosen |

## States

Default, hover, selected, focus and disabled, as described in RadioCardGroup.

## Accessibility

- A native radio inside a `label`, so the whole card is clickable. Use it inside a group with a legend.
