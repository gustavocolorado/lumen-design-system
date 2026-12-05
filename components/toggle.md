# Toggle

The switch on its own: a track and a thumb, with no label and no behavior. A [Switch](switch.md) (molecule) adds the label and the state text. Use Toggle alone only inside a component that already labels it and owns its role.

## Anatomy

- **Track:** 40 × 24 px, `radius.pill`. Off uses `border.control`; on uses the high-emphasis text color.
- **Thumb:** 20 px. Moves to the end when checked. Off: `bg.surface`; on: `bg.base`.
- **Thumb icon (optional):** a sun, a moon or similar, decoration only.

## Props

| Prop | Values | Notes |
|---|---|---|
| `checked` | `false`, `true` | Moves the thumb and fills the track |
| `disabled` | `false`, `true` | Opacity 0.5 |
| `tone` | `page` (default), `nav` | `nav` follows the navigation tokens (`nav.fg`, `nav.bg`, `nav.fg.low`) |
| `icon` | node | In the thumb |
| `focus` | `false`, `true` | Draws the focus ring at rest, for the catalog |

## States

- Off, on, disabled (opacity 0.5).
- Focus: a 2 px ring in `border.focus`, 2 px outside the track. In a Switch the ring goes around the whole row.

## Behavior

- Presentational: it has no event handlers. The component that holds it toggles `checked`.
- Reduced motion: the thumb's movement follows the site's motion setting (see R16).

## Where it is used

- Switch, for every setting.

## Accessibility

- Hidden from assistive technology (`aria-hidden`): the holder provides the role `switch`, the name and the state text.
- Contrast: track and thumb pass 3:1 in both themes (non-text UI, WCAG 1.4.11); the pairs are the ones Switch already lists.
- Target: 40 × 24 px; the holder's row is the target.
