import { ChevronLeft, ChevronRight, CircleAlert, FileText, Sparkles, TriangleAlert } from "lucide-react";
import { Icon, Tag, type TagStatus } from "../components/atoms";
import { caseResponse, fieldLabels, fieldStatus, initialState, issues, matchedSupplier, reducer, samples, totalsCheck, type CaseId, type FieldKey, type FlowState } from "../flow/invoice";
import { cx } from "../lib/cx";
import { formatDate, formatMoney } from "../lib/format";
import "./IOSReview.css";

/*
 * Design deliverable, not product code: the review screen as it would look on iOS, annotated with
 * what comes from Prism, what stays native and what was adapted. Spec: native/ios/review-screen.md.
 * Nothing here is interactive; lucide icons stand in for SF Symbols.
 */

type Origin = "prism" | "native" | "adapted";

const origins: Record<Origin, { label: string; tone: TagStatus }> = {
  prism: { label: "From Prism", tone: "success" },
  native: { label: "Native iOS", tone: "neutral" },
  adapted: { label: "Adapted", tone: "info" },
};

const notes: { origin: Origin; title: string; text: string }[] = [
  { origin: "native", title: "Navigation bar", text: "NavigationStack with a system back button, inline title and swipe back. The tab bar hides during the flow." },
  { origin: "adapted", title: "Stepper → subtitle", text: "Prism's three-step Stepper doesn't fit. The step becomes a subtitle under the title." },
  { origin: "adapted", title: "File viewer → QuickLook", text: "The side-by-side viewer becomes a row that opens QLPreviewController in a sheet, with system zoom and share." },
  { origin: "prism", title: "Validation summary", text: "Same content, order and Clara Intelligence marker as web. Tapping a row scrolls to the field and moves VoiceOver focus there." },
  { origin: "native", title: "Grouped form", text: "Form with inset grouped sections: system insets, separators, keyboard avoidance and scrolling." },
  { origin: "adapted", title: "AI field", text: "Prism's anatomy (label, value, state, reason, one suggestion) inside a native row, with a TextField, DatePicker or decimal pad." },
  { origin: "prism", title: "State language", text: "Review and mismatch use Prism's status colors, always with an icon and text. Copy and MXN formats match web." },
  { origin: "adapted", title: "Primary action", text: "A system large button pinned with safeAreaInset, tinted with primary.base and fg.onPrimary. It replaces the web's inline action row." },
];

function Pin({ n }: { n: number }) {
  return (
    <span className="ios__pin">
      <span className="ios__sr">Nota </span>
      {n}
    </span>
  );
}

function reviewState(caseId: CaseId): FlowState {
  const sample = samples.find((s) => s.id === caseId)!;
  const started = reducer(initialState, { type: "start", caseId, fileName: sample.file, fileKind: sample.kind, fileUrl: "" });
  return reducer(started, { type: "finish" });
}

