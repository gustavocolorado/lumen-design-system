import { ChevronLeft, ChevronRight, CircleAlert, FileText, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { ConfidenceMarker, Icon, LumenMark, Tag, type TagStatus } from "../components/atoms";
import { Switch } from "../components/molecules";
import { StoryTimeline, type Beat } from "../components/molecules";
import { ThemeSwitch } from "../components/organisms";
import { sortBySeverity, summaryMeta, summaryTitle } from "../components/organisms/ValidationSummary";
import { fieldMessage, fieldSuggestion, summaryDetail } from "../flow/copy";
import { fieldLabels, fieldOrder, fieldStatus, initialState, issues, reducer, samples, type CaseId, type FieldKey, type FlowState } from "../flow/invoice";
import { cx } from "../lib/cx";
import { formatDate, formatMoney } from "../lib/format";
import "./IOSReview.css";

/*
 * Design deliverable, not product code: the review screen as it would look on iOS, annotated with
 * what comes from Lux, what stays native and what was adapted. Spec: native/ios/review-screen.md.
 * Nothing here is interactive; lucide icons stand in for SF Symbols.
 */

type Origin = "lux" | "native" | "adapted";

const origins: Record<Origin, { label: string; tone: TagStatus }> = {
  lux: { label: "From Lux", tone: "success" },
  native: { label: "Native iOS", tone: "neutral" },
  adapted: { label: "Adapted", tone: "info" },
};

const notes: { origin: Origin; title: string; text: string }[] = [
  { origin: "native", title: "Navigation bar", text: "NavigationStack with a system back button, inline title and swipe back. The tab bar hides during the flow." },
  { origin: "adapted", title: "Stepper → subtitle", text: "Lux's three-step Stepper doesn't fit. The step becomes a subtitle under the title." },
  { origin: "adapted", title: "File viewer → QuickLook", text: "The side-by-side viewer becomes a row that opens QLPreviewController in a sheet, with system zoom and share." },
  { origin: "lux", title: "Validation summary", text: "Same content, order and Lumen marker as web. Tapping a row scrolls to the field and moves VoiceOver focus there." },
  { origin: "native", title: "Grouped form", text: "Form with inset grouped sections: system insets, separators, keyboard avoidance and scrolling." },
  { origin: "adapted", title: "AI field", text: "Lux's anatomy (label, value, state, reason, one suggestion) inside a native row, with a TextField, DatePicker or decimal pad." },
  { origin: "lux", title: "State language", text: "Review and mismatch use Lux's status colors, always with an icon and text. Copy and MXN formats match web." },
  { origin: "adapted", title: "Primary action", text: "A system large button pinned with safeAreaInset, tinted with primary.base and fg.onPrimary. It replaces the web's inline action row." },
];

function Pin({ n }: { n: number }) {
  return (
    <span className="ios__pin">
      <span className="ios__sr" lang="en">Note </span>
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
  const list = sortBySeverity(issues(state));
  const fields = state.fields!;

  const display = (key: FieldKey) => {
    const v = fields[key].value;
    if (typeof v === "number") return formatMoney(v);
    return key.endsWith("date") ? formatDate(String(v)) : String(v);
  };

  const row = (key: FieldKey) => {
    const status = fieldStatus(state, key);
    const message = fieldMessage(state, key);
    const suggestion = fieldSuggestion(state, key);
    return (
      <div key={key} className={cx("ios__row", `ios__row--${status}`)}>
        <dt className="ios__label">{fieldLabels[key]}</dt>
        <dd className="ios__value">{display(key)}</dd>
        <dd className="ios__state">
          <ConfidenceMarker provenance={status} />
        </dd>
        {message && <dd className="ios__reason">{message}</dd>}
        {suggestion && (
          <dd className="ios__suggestion">
            <span>{suggestion.text}</span>
            <span className="ios__suggest">{suggestion.actionLabel}</span>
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
      <figcaption className="ios__caption" lang="en">{caption}</figcaption>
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
              <Icon icon={LumenMark} size="sm" />
              Lumen
              <Pin n={4} />
            </p>
            <p className="ios__summary-title">{summaryTitle(list.length)}</p>
            <p className="ios__summary-meta">{summaryMeta(fieldOrder.length - list.length, list.length)}</p>
            <ul className="ios__issues">
              {list.map((i) => (
                <li key={i.key} className={`ios__issue ios__issue--${i.severity}`}>
                  <span className={`ios__issue-icon ios__issue-icon--${i.severity}`}>
                    <Icon icon={i.severity === "mismatch" ? CircleAlert : TriangleAlert} size="sm" />
                  </span>
                  <span className="ios__file">
                    {fieldLabels[i.key]}
                    <span className="ios__detail">{summaryDetail(state, i.key)}</span>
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

/*
 * How the app tells each moment of the flow, with the app's own channels. Only the review screen is
 * designed in full; the other moments are a proposal for what the person reads and where.
 */
const beats: Beat[] = (
  [
    ["You upload the invoice", "user"],
    ["Lumen reads it", "aiLight"],
    ["Lumen notifies you", "aiLight"],
    ["You review the data", "user"],
    ["You confirm the payment", "user"],
  ] as const
).map(([title, actor]) => ({ title, actor, actorLabel: actor === "user" ? "You" : "Lumen", state: "done" }));

function Moments() {
  const fields = reviewState("b").fields!;
  const total = formatMoney(Number(fields.total.value));
  const moments = [
    { channel: "In app · Pagos", title: "Sube la factura", text: "Toma una foto o elige un PDF o XML.", action: "Subir factura" },
    { channel: "In app · Progress", title: "Lumen está leyendo tu factura", text: "Puedes salir. Te avisamos cuando esté lista." },
    { channel: "Push · also in Task tab", title: "Tu factura está lista", text: "2 datos necesitan tu revisión." },
    { channel: "Review screen", title: "2 datos necesitan tu revisión", text: "Toca un dato para ir a su campo.", action: "Continuar al pago" },
    { channel: "Confirm, then push", title: "Pago programado", text: `Enviamos ${total} a ${String(fields.supplier_name.value)}. Te avisamos cuando llegue.`, action: "Ver pago" },
  ];
  return (
    <section className="ios__flow" aria-labelledby="ios-flow">
      <h2 id="ios-flow" className="ios__notes-title" lang="en">
        How the app tells the story
      </h2>
      <p className="ios__flow-lead" lang="en">
        A native app has no chat thread, so each moment uses the app's own channels: the screen the person is on, a push notification and the Task tab. Only the review screen above is
        designed in full; the other moments are a proposal.
      </p>
      <div lang="en">
        <StoryTimeline label="Who does each step" beats={beats} />
      </div>
      <ol className="ios__moments">
        {moments.map((m, i) => (
          <li key={m.channel} className="ios__moment">
            <p className="ios__channel" lang="en">
              <span className="ios__sr">Moment {i + 1}: </span>
              {m.channel}
            </p>
            <p className="ios__moment-title">{m.title}</p>
            <p className="ios__moment-text">{m.text}</p>
            {m.action && <span className="ios__moment-action">{m.action}</span>}
          </li>
        ))}
      </ol>
      <p className="ios__flow-lead" lang="en">
        <strong>If Lumen can't read it:</strong> same channels, with what happened and what to do: <span lang="es-MX">"No pudimos leer la foto. Toma otra con buena luz o sube el PDF."</span>{" "}
        <strong>Without notification permission,</strong> the Task tab holds the same item. <strong>On the lock screen,</strong> no amount or supplier name.
      </p>
    </section>
  );
}

export function IOSReview() {
  // The numbered pins on the screens can be hidden to see the design clean. The notes list stays.
  const [pins, setPins] = useState(true);
  return (
    <div className={cx("ios", !pins && "ios--no-pins")}>
      <header className="ios__intro" lang="en">
        <h1 className="ios__heading" lang="en">Review screen, Mobile iOS</h1>
        <p className="ios__lead" lang="en">
          The same review as web, built on native components. Lux contributes meaning: color, state, copy, amounts and how Lumen shows doubt. iOS keeps behavior: navigation,
          forms, keyboards, document preview and text scaling.
        </p>
        <ThemeSwitch className="page-theme" locale="en" />
        <Switch className="page-theme ios__toggle" label="Annotations" checked={pins} onToggle={() => setPins((v) => !v)} stateText={pins ? "Visible" : "Hidden"} />
      </header>

      <div className="ios__layout">
        <div className="ios__phones">
          <Phone caseId="b" caption="Case B: two fields Lumen isn't sure about" />
          <Phone caseId="c" caption="Case C: a total read wrong with high confidence" />
        </div>

        <section className="ios__notes" aria-labelledby="ios-notes" lang="en">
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

      <Moments />
    </div>
  );
}
