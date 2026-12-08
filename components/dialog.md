# Dialog

A window over the page for something that is looked at and then closed.

**Level:** molecule · **Code:** `src/components/molecules/Dialog.tsx` · **Figma:** not built yet

## Anatomy

1. **Backdrop:** `overlay`.
2. **Surface:** `bg.surface`, radius `overlay`, shadow `overlay`. Up to 672 px wide; the whole screen on a phone.
3. **Header:** title (`heading.sm`), optional icon buttons and a close button.
4. **Body:** scrolls when it is taller than the window.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | required | Whether it is on screen |
| `title` | `string` | required | Names and heads the dialog |
| `onClose` | `() => void` | required | Escape, the close button and a click outside call it |
| `closeLabel` | `string` | `"Cerrar"` | Name of the close button |
| `actions` | `ReactNode` | — | Buttons before the close button, centered with it; use the 40 px size so they match |
| `size` | `"md" \| "lg"` | `"md"` | 672 or 960 px wide; use `lg` for two columns. On a phone both are full screen |

## When to use it

- To show something in context without leaving the page, such as a component in the library.
- To warn about losing progress, or to play media.

The [Side Sheet](side-sheet.md) spec makes the sheet the default overlay for a record's detail, forms and confirmations, and that stands. The component library uses a Dialog by decision of the design lead (2026-12-07): it is a look at a component, with wide previews, not a record to work on.

## Accessibility

- A native modal `dialog` named by its title: the page behind is inert and focus stays inside.
- Focus starts on the close button. Escape closes it, and focus returns to what opened it.
- It only fades in, so there is no movement to reduce.
