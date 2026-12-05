# Tabs

Switches between views. Each tab stands for a section of the page, and the selected tab shows its section. For choosing one value among options on the same screen, use [SegmentedControl](segmented-control.md) instead.

## Status dots

A tab bar shows a status dot on **all** its tabs or on **none**, never mixed. This is the bar-level `status` prop: `none` (default) or `dot`. With `dot`, each item's `tone` (`success`, `warning`, `critical` or `neutral`) picks the color of its dot; an item without a tone gets the neutral dot. With `none`, no dots are drawn even if items carry a `tone`. The dot is decoration; the label carries the meaning (R12). Used by the invoice cases on Scan flows.

Status and width are independent: choose Status (`none` | `dot`), then Width (`hug` | `fill`).

## Widths

- **Hug (default):** each tab is as wide as its label. Use it when the sections have different names and lengths.
- **Fill:** the tabs share the row width equally, with the label centred. Use it for two to four views of the same kind.

Don't mix the two in one row.

## Anatomy

A Molecule: the bar groups [Tab](tab.md) atoms and adds the arrow-key navigation.

- **Divider:** a full-width line under the tab row.
- **Tab:** the [Tab](tab.md) atom: text label (`label.md`), 48 px high, no pill.
- **Indicator:** 3 px under the selected tab. The selected label uses the link color.

## Behavior

- One tab is selected at a time. Clicking a tab selects it.
- Keyboard: Left and Right move between tabs and wrap at the ends; Home and End go to the first and last tab. Moving with the arrows also selects the tab.
- Roving focus: only the selected tab is in the Tab order. Pressing Tab leaves the tab row.
- Each tab should be named by what its section shows, using one or two words.

## Accessibility

- The row has role `tablist` with a name (`label`); each tab has role `tab` and `aria-selected`.
- The selected tab is shown by the indicator and by its label's color and weight, not by color alone.
- Focus: the focused tab shows the focus ring (`border.focus`, 2 px).
- Target: 48 px high, the full width of each label.

## Where it is used

- Components: the five levels (Foundations, Atoms, Molecules, Organisms, Lumen).
- Tokens: the four views (Semantic, Primitives, iOS differences, Governance).
