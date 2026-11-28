# Alert

A message about the current screen or something the user just did.

## Statuses

neutral, info, success, warning, critical and advice. Each one uses its `bg.*` for the surface and `fg.*` for the icon and title.

## Anatomy

Icon, title (`label.md`), description (`body.md`), an optional action and an optional close button.

## Guidelines

- Say what happened and what to do next.
- The action is a plain link by default. Use a button only when it needs more weight.
- Don't use an Alert for announcements. Use a Banner.
- Don't use it for confirmations that disappear on their own. Use a Toast.
