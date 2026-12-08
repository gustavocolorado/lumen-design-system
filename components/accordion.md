# Accordion

Sections that open and close one by one, for long information that most people skip.

**Level:** molecule · **Code:** `src/components/molecules/Accordion.tsx` · **Figma:** not built yet

## Anatomy

1. **Divider:** `border.subtle` between sections. No boxes or fills.
2. **Summary:** title (`label.md`, `fg.highEmphasis`; `fg.link` on hover) and a plus that becomes a minus.
3. **Content:** `body.sm`, `fg.mediumEmphasis`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `{ id, title, content }[]` | required | The sections, in order |

## Use it when

- The page has detail that is useful sometimes, and a title is enough to decide whether to read it.
- Don't hide what everyone needs, or errors. To switch between sections of content, use [Tabs](tabs.md).

## Accessibility

- Native `details` and `summary`: Enter and Space open and close, and the state is announced. Several can be open.
- The summary is at least 40 px high. The icons are decoration.
- Nothing moves, so there is nothing to reduce.
