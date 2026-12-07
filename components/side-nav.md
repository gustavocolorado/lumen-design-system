# SideNav

The product's navigation: the company, its sections and Configuración. One per screen, placed by the `AppShell` template. For switching views inside a page use `Tabs`.

## Anatomy

- **Surface:** `nav.bg` with `nav.fg`; the logo files are used untouched.
- **Company button:** name and country on `nav.item.active`.
- **Items:** icon and label; the current one has `nav.item.active`, an accent bar and a colored icon.
- **Footer:** Configuración, an expandable group with account links and the accessibility switches.
- **Compact bar and menu button (mobile):** logo and an `IconButton` named "Menú"; the menu uses `shadow.overlay`.

## Variants and sizes

| `breakpoint` | Use for |
|---|---|
| `desktop` | Wider than 720 px: a 232 px column, always open |
| `mobile` | 720 px and below: a bar that opens the menu over the content |

Left out, the component follows the screen. The prop forces one layout, for the catalog and tests.

## States

Default, hover, focus, current page. Compact: menu closed and open.

## Behavior

- The menu button opens and closes the compact menu; its icon changes from the menu lines to a cross.
- The menu closes on Escape (focus goes back to the button), on following a link, and when focus leaves the navigation.
- It is a disclosure, not a modal: nothing is trapped, and focus never stays behind the open menu.
- In the `AppShell` the bar stays at the top while the page scrolls, and a long menu scrolls inside itself.
- The menu unrolls from the bar in `motion.duration.slow` with `easing.emphasized`, and rolls back in `motion.duration.normal` with `easing.exit`. While closing it is `inert`.
- Reduced motion (system or the site switch) opens and closes it at once. Browsers without discrete transitions close it at once.

## Where it is used

- Home and the invoice payment screens, through `AppShell`.

## Accessibility

- `nav` named "Principal"; the current item has `aria-current="page"`.
- The menu button exposes `aria-expanded` and `aria-controls`, and is 40 × 40 px.
- The closed compact menu is hidden from the keyboard and screen readers.
