# SegmentedControl

A small set of mutually exclusive views. Every option is visible; the selected one is filled, and the fill slides to it. Built on native radios, so arrow keys move between options and the group has a name.

A Molecule: the group renders one [Segment](segment.md) atom per option and adds the legend, the radios and the sliding selection.

## Sizes

The same sizes as [Button](button.md): same height, text and horizontal padding.

| Size | Height | Text | Horizontal padding | Use for |
|---|---|---|---|---|
| `sm` | 32 px (`size.control.sm`) | `label.sm` (12 px) | `space.4` | Dense toolbars, table headers, filters |
| `md` (default) | 40 px (`size.control.md`) | `label.md` (14 px) | `space.5` | Views on a page, the usual choice |
| `lg` | 48 px (`size.control.lg`) | `label.lg` (16 px) | `space.6` | Primary choices in a form or a flow step |

Pick one size per group. Don't mix sizes in one row.

## Tones

- `default`: on page surfaces.
- `inverse`: on a dark stage (for example the flow's presentation stage). The selected fill uses the inverse colors.

## Behavior

- Exactly one option is selected. Arrow keys move the selection; Tab moves to the group, then past it.
- The selection slides in about 120 ms. With reduced motion, it jumps to the new option (see R16).
- The optional `label` is shown above the control when given; without it, the control shows no text of its own.
- Status dots are not part of this component. A status needs a text label (R12).

## Accessibility

- Radio group named by `legend` (read by screen readers, hidden visually).
- The selected option is conveyed by the fill and by the text color, not by color alone: the fill moves with the selection.
- Focus: the focused option shows the focus ring (`border.focus`, 2 px).
- Target: each option is at least 32 px high (sm); md and lg are 40 px and 48 px.
