# StatCard

A key number with its label and context, on the insight Card.

**Level:** molecule · **Code:** `src/components/molecules/StatCard.tsx` · **Figma:** `StatCard` (`Content`)

## Anatomy

Label (and an optional aside such as a `Tag`), value (`amount.lg`), then in any order of need: suffix, meta line, footer (a progress bar) and actions.

## Props

| Prop | Type | Description |
|---|---|---|
| `label` | `string` | What the number is; also names the section |
| `value` | `string` | Already formatted; it rolls in with `Count` |
| `valueSuffix` | `string` | Smaller line with the value, e.g. a limit |
| `meta`, `aside`, `footer`, `actions` | `ReactNode` | Context and actions. Actions are medium or low emphasis |
| `insight` | `CardInsight` | Where the light sits |

## Behavior

- The value sits right under the label, so values line up across a row of cards whatever follows them.
- `amount.lg` shrinks on mobile through the token; the component has no type rules of its own.
- At 639px or less the card is shorter, since nothing sits beside it.
- At 639px or less the suffix (`body.sm`) sits beside the value on its baseline, and wraps under it if the pair does not fit.

## Accessibility

A `section` named by the label. Status in the aside always has text.
