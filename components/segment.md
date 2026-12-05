# Segment

One option of a [SegmentedControl](segmented-control.md): a label in a pill, with its tone, size and state. The group, with its legend, its radios and its sliding selection, is the SegmentedControl molecule. Don't use Segment on its own to choose a value: it has no behavior.

## Anatomy

- **Pill:** `radius.pill`, `bg.hover` on hover, `bg.inverse` when selected.
- **Label:** medium emphasis; `fg.onInverse` when selected.
- **Dot (optional):** 8 px in a semantic color, decoration only.
- **Slot:** the native radio SegmentedControl puts inside. It covers the whole option.

## Variants and sizes

| Prop | Values | Notes |
|---|---|---|
| `state` | `default`, `hover`, `selected` | `hover` shows the hover look at rest; the real hover is CSS |
| `size` | `sm` 32 px, `md` 40 px (default), `lg` 48 px | The same heights, text and padding as Button |
| `tone` | `default`, `inverse` | `inverse` sits on a dark stage; the selected option becomes the light surface |

## States

- Default: an unselected option in medium emphasis.
- Hover: takes the hover background.
- Selected: filled with `bg.inverse`, label in `fg.onInverse`. Inside SegmentedControl the fill is the sliding thumb behind the option.
- Focus: 2 px ring in `border.focus` (`:has(:focus-visible)` on the inner radio).

## Behavior

- Keyboard and selection come from the radios inside, owned by SegmentedControl.
- Labels never wrap.

## Where it is used

- SegmentedControl, for every option.

## Accessibility

- The accessible name is the label text; the role and checked state come from the native radio inside.
- The dot is `aria-hidden`: the label carries the meaning.
- Contrast pairs: `fg.mediumEmphasis` on `bg.surface`, `fg.onInverse` on `bg.inverse` (already listed).
- Target: at least 32 px high.