function Phone({ caseId, caption }: { caseId: "b" | "c"; caption: string }) {
  const state = reviewState(caseId);
  const list = issues(state);
  const fields = state.fields!;
  const expected = totalsCheck(state).expected ?? 0;
  const supplier = matchedSupplier(state);
  const warnings = caseResponse(caseId).warnings ?? [];

  const display = (key: FieldKey) => {
    const v = fields[key].value;
    if (typeof v === "number") return formatMoney(v);
    return key.endsWith("date") ? formatDate(String(v)) : String(v);
  };

  const help = (key: FieldKey): { reason: string; action?: string } => {
    if (key === "total") return { reason: `Subtotal más IVA da ${formatMoney(expected)}.`, action: `Usar ${formatMoney(expected)}` };
    if (key === "supplier_rfc") return { reason: "Leímos solo 8 de 12 caracteres.", action: supplier ? `Usar ${supplier.rfc}` : undefined };
    return { reason: "La fecha se ve borrosa. Compárala con la factura.", action: "Es correcta" };
  };

  const summaryDetail = (key: FieldKey) =>
    key === "total" ? (warnings.length ? "No cuadra con subtotal e IVA" : "Compáralo con la factura") : key === "supplier_rfc" ? "Está incompleto" : "Clara no está segura";

  const row = (key: FieldKey) => {
    const status = fieldStatus(state, key);
    const flagged = status === "review" || status === "mismatch";
    const h = flagged ? help(key) : null;
    return (
      <div key={key} className={cx("ios__row", flagged && `ios__row--${status}`)}>
        <dt className="ios__label">{fieldLabels[key]}</dt>
        <dd className="ios__value">{display(key)}</dd>
        {h && (
          <dd className="ios__help">
            <span className="ios__reason">
              <Icon icon={status === "mismatch" ? CircleAlert : TriangleAlert} size="sm" />
              <span>
                <strong>{status === "mismatch" ? "No cuadra. " : "Revisar. "}</strong>
                {h.reason}
              </span>
            </span>
            {h.action && <span className="ios__suggest">{h.action}</span>}
          </dd>
        )}
      </div>
    );
  };

  const group = (title: string, keys: FieldKey[]) => (
    <>
      <p className="ios__section">{title}</p>
      <dl className="ios__group">{keys.map(row)}</dl>
    </>
  );

  return (
    <figure className="ios__figure">
      <figcaption className="ios__caption">{caption}</figcaption>
      <div className="ios__phone" lang="es-MX">
        <div className="ios__status" aria-hidden="true">
          <span>9:41</span>
          <span className="ios__island" />
          <span>100%</span>
        </div>
        <div className="ios__nav">
          <Pin n={1} />
          <span className="ios__back">
            <Icon icon={ChevronLeft} size="md" />
            Cancelar
          </span>
          <span className="ios__title">
            Revisar datos
            <span className="ios__subtitle">
              Paso 2 de 3 <Pin n={2} />
            </span>
          </span>
        </div>

        <div className="ios__content">
          <div className="ios__group">
            <div className="ios__link">
              <Icon icon={FileText} size="md" />
              <span className="ios__file">
                Ver factura
                <span className="ios__subtitle">{state.fileName}</span>
              </span>
              <Pin n={3} />
              <Icon icon={ChevronRight} size="sm" />
            </div>
          </div>

          <div className="ios__summary">
            <p className="ios__chip">
              <Icon icon={Sparkles} size="sm" />
              Clara Intelligence
              <Pin n={4} />
            </p>
            <p className="ios__summary-title">{list.length === 1 ? "Revisa 1 dato" : `Revisa ${list.length} datos`}</p>
            <ul className="ios__issues">
              {list.map((i) => (
                <li key={i.key} className="ios__issue">
                  <span className={`ios__issue-icon ios__issue-icon--${i.severity}`}>
                    <Icon icon={i.severity === "mismatch" ? CircleAlert : TriangleAlert} size="sm" />
                  </span>
                  <span className="ios__file">
                    {fieldLabels[i.key]}
                    <span className="ios__subtitle">{summaryDetail(i.key)}</span>
                  </span>
                  <Icon icon={ChevronRight} size="sm" />
                </li>
              ))}
            </ul>
          </div>

          <div className="ios__marker">
            <Pin n={5} />
          </div>
          {group("Proveedor", ["supplier_name", "supplier_rfc"])}
          <div className="ios__marker">
            <Pin n={6} />
            <Pin n={7} />
          </div>
          {group("Factura", ["invoice_uuid", "issue_date", "due_date"])}
          {group("Montos", ["subtotal", "tax_iva", "total"])}
        </div>

        <div className="ios__bar">
          <Pin n={8} />
          <span className="ios__cta">Continuar al pago</span>
          <span className="ios__home" aria-hidden="true" />
        </div>
      </div>
    </figure>
  );
}

export function IOSReview() {
  return (
    <div className="ios">
      <header className="ios__intro">
        <h1 className="ios__heading">Review screen, iOS</h1>
        <p className="ios__lead">
          The same review as web, built on native components. Prism contributes meaning: color, state, copy, amounts and how Clara Intelligence shows doubt. iOS keeps behavior: navigation,
          forms, keyboards, document preview and text scaling.
        </p>
      </header>

      <div className="ios__layout">
        <div className="ios__phones">
          <Phone caseId="b" caption="Case B: two fields Clara isn't sure about" />
          <Phone caseId="c" caption="Case C: a total read wrong with high confidence" />
        </div>

        <section className="ios__notes" aria-labelledby="ios-notes">
          <h2 id="ios-notes" className="ios__notes-title">
            Annotations
          </h2>
          <ol className="ios__list">
            {notes.map((n, i) => (
              <li key={n.title} className="ios__note">
                <span className="ios__pin" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="ios__note-body">
                  <h3 className="ios__note-title">{n.title}</h3>
                  <Tag status={origins[n.origin].tone}>{origins[n.origin].label}</Tag>
                  <p className="ios__note-text">{n.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
