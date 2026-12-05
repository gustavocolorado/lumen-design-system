# StoryTimeline

The beats of a flow told left to right, one bar each: what happened and who did it. Use it where the product explains itself, such as the presentation of the scan flows or an iOS review. It sits on the AI light surface.

## Anatomy

- **Beat:** a bar (`space.1` high, `radius.pill`, track `aiLight.track`), the title in `subheading.md` and the actor in `body.md` (`aiLight.onSurfaceLow`), with 12 px between the bar and the title (`space.3`).
- **Fill color:** the user's beats fill in `primary.base`; Lumen's fill with `gradient.aiLight` and `shadow.halo`.
- **Layout:** one column per beat with 24 px gaps (`space.6`). Under 800 px the beats stack in one column.

## Props

| Prop | Use for |
|---|---|
| `beats` | The list: `title`, `actor` (`user` or `aiLight`), `actorLabel` (the actor in words, e.g. "Tú" or "Lumen") and `state`. |
| `label` | The accessible name of the list, e.g. "Who does each step". |

## States (per beat)

| State | Look |
|---|---|
| `done` | The bar is full. |
| `active` | The bar fills while the beat plays, then holds, so the eye knows where the story is. |
| `upcoming` | The bar is empty and the title is at 64 % opacity. |
| `error` | The bar is full in `border.critical`, without glow. The words say it stopped. |

## Behavior

- The active fill runs for `motion.aiLight.scan` with `motion.easing.travel`. Under reduced motion it lands at once (the base rule in `src/styles/base.css`).

## Where it is used

- The scan flows page and the iOS review screen, as the narration of the flow. The Figma component shows the same states with the `Error` property.

## Accessibility

- An ordered list named by `label`; the active beat has `aria-current="step"`.
- The state is also in words: each actor line carries a visually hidden ", done", ", in progress", ", upcoming" or ", stopped", so color and fill never carry it alone.
- Contrast: titles use `aiLight.onSurface` and actors use `aiLight.onSurfaceLow`, both checked on `aiLight.surface`; the bars are non-text and every beat also has its state in words.
