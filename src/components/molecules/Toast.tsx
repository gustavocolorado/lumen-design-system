import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, CircleAlert, Info, X } from "lucide-react";
import { Icon } from "../atoms/Icon";
import "./Toast.css";

type ToastStatus = "neutral" | "success" | "warning" | "critical";
type ToastInput = { message: string; status?: ToastStatus; action?: { label: string; onClick: () => void } };
type ToastItem = ToastInput & { id: number };

const icons = { neutral: Info, success: CheckCircle2, warning: AlertTriangle, critical: CircleAlert };
const ToastContext = createContext<(toast: ToastInput) => void>(() => {});

/** Shows a toast: short, past tense ("Pago programado."). Never the only path to something important. */
export const useToast = () => useContext(ToastContext);

/**
 * Molecule + its region. The live region is always mounted, so screen readers hear new toasts.
 * 5 s on screen, 8 s with an action; hovering or focusing pauses the timer.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);

  const show = useCallback((toast: ToastInput) => {
    nextId.current += 1;
    setToasts((list) => [...list, { ...toast, id: nextId.current }]);
  }, []);
  const dismiss = useCallback((id: number) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const [paused, setPaused] = useState(false);
  const duration = toast.action ? 8000 : 5000;

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [paused, duration, onDismiss]);

  return (
    <ToastMessage
      message={toast.message}
      status={toast.status}
      actionLabel={toast.action?.label}
      onAction={() => {
        toast.action?.onClick();
        onDismiss();
      }}
      onDismiss={onDismiss}
      onPause={setPaused}
    />
  );
}

type ToastMessageProps = {
  message: string;
  status?: ToastStatus;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  /** Called with true while it is hovered or focused, so the timer can wait. */
  onPause?: (paused: boolean) => void;
};

/** What a toast looks like, with no timer and no region. Screens use `useToast`; this is for showing it at rest. */
export function ToastMessage({ message, status = "neutral", actionLabel, onAction, onDismiss, onPause }: ToastMessageProps) {
  return (
    <div className="toast" onMouseEnter={() => onPause?.(true)} onMouseLeave={() => onPause?.(false)} onFocus={() => onPause?.(true)} onBlur={() => onPause?.(false)}>
      <Icon icon={icons[status]} size="sm" />
      <span className="toast__message">{message}</span>
      {actionLabel && (
        <button type="button" className="toast__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      <button type="button" className="toast__dismiss" onClick={onDismiss} aria-label="Cerrar notificación">
        <Icon icon={X} size="sm" />
      </button>
    </div>
  );
}
