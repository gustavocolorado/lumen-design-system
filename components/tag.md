# Tag

Shows the status of a record in one to two words. The label always carries the meaning; color reinforces it.

## Variants

| Variant | Background | Use for | Contrast |
|---|---|---|---|
| `glass` (default) | Translucent over dark backgrounds (navy.800+) | Insight cards, dark insight overlays | 5.3:1+ |
| `glass-light` | Saturated solid colors on light backgrounds | Tables, lists, light surfaces | 5.3:1+ |

## Statuses (all variants)

All 7 statuses supported in both glass and glass-light:
- **neutral** — Draft, scheduled, cancelled
- **info** — In progress
- **success** — Paid, approved
- **warning** — Needs approval, due soon
- **critical** — Failed, rejected, errors
- **advice** — Suggestions, recommendations
- **intelligence** — AI-generated insights, Clara actions

## Specs

Height 24px, padding 0 8px, radius `radius.pill`, font `label.sm`. Optional 16px icon before label.

## Usage

```tsx
// On dark insight card:
<Tag status="critical" variant="glass">Fallido</Tag>

// In table or light surface:
<Tag status="success" variant="glass-light">Pagado</Tag>
```

## Accessibility

- Text color always matches status (fg.critical, fg.success, etc.)
- Both variants meet 5.3:1 contrast (exceeds Clara standards)
- Variants chosen by background context, not personal preference
- Label is always required; never rely on color alone
