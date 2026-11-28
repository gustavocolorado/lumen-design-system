# File Viewer

Previews invoices, receipts and attachments, usually next to a form.

## Parts

| Part | What it does |
|---|---|
| Header | Optional document metadata: supplier, type, status, amount |
| Preview | Renders PDF, images, HEIC and XML. Other types show a "Preview not available" state with a download action |
| Toolbar | A vertical bar with zoom, download and delete |
| Footer | File tabs and an Upload action. Arrows appear when tabs don't fit |

## States

Empty (shows an uploader), loading, filled, no preview and error. The error state is a critical Alert inside the viewer.

## Behavior

- Files open fitted to the viewer's width. Zoom goes from 50% to 300% in steps of 10%.
- Download and delete show a spinner and stay disabled while they run.
- For a single file, hide the footer.

## Use for

Reviewing a document while filling in or checking its data, side by side on desktop. On mobile the preview stacks above the form or opens on demand.
