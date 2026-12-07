# NavItem

One destination of the [SideNav](side-nav.md): an icon and its name.

**Level:** molecule · **Code:** `src/components/molecules/NavItem.tsx` · **Figma:** `NavItem`

## Anatomy

An icon (`nav.fgLow`) and a label (`label.md`, `nav.fg`). The current one has the active background, a colored icon and a bar at its start.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | required | Names the destination |
| `icon` | `LucideIcon` | required | Decoration: the label carries the meaning |
| `href` | `string` | required | Where it goes |
| `active` | `boolean` | `false` | The page the person is on |

## States

Default, hover, focus and current.

## Accessibility

- It is a link. The current one has `aria-current="page"` and is marked by shape and background, not by color alone.
- It uses the navigation colors, so use it only on the navigation surface (`nav.bg`).
