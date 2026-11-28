# Tag

Shows the status of a record.

## Statuses

| Status | Colors | Use for |
|---|---|---|
| neutral | `bg.highlight`, `fg.mediumEmphasis` | Draft, scheduled, cancelled |
| info | `bg.info`, `fg.info` | In progress |
| success | `bg.success`, `fg.success` | Paid, approved |
| warning | `bg.warning`, `fg.warning` | Needs approval, due soon |
| critical | `bg.critical`, `fg.critical` | Failed, rejected |
| advice | `bg.advice`, `fg.advice` | Suggestions |

## Specs

Height 24, padding 0 8, radius `sm`, `label.sm`. An optional 16px icon can sit before the label.

## Guidelines

- Color alone never carries the meaning. The label always says the status.
- Keep labels to 1 or 2 words.
