# Side Sheet

A panel that slides in from the right. It is Prism's default overlay for viewing, creating, editing and confirming.

## Specs

| Property | Value |
|---|---|
| Width | 480 (md), 640 (lg). Full screen on mobile |
| Surface | `bg.surface`, shadow `left` |
| Header | `heading.sm` title and a close button |
| Footer | Sticky. Primary action on the right, secondary on its left |
| Backdrop | `overlay` |

## When to use it

- A record's detail: a card, a transaction or a payment
- Create and edit forms
- Confirmations and deletions

For long flows that don't fit in a sheet, use a full page. Prism uses a Dialog only to warn about losing progress or to play media.
