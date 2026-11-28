# Empty State

Explains why a list, table or section has nothing to show.

## The three cases

| Case | Message | Action |
|---|---|---|
| First use | Why it's empty and what will appear | Create the first item |
| No results | The filters returned nothing, and what to try | Clear filters |
| No permission | The user can't see this, and who can change that | None, or request access |

## Specs

| Size | Use for | Illustration |
|---|---|---|
| sm | Inside a card or a side sheet | None |
| md (default) | A table or section in the app | Yes |
| lg | The whole screen is empty | Yes |

Title: 2 lines at most. Description: 3 lines at most.

## Not for

- Loading: use Skeleton.
- Errors: use Alert.
- A single empty field: show `--`.
