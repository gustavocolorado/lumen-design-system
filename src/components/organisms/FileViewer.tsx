import { useState, type ReactNode } from "react";
import { Download, Minus, Plus } from "lucide-react";
import { cx } from "../../lib/cx";
import { Icon } from "../atoms/Icon";
import { Skeleton } from "../atoms/Skeleton";
import { Alert } from "../molecules/Alert";
import "./FileViewer.css";
import { prefersReducedMotion } from "../../lib/motion";

type FileViewerProps = {
  src: string;
  kind: "pdf" | "image" | "xml";
  fileName: string;
  /** Optional metadata header: supplier, type, amount, a Tag. */
  header?: ReactNode;
  state?: "loading" | "ready" | "error";
  errorTitle?: string;
  errorMessage?: ReactNode;
  /** XML has no visual preview; pass its text to show it formatted. */
  text?: string;
  /** Clara Intelligence is reading this document: shows the scan. */
  reading?: boolean;
  /** With reduced motion there is no scan line: this text shows the reading instead, e.g. "Leyendo: 56%". */
  readingLabel?: string;
  className?: string;
};

const ZOOM_MIN = 50;
const ZOOM_MAX = 300;

/**
 * Organism. Previews the document next to the form that describes it.
 * New: `reading` draws the Intelligence scan over the page, so the user sees where the AI is looking.
 * Zoom applies to images (PDFs use the browser's own viewer, which has zoom built in).
 */
export function FileViewer({ src, kind, fileName, header, state = "ready", errorTitle, errorMessage, text, reading, readingLabel, className }: FileViewerProps) {
  const [zoom, setZoom] = useState(100);
  const canZoom = kind === "image" && state === "ready";

  return (
    <section className={cx("file-viewer", reading && "file-viewer--reading", className)} aria-label={`Vista previa de ${fileName}`}>
      {header && <header className="file-viewer__header">{header}</header>}
      <div className="file-viewer__stage" aria-busy={state === "loading" || undefined}>
        {state === "loading" && (
          <div className="file-viewer__page file-viewer__page--placeholder">
            <Skeleton width="40%" />
            <Skeleton width="70%" />
            <Skeleton width="55%" />
            <Skeleton width="80%" />
          </div>
        )}
        {state === "error" && (
          <div className="file-viewer__error">
            <Alert status="critical" title={errorTitle ?? "No pudimos mostrar el archivo"}>
              {errorMessage}
            </Alert>
          </div>
        )}
        {state === "ready" && kind === "pdf" && <iframe className="file-viewer__pdf" src={`${src}#view=FitH&navpanes=0&pagemode=none`} title={fileName} />}
        {state === "ready" && kind === "image" && (
          <div className="file-viewer__scroll">
            <img className="file-viewer__image" src={src} alt={`Documento ${fileName}`} style={{ width: `${zoom}%` }} />
          </div>
        )}
        {state === "ready" && kind === "xml" && <pre className="file-viewer__xml">{text}</pre>}
        {reading && !prefersReducedMotion() && <span className="file-viewer__scan" aria-hidden="true" />}
        {reading && prefersReducedMotion() && readingLabel && (
          <p className="file-viewer__reading" role="status">
            {readingLabel}
          </p>
        )}

        <div className="file-viewer__toolbar" role="toolbar" aria-label="Herramientas del documento">
          {canZoom && (
            <>
              <button type="button" onClick={() => setZoom((z) => Math.min(ZOOM_MAX, z + 10))} aria-label="Acercar" disabled={zoom >= ZOOM_MAX}>
                <Icon icon={Plus} size="sm" />
              </button>
              <span className="file-viewer__zoom" aria-live="polite">
                {zoom}%
              </span>
              <button type="button" onClick={() => setZoom((z) => Math.max(ZOOM_MIN, z - 10))} aria-label="Alejar" disabled={zoom <= ZOOM_MIN}>
                <Icon icon={Minus} size="sm" />
              </button>
            </>
          )}
          <a href={src} download={fileName} aria-label={`Descargar ${fileName}`}>
            <Icon icon={Download} size="sm" />
          </a>
        </div>
      </div>
    </section>
  );
}
