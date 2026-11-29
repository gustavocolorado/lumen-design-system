# Alert, iOS

**Version:** 0.1 · **Status:** draft · **Parity:** adapted · **Based on:** `Alert.tsx`, `alert.md`

## Contract (same as web)

Say what happened and what to do. Status has a symbol and words. Errors the user must fix stay on screen.

## iOS rendering

| Situation | iOS |
|---|---|
| A message about the content | Custom inline `Section` with `bg.*` and `fg.*` |
| Confirm discarding edits | Native `confirmationDialog` |
| A file that can't be read | Full-screen `ContentUnavailableView` with "Intentar de nuevo" and "Subir otro archivo" |

Don't use the system `alert` for field problems: it hides the field and disappears once dismissed. Inline messages that appear after an action are announced with `AccessibilityNotification.Announcement`.

On the review screen, "continue with flags left" needs no extra alert: scroll to the summary and announce it.
