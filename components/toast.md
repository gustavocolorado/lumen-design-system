# Toast

A short confirmation that appears and disappears on its own.

## Statuses

neutral, success, warning and critical. Each one has its icon.

## Specs

| Property | Value |
|---|---|
| Position | Bottom center on mobile, bottom right on desktop |
| Surface | `fg.highEmphasis` background with `fg.inverse` text |
| Radius | `md` |
| Duration | 5 seconds, longer if it has an action |

## Guidelines

- Short and in past tense: "Pago programado."
- It can have one action, like "Deshacer".
- Don't use it for errors the user must fix. Use an Alert near the problem.
- Never put the only path to something important in a toast. It disappears.
