# TaskList

Things waiting on the user, each with a title, a line of detail and its status.

**Level:** organism · **Code:** `src/components/organisms/TaskList.tsx` · **Figma:** `TaskList` (`Breakpoint`)

## Props

| Prop | Type | Description |
|---|---|---|
| `tasks` | `{ id, title, detail, status, tone, href? }[]` | The tasks, most urgent first |

## Behavior

- With `href`, the title is a link to the task.
- The status is a `Tag` with text, never color alone.
- On desktop the tag sits at the right of the task. At 720px or less it goes under the detail, so a long title never runs into it.

## Accessibility

A list (`ul`/`li`): screen readers announce how many tasks there are. Reading order is title, detail, status in both layouts.
