# Filters

A filter menu that pairs a list of categories with the panel for the selected one, so several filters live behind one control.

## Parts

| Part | What it does |
|---|---|
| Trigger | A button with a funnel icon and an optional count of applied filters |
| Category list | Vertical list: Estatus, Proveedor, Fecha, Monto. Each can show its own count |
| Panel | The controls for the selected category: checkboxes, a date range, an amount range |
| Chips | Applied filters, shown below the trigger. Each chip shows the type and the value, and can be removed |
| Clear all | Removes every filter |

## Behavior

- Below 480px the menu becomes a drill-down: the list first, then the category with a back button.
- Counts are announced to screen readers as "3 aplicados", not just "3".
- When filters return nothing, the table shows the "No results" Empty State with a Clear filters action.

## Guidelines

- Keep search and the most-used filter (often status as Tabs) outside the menu.
- Three sizes: 32, 40 and 48.
