# SectionCard

A titled section of a page on a Card: a header with an optional action, optional key figures, then the content.

**Level:** molecule · **Code:** `src/components/molecules/SectionCard.tsx` · **Figma:** `SectionCard`

## Anatomy

1. **Header:** title (`heading.sm`, an `h2` that names the section) and one action area on the right.
2. **Figures** (optional): label and value pairs with a rule on the left (`border.subtle`), as a description list.
3. **Body:** `padded` (default) or `flush`, for tables and lists that run edge to edge.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | required | Names the section |
| `action` | `ReactNode` | — | A link, or a select and icon buttons |
| `figures` | `{ label, value }[]` | — | Key figures above the content; values already formatted |
| `body` | `"padded" \| "flush"` | `"padded"` | Body padding |

## Responsive behavior

- Title and actions share one line. A long title wraps to a second line to make room; the actions drop below only if the title would be narrower than 80px.
- Figures sit in a row and wrap as the card narrows.

## Accessibility

- The card is a `section` labelled by its title.
- Actions keep their own names; icon buttons need a `label`.
