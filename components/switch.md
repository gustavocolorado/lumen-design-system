# Switch

A labelled on/off setting. The label names the setting, the track shows the state, and an optional icon sits in the thumb (for example a sun or a moon). The state is also read as text, so the switch never relies on color or position alone.

## Anatomy

A Molecule: the [Toggle](toggle.md) atom plus a label and the state text. The public props and the behavior are the ones below.

- **Label:** one or two words that name the setting: "Tema", "Reducir movimiento", "VS".
- **Toggle:** the track and the thumb, from the Toggle atom. Track: 40 × 24 px. Off uses `border.control`; on uses the high-emphasis text color.
- **Thumb:** 20 px, with an optional icon (sun, moon). Moves to the end when on.
- **State text:** read by screen readers only, e.g. "Modo oscuro", "Lado a lado", "On" / "Off".

## Layout

- The row fills its container and never sets a fixed width, so it respects the maximum width of wherever it sits.
- The label takes the space that is left and wraps onto more lines before the track does.
- The track always sits at the end of the row, 40 × 24 px, whatever the length of the label.
- Switches in the same group share the track size and the alignment, so they read as one family.

## Tones

| Tone | Use for | Colors |
|---|---|---|
| `page` (default) | Settings inside page content | Page tokens: follow the theme |
| `nav` | Settings inside the product sidebar | Navigation tokens: follow the theme |

## Behavior

- Keyboard: Space or Enter toggles it; the focused switch shows the focus ring (`border.focus`, 2 px).
- `disabled` keeps it visible and inactive (opacity 0.5). Don't use it to hide a setting.
- The label stays visible. Don't use the icon as the only label.
- Reduced motion: the thumb's movement follows the site's motion setting (see R16).

## Where it is used

- **Sidebar, Configuración:** "Tema" (icon: sun or moon) and "Reducir movimiento" (no icon), `tone="nav"`.
- **Before and after:** "Theme" (sun or moon), `tone="page"`. The comparison mode uses SegmentedControl.
- **Page header (Components, Tokens, Mobile iOS):** "Theme", `tone="page"`. Mobile iOS adds "Annotations" under it.

## Accessibility

- Role `switch` with `aria-checked`.
- Contrast: the track and thumb pass 3:1 in both themes (non-text UI, WCAG 1.4.11).
- Target: at least 24 × 24 px. The whole row is the target.
