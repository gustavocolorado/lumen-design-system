# StepMarker

The 20 px round mark of one step in a list of steps: done, active, pending or failed. Used by [ReadingProgress](../src/components/organisms/ReadingProgress.tsx). The [Stepper](stepper.md) has its own 24 px numbered indicator, which is a different mark.

## Anatomy

- **Circle:** 20 px (`size.icon.md`), `radius.pill`.
- **Icon:** 16 px (`size.icon.sm`), centered. Check for done, CircleAlert for failed, the Spinner atom for active.

## Props

| Prop | Use for |
|---|---|
| `state` | `done`, `active`, `pending` or `failed`. |

## States

| State | Look |
|---|---|
| `done` | Check in `ai.light.fg` on a `ai.light.bg` circle. |
| `active` | Spinner in `ai.light.fg`, no circle. |
| `pending` | Empty ring, 1 px `border.subtle`. |
| `failed` | CircleAlert in `fg.critical`, no circle. |

## Behavior

- The spinner turns with `motion.*` timing and shows a frozen arc under reduced motion (the Spinner atom handles it).
- It never takes focus and has no hover state.

## Where it is used

- ReadingProgress, one per step.

## Accessibility

- Decorative: `aria-hidden`, and it carries no name. The state is always said in text next to it: the step's label, plus a visually hidden "Hecho" or "Falló" for done and failed. The active step is announced by the `aria-live` region of ReadingProgress.
- Contrast: `ai.light.fg` on `ai.light.bg` and `fg.critical` on the surface reuse pairs already listed. The pending ring (`border.subtle`) is low contrast on purpose: it only says "not yet", and the text carries the meaning.
