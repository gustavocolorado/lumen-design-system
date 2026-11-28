# Skeleton

Placeholder shapes that show the layout while content loads.

## Specs

| Property | Value |
|---|---|
| Fill | `bg.highlight` |
| Radius | Matches the element it replaces: `sm` for text lines, `md` for controls, `full` for avatars |
| Animation | A soft pulse. Static when the user prefers reduced motion |

## Guidelines

- Mirror the real layout: same number of rows, same widths.
- Use it when the shape of the content is known. Use a Spinner for short actions inside a control.
- Use Global Spinner only when the whole app is busy and there's no layout to show.
- Don't show a skeleton for less than about 300 ms. It reads as a flicker.
