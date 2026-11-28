# IconButton

Icon-only button for compact layouts where text won't fit: chart actions, toggles, filters. The label is required for screen readers.

## Sizing

- `sm` (default): 32×32 px. For secondary actions.
- `md`: 40×40 px. For primary/medium actions in toolbars.

Both hit the 24×24 px touch target minimum.

## Props

| Prop | Type | Required | Default | Notes |
|---|---|---|---|---|
| `icon` | Lucide icon | ✓ | — | The icon component to render |
| `label` | string | ✓ | — | Accessibility name: "Expand", "More options", etc. |
| `size` | `"sm" \| "md"` | | `"sm"` | 32px or 40px |
| `aria-pressed` | boolean | | — | For toggle buttons |
| `onClick` | function | | — | Click handler |
| `className` | string | | — | Custom class |

## Keyboard & Accessibility

- **Focus ring**: visible on keyboard focus (border.focus token)
- **Label**: always visible in browser dev tools and screen readers
- **Tab stop**: included in tab order
- **Pressed state**: use `aria-pressed={true}` for toggles (e.g., expand/collapse)

## Example

```tsx
import { Maximize2, MoreHorizontal } from "lucide-react";
import { IconButton } from "./IconButton";

export function ChartActions() {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <IconButton 
        icon={Maximize2} 
        label={expanded ? "Collapse chart" : "Expand chart"}
        aria-pressed={expanded}
        onClick={() => setExpanded(!expanded)}
      />
      <IconButton 
        icon={MoreHorizontal} 
        label="More options"
        onClick={() => showMenu()}
      />
    </>
  );
}
```

## Related

- **Button** — text buttons with icons; use when text fits
- **ConfidenceMarker** — icon-only indicator for data provenance
