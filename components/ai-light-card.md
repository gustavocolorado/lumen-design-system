# AILightCard

Lumen's insight card: what the AI noticed, one insight at a time, with an action in a cut-out corner. For a message the system writes, use `Banner`.

## Anatomy

- **Chip:** `AILightChip`, which says the AI wrote it.
- **Title and description:** `heading.sm` and `body.md`.
- **Dots and pause:** one 24 px target per insight plus pause or resume.
- **Corner action:** medium emphasis, in the cut-out bottom right.

## Variants and sizes

| Screen width | Layout |
|---|---|
| 640 px and up | The text stops before the corner action's column |
| 360 to 639 px | The text takes the whole width; the dots share the cut-out's row |
| Under 360 px | The dots stay under the paragraph, above the cut-out |

## States

Rotating, paused, held (hover or focus), and a picked insight.

## Behavior

- Insights rotate every 6 s and pause on hover, on focus, with the pause button and with reduced motion.
- Below 1024 px the title and description reserve two lines, so rotating does not move the page.

## Where it is used

- Home, above the key numbers.

## Accessibility

- Region named "Lumen". The current dot has `aria-current`.
- A picked insight is announced politely; rotation is not.
