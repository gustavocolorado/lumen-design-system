# Text switch

The text version of [Switch](switch.md): the same on/off setting, shown only as words. The pill names the current option; a click moves to the other. No icon, no thumb.

## When to use

- The two options read better as words than as a sun or moon: "Claro" / "Oscuro", "Deslizador" / "Lado a lado".
- The setting is about content, not a system preference.

## Anatomy

- **Label:** one or two words that name the setting.
- **Pill:** 24 px high, shows the current option in words (`label.sm`). Off uses `border.control`; on uses the high-emphasis text color.

## Tones

Same as Switch: `page` for page content, `nav` for the product sidebar.

## Layout

Same as Switch: the row fills its container, the label wraps before the pill, and the pill sits at the end of the row.

## Behavior

- Keyboard: Space or Enter moves to the other option; the focused control shows the focus ring (`border.focus`, 2 px).
- Role `switch` with `aria-checked`. The pill text is the visible state, so no extra reading text is needed.
- Keep the labels short: one or two words per option.
