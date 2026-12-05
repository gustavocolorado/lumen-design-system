import { useId, useState, type DragEvent, type ReactNode } from "react";
import { Upload } from "lucide-react";
import { cx } from "../../lib/cx";
import { IconBadge } from "../molecules/IconBadge";
import "./FileUpload.css";

export type RejectReason = "type" | "size";

type FileUploadProps = {
  /** Extensions without the dot: ["pdf", "xml", "jpg", "png"]. */
  accept: string[];
  maxBytes: number;
  /** Shown under the prompt: "PDF, XML, JPG o PNG. Máximo 10 MB." */
  hint: string;
  onSelect: (file: File) => void;
  onReject: (file: File, reason: RejectReason) => void;
  disabled?: boolean;
  /** The file list (FileItem elements) goes here. */
  children?: ReactNode;
  className?: string;
};

/**
 * Organism. Dropzone + file list. The dropzone is a real file input with a visible label,
 * so it works with Tab, Enter/Space and screen readers; drag and drop is an extra, not the only way.
 * Files are checked for type and size before anything is read.
 */
export function FileUpload({ accept, maxBytes, hint, onSelect, onReject, disabled, children, className }: FileUploadProps) {
  const id = useId();
  const [dragOver, setDragOver] = useState(false);

  function handle(files: FileList | null) {
    if (!files) return;
    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!accept.includes(ext)) onReject(file, "type");
      else if (file.size > maxBytes) onReject(file, "size");
      else onSelect(file);
    }
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (!disabled) handle(e.dataTransfer.files);
  };

  return (
    <div className={cx("file-upload", className)}>
      <input
        id={id}
        type="file"
        className="file-upload__input visually-hidden"
        accept={accept.map((a) => `.${a}`).join(",")}
        disabled={disabled}
        aria-describedby={`${id}-hint`}
        onChange={(e) => {
          handle(e.target.files);
          e.target.value = "";
        }}
      />
      <label
        htmlFor={id}
        className={cx("file-upload__dropzone", dragOver && "file-upload__dropzone--over", disabled && "file-upload__dropzone--disabled")}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
      >
        <IconBadge icon={Upload} surface={dragOver ? "selected" : "surface"} className="file-upload__icon" />
        <span className="file-upload__prompt">
          Arrastra tu archivo o <span className="file-upload__browse">explora</span>
        </span>
        <span id={`${id}-hint`} className="file-upload__hint">
          {hint}
        </span>
      </label>
      {children && <ul className="file-upload__list">{children}</ul>}
    </div>
  );
}
