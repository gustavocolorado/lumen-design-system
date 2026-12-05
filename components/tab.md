# Tab

One tab: a label, a 3 px line when it is selected and an optional status dot. The bar that groups tabs, with its arrow-key navigation, is the [Tabs](tabs.md) molecule. Use Tab only inside a `tablist`.

## Anatomy

- **Label:** `label.md`, medium emphasis; high emphasis on hover; `fg.link` when selected.
- **Line:** 3 px at the bottom, `fg.link`, only when selected.
- **Dot (optional):** 8 px in a semantic color (`tone`), decoration only: the label carries the meaning.

## Variants

| Prop | Values | Notes |
|---|---|---|
| `selected` | `false`, `true` | Sets `aria-selected` and the line |
| `tone` | `success`, `warning`, `critical`, `neutral` | Shows the dot. Without it, no dot |

## States

- Default: a label in medium emphasis.
- Hover: the label moves to high emphasis.
- Selected: the label and a 3 px line take the link color.
- Focus: a 2 px ring in `border.focus`, drawn inside the tab.

## Behavior

- A native `button` with role `tab`. It forwards its `ref` and any button attribute, so Tabs can manage roving focus.
- Labels never wrap.

## Where it is used

- Tabs, for every tab.

## Accessibility

- Role `tab`, `aria-selected`, named by its label.
- The selected tab is shown by the line and the label color, not by color alone.
- Target: 48 px high, the full width of the label.
