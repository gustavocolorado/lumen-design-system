# Date Picker

A date input the user can type into, with a calendar in a popover.

## Parts

- **Input:** segmented as `dd/mm/aaaa`. Each part is edited on its own, and arrow keys move between them.
- **Calendar:** a month grid. Clicking the month opens a month and year view.
- **Clear button:** optional, appears once there's a value.

## Modes

| Mode | Use for |
|---|---|
| Single | One date, like a payment date |
| Range | A start and an end date, with shortcuts like "Últimos 30 días" and "Este mes" |

A range shows two months side by side above 640px and one month below.

## Rules

- `min` and `max` limit the selectable dates. Unavailable dates are disabled in the calendar and mark the input invalid if typed.
- The date's locale follows the user's market.
- Three sizes: 32, 40 and 48.
