# File Upload

Lets the user attach files by dragging them or browsing.

## Parts

- **Trigger:** a button, for tight spaces.
- **Dropzone:** a dashed area with an icon, text and the accepted formats. It has a regular and a compact layout.
- **File list:** one item per file, with its name, size and status.

## Dropzone

| State | Look |
|---|---|
| Idle | 1px dashed `border.control`, `bg.highlight` |
| Drag over | `border.focus`, `bg.selected` |
| Disabled | `bg.disabled`, `fg.disabled` |

## File item statuses

| Status | What the item shows |
|---|---|
| uploading | Spinner and "Subiendo…" |
| success | Check icon and a remove action |
| warning | The file was accepted with an issue |
| invalid | What's wrong, like "Este archivo pesa más de 10 MB" |

The status only drives the styling. Your app decides the content of each one.

## Related

**File Viewer** previews PDFs, images and XML next to a form, with zoom, file tabs and an optional metadata header. It is used for invoices and receipts.
