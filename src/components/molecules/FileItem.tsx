import { AlertTriangle, CheckCircle2, CircleAlert, FileText, X } from "lucide-react";
import { cx } from "../../lib/cx";
import { formatBytes } from "../../lib/format";
import { Icon } from "../atoms/Icon";
import { Spinner } from "../atoms/Spinner";
import "./FileItem.css";

export type FileStatus = "uploading" | "success" | "warning" | "invalid";

type FileItemProps = {
  name: string;
  size?: number;
  status: FileStatus;
  /** What's wrong, for warning and invalid: "Este archivo pesa más de 10 MB". */
  message?: string;
  onRemove?: () => void;
};

/** Molecule. One file in a File Upload list. Status drives the styling; the screen decides the words. */
export function FileItem({ name, size, status, message, onRemove }: FileItemProps) {
  const detail = message ?? (status === "uploading" ? "Subiendo…" : size !== undefined ? formatBytes(size) : undefined);
  return (
    <li className={cx("file-item", `file-item--${status}`)}>
      <Icon icon={FileText} size="md" className="file-item__type" />
      <span className="file-item__text">
        <span className="file-item__name">{name}</span>
        {detail && <span className="file-item__detail">{detail}</span>}
      </span>
      <span className="file-item__status">
        {status === "uploading" && <Spinner size="sm" label="Subiendo archivo" />}
        {status === "success" && <Icon icon={CheckCircle2} size="sm" label="Listo" />}
        {status === "warning" && <Icon icon={AlertTriangle} size="sm" label="Aceptado con un aviso" />}
        {status === "invalid" && <Icon icon={CircleAlert} size="sm" label="No se puede usar" />}
      </span>
      {onRemove && status !== "uploading" && (
        <button type="button" className="file-item__remove" onClick={onRemove} aria-label={`Quitar ${name}`}>
          <Icon icon={X} size="sm" />
        </button>
      )}
    </li>
  );
}
