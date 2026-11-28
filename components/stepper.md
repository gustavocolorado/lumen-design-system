# Stepper

Shows where the user is in a flow with several steps.

## Anatomy

A row of steps, each with an indicator (number or check), a label and an optional description. A line joins the steps.

## Step states

| State | Indicator | Label |
|---|---|---|
| Upcoming | Number, `border.control` outline | `fg.lowEmphasis` |
| Current | Number, `primary.base` fill | `fg.highEmphasis`, `label.md` |
| Completed | Check, `primary.base` fill | `fg.mediumEmphasis` |
| Error | Alert icon, `border.critical` | `fg.critical` |

## Layout

- Horizontal on desktop, above the content.
- On mobile it collapses to "Paso 2 de 4" and the current step's name.

## Guidelines

- Use it for 3 to 5 steps. With 2 steps, a title is enough.
- Completed steps can be clicked to go back. Upcoming steps can't.
