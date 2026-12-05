# IconBadge

The 48 px circle that holds one 24 px icon, used to give a zone a symbol, such as the Upload icon of [FileUpload](file-upload.md). It is not a button: for an action shown only as an icon, use [IconButton](icon-button.md).

## Anatomy

- **Circle:** 48 px (`space.12`), `radius.pill`.
- **Icon:** 24 px (`size.icon.lg`), `fg.link`, centered.

## Props

| Prop | Use for |
|---|---|
| `icon` | The Lucide icon or Lux mark to show. |
| `surface` | The zone the badge sits on. `surface` (default): circle in `bg.selected`, for a `bg.surface` zone. `selected`: circle in `bg.surface`, for a `bg.selected` zone. |

## Behavior

- The circle takes the opposite of its zone so it never disappears into it. FileUpload passes `surface="selected"` while a file is dragged over, because the drop zone turns `bg.selected`.
- Movement (FileUpload lifts it on drag-over) belongs to the parent and uses `motion.*` tokens.

## Where it is used

- FileUpload drop zone.

## Accessibility

- Decorative: `aria-hidden`. The text next to it ("Arrastra tu archivo o explora") says what it means.
- Contrast: `fg.link` on `bg.selected` and on `bg.surface`, checked at the text level (4.5:1). `bg.selected` was added to the `fg.link` row of `tokens/contrast-pairs.json`; `bg.surface` was already there.
