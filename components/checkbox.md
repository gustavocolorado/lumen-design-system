# Checkbox

A square option on its own, with no label. It needs a visible label next to it: [CheckboxField](checkbox-field.md) adds it. Use it for choices that can be on together; use [Radio](radio.md) when only one can be.

## Anatomy

- **Box:** 20 px, 1 px `border.control` on `bg.surface`, `radius.sm`.
- **Checked and mixed:** filled with `selection.base`, with a check or a minus (Lucide, `size.icon.sm`) in `selection.fg`.
- **Focus ring:** 2 px `border.focus`, 2 px outside the box.

## States

| State | Look |
|---|---|
| Off | A 1 px outline in `border.control` on the surface |
| On | Filled with `selection.base` and a check |
| Mixed (`indeterminate`) | Filled with a minus: some of the options it controls are on, not all |
| Hover | The outline of an unchecked box moves to `border.hover` |
| Focus | A 2 px ring in `border.focus`, 2 px outside. Space toggles it |
| Disabled | Visible and inactive (opacity 0.5). Say why in nearby text |

## Behavior

- A native `input type="checkbox"`. `indeterminate` is set on the element, as the platform requires, and clears when the prop goes away. Checking a mixed box makes it checked, as usual.
- It takes any input attribute and forwards its `ref` to the input.
- Not used by any screen yet; it is ready for forms and for "select all" in tables.

## Accessibility

- Role `checkbox`, with `checked` and `mixed` from the browser. Name it with a visible `label` or `aria-label`.
- Checked and mixed differ by icon (check vs minus), not by color alone.
- Contrast: `selection.fg` on `selection.base` (text 4.5:1), `border.control`, `border.hover` and `selection.base` on the surfaces (3:1). All listed in `tokens/contrast-pairs.json`.
- Target: 20 px, so put it inside a label that makes the whole row clickable (at least 24 px high).
