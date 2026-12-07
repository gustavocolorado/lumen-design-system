# Radio

A round option on its own, with no label. It needs a visible label or a legend next to it. For several options with one choice use a group of Radios with the same `name`; for choices that can be on together use [Checkbox](checkbox.md). With a label, use [RadioField](radio-field.md). [RadioCard](radio-card.md) and [SegmentedControl](segmented-control.md) are built on native radios too.

## Anatomy

- **Ring:** 20 px, 1 px `border.control` on `bg.surface`, `radius.pill`.
- **Checked:** the border becomes 6 px in `selection.base`, around an empty center.
- **Focus ring:** 2 px `border.focus`, 2 px outside the ring.

## States

| State | Look |
|---|---|
| Off | A 1 px ring in `border.control` on the surface |
| On | A 6 px ring in `selection.base` around the empty center |
| Hover | The ring of an unchecked radio moves to `border.hover` |
| Focus | A 2 px ring in `border.focus`, 2 px outside |
| Disabled | Visible and inactive (opacity 0.5). Say why in nearby text |

## Behavior

- A native `input type="radio"`: radios with the same `name` form a group. Arrow keys move between them and select; Tab enters and leaves the group.
- It takes any input attribute (`checked`, `onChange`, `name`, `value`, `disabled`).
- Not used by any screen yet; it is ready for forms.

## Accessibility

- Role `radio`, with its checked state from the browser. Name it with a visible `label` or `aria-label`; name the group with a `fieldset` and `legend`.
- The checked state is shown by the ring width, not by color alone.
- Contrast: `border.control` and `border.hover` on `bg.surface` and `bg.base` (3:1, non-text UI), `selection.base` on both. All listed in `tokens/contrast-pairs.json`.
- Target: 20 px, so put it inside a label that makes the whole row clickable (at least 24 px high).
