import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import { cx } from "../../lib/cx";
import { IconButton } from "../atoms/IconButton";
import "./Dialog.css";

type DialogProps = {
  open: boolean;
  /** Names the dialog and heads it. */
  title: string;
  /** Escape, the close button and a click outside call it. The dialog stays open until `open` is false. */
  onClose: () => void;
  /** Name of the close button. */
  closeLabel?: string;
  /** Buttons in the header, before the close button, centered with it. The 40px size matches it. */
  actions?: ReactNode;
  /** md (default) reads as one column; lg makes room for two. On a phone both take the whole screen. */
  size?: "md" | "lg";
  children: ReactNode;
  className?: string;
};

/**
 * Molecule, new in Lux. A window over the page for something that is looked at and closed. It is a native modal
 * `dialog`: the page behind is inert, focus stays inside and returns to what opened it, and Escape closes it.
 */
export function Dialog({ open, title, onClose, closeLabel = "Cerrar", actions, size = "md", children, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
    // Focus starts on the close button, whatever else the header holds.
    dialog.querySelector<HTMLButtonElement>(".dialog__close")?.focus();
    return () => {
      if (dialog.close) dialog.close();
      opener?.focus();
    };
  }, [open]);

  if (!open) return null;

  // The dialog element has no padding, so a click that lands on it, not on its content, is a click outside.
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      className={cx("dialog", size === "lg" && "dialog--lg", className)}
      aria-labelledby={titleId}
      onClick={onClick}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="dialog__panel">
        <header className="dialog__header">
          <h2 id={titleId} className="dialog__title">
            {title}
          </h2>
          <div className="dialog__actions">
            {actions}
            <IconButton icon={X} label={closeLabel} size="md" className="dialog__close" onClick={onClose} />
          </div>
        </header>
        <div className="dialog__body">{children}</div>
      </div>
    </dialog>
  );
}
