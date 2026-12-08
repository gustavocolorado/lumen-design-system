# MultiSelect

Several choices out of a short list, in the space of one field. Mainly for filters.

**Level:** molecule · **Code:** `src/components/molecules/MultiSelect.tsx` · **Figma:** not built yet

## Anatomy

1. **Field:** the same box, label and outline as [Input](input.md) inside a Field. It shows the chosen option, "first +N" for several, or the empty text.
2. **Chevron:** down when closed, up while the list is open.
3. **List:** `bg.surface`, `border.base`, `shadow.overlay`. An optional hint, one [CheckboxField](checkbox-field.md) per option and a button to remove the selection.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | text | required | What is being chosen |
| `options` | `{ value, label }[]` | required | The choices, in order |
| `value` | `string[]` | required | The chosen values; empty means no filter |
| `onChange` | function | required | The new values, in the order of the list |
| `emptyText` | text | required | What the box says with nothing chosen |
| `hint` | text | | How the choices combine |
| `clearLabel` | text | "Quitar selección" | The button that removes every choice |
| `open` | boolean | | Controls the list from outside |

## Use it when

- Several options can be on together and the list is too long, or too secondary, to leave on screen.
- Say with `hint` whether results must match any of the choices or all of them.
- For one choice use [Select](select.md). For a few choices that everyone should see, use checkboxes on the page.

## Accessibility

- A button with `aria-expanded`; its name has the label and every chosen option. The list is a labelled group of native checkboxes.
- Enter or Space opens it, Tab moves through the options, Space checks them, Escape closes it and returns to the button.
- It closes when focus or the pointer goes elsewhere. Each change applies at once, so the screen should announce the new count of results.
- Options are at least 32 px high. Nothing moves.
