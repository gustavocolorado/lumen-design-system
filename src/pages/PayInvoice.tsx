import { useEffect, useReducer, useRef } from "react";
import { CircleCheck, FileText, RotateCcw, Upload } from "lucide-react";
import { Button, Card, Icon, Skeleton, Tag } from "../components/atoms";
import { AIField, Alert, PageHeader, RadioCardGroup, SectionCard, SummaryList, useToast } from "../components/molecules";
import { FileUpload, FileViewer, ReadingProgress, Stepper, ValidationSummary, type ReadingStep, type Step } from "../components/organisms";
import {
  caseForFile,
  caseResponse,
  fieldLabels,
  fieldOrder,
  fieldStatus,
  fundingSources,
  initialState,
  issues,
  matchedSupplier,
  moneyKeys,
  paymentRules,
  readingSteps,
  reducer,
  samples,
  totalsCheck,
  type Action,
  type CaseId,
  type FieldKey,
  type FlowState,
} from "../flow/invoice";
import { formatDate, formatMoney } from "../lib/format";
import { AppShell } from "../templates/AppShell";
import "./PayInvoice.css";

const SUMMARY_ID = "pay-summary-title";
const fieldId = (key: FieldKey) => `pay-field-${key}`;

/** Hash params: #/pagar?case=b&autoplay=1 starts a sample on its own (used by the presentation stage). */
function readParams() {
  const q = new URLSearchParams(window.location.hash.split("?")[1] ?? "");
  return { caseId: q.get("case") as CaseId | null, autoplay: q.get("autoplay") === "1" };
}

/**
 * Page. Pay a supplier invoice: upload, Clara Intelligence reads it, the user reviews what it
 * found, confirms. Reading and review are the same screen, so fields stay put when Clara
 * finishes: nothing is swapped, the flags just settle.
 */
export function PayInvoice() {
  const [state, dispatch] = useReducer(reducer, initialState);
  useReading(state, dispatch);
  usePresentationBridge(state);

  const startSample = (id: CaseId) => {
    const s = samples.find((x) => x.id === id)!;
    dispatch({ type: "start", caseId: id, fileName: s.file, fileKind: s.kind, fileUrl: `/invoices/${s.file}` });
  };

  useEffect(() => {
    const { caseId, autoplay } = readParams();
    if (!autoplay || !caseId) return;
    const t = window.setTimeout(() => startSample(caseId), 900);
    return () => window.clearTimeout(t);
  }, []);

  const stepState = (i: number): Step["state"] => {
    const at = state.phase === "upload" ? 0 : state.phase === "confirm" ? 2 : state.phase === "paid" ? 3 : 1;
    if (state.phase === "failed" && i === 1) return "error";
    return i < at ? "completed" : i === at ? "current" : "upcoming";
  };
  const steps: Step[] = ["Subir factura", "Revisar datos", "Confirmar pago"].map((label, i) => ({ id: String(i), label, state: stepState(i) }));

  return (
    <AppShell active="pagos">
      <div className="pay">
        <PageHeader title="Pagar a proveedor" description="Sube la factura y Clara Intelligence llena los datos por ti." />
        <Stepper steps={steps} label="Pasos del pago" />
        {state.phase === "upload" && <UploadStep dispatch={dispatch} onSample={startSample} />}
        {(state.phase === "reading" || state.phase === "review" || state.phase === "failed") && (
          <ReviewStep state={state} dispatch={dispatch} onRetry={() => state.caseId && startSample(state.caseId)} />
        )}
        {state.phase === "confirm" && <ConfirmStep state={state} dispatch={dispatch} />}
        {state.phase === "paid" && <PaidStep state={state} dispatch={dispatch} />}
      </div>
    </AppShell>
  );
}

/* ---------------- Reading simulation ---------------- */

/**
 * Plays processing.json against the case's processing_ms (3-12 s): each step gets its share
 * of the time by its typical duration; fields arrive one by one during "Extrayendo datos".
 * Failed cases stop after "Leyendo documento", which is where a real reader would give up.
 */
function useReading(state: FlowState, dispatch: (a: Action) => void) {
  useEffect(() => {
    if (state.phase !== "reading" || !state.caseId) return;
    const res = caseResponse(state.caseId);
    const failed = res.status === "failed";
    const weights = readingSteps.map((s) => (s.typical_ms.min + s.typical_ms.max) / 2);
    const lastStep = failed ? 1 : readingSteps.length - 1;
    const used = weights.slice(0, lastStep + 1);
    const sum = used.reduce((x, y) => x + y, 0);
    const total = res.processing_ms;
    const started = performance.now();

    const id = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - started) / total);
      let acc = 0;
      let stepIndex = 0;
      let stepT = 0;
      for (let i = 0; i < used.length; i++) {
        const share = used[i] / sum;
        if (t <= acc + share || i === used.length - 1) {
          stepIndex = i;
          stepT = Math.min(1, (t - acc) / share);
          break;
        }
        acc += share;
      }
      const extracting = readingSteps.findIndex((s) => s.id === "extracting_fields");
      const foundCount = failed ? 0 : stepIndex > extracting ? fieldOrder.length : stepIndex === extracting ? Math.floor(stepT * fieldOrder.length) : 0;
      dispatch({ type: "progress", percent: Math.round(t * (failed ? 60 : 100)), stepIndex, found: fieldOrder.slice(0, foundCount) });
      if (t >= 1) {
        window.clearInterval(id);
        dispatch({ type: "finish" });
      }
    }, 120);
    return () => window.clearInterval(id);
  }, [state.phase, state.caseId, dispatch]);
}

/** Tells the presentation stage (#/flujo) which beat the flow is on. No-op outside an iframe. */
function usePresentationBridge(state: FlowState) {
  useEffect(() => {
    if (window.parent === window) return;
    window.parent.postMessage({ source: "prism-flow", phase: state.phase, stepIndex: state.stepIndex, issues: issues(state).length }, window.location.origin);
  }, [state]);
}

/* ---------------- 1. Upload ---------------- */

function UploadStep({ dispatch, onSample }: { dispatch: (a: Action) => void; onSample: (id: CaseId) => void }) {
  const toast = useToast();
  return (
    <div className="pay__upload">
      <SectionCard title="Sube la factura">
        <FileUpload
          accept={["pdf", "xml", "jpg", "png"]}
          maxBytes={10 * 1024 * 1024}
          hint="PDF, XML, JPG o PNG. Máximo 10 MB."
          onSelect={(file) =>
            dispatch({
              type: "start",
              caseId: caseForFile(file.name),
              fileName: file.name,
              fileKind: file.type.startsWith("image/") ? "image" : "pdf",
              fileUrl: URL.createObjectURL(file),
            })
          }
          onReject={(file, reason) =>
            toast({
              status: "critical",
              message: reason === "size" ? `${file.name} pesa más de 10 MB. Comprímelo o sube el XML.` : `${file.name} no es PDF, XML, JPG ni PNG. Sube la factura en uno de esos formatos.`,
            })
          }
        />
      </SectionCard>
      <SectionCard title="O usa una factura de ejemplo">
        <ul className="pay__samples">
          {samples.map((s) => (
            <li key={s.id}>
              <Button variant="ghost" iconStart={s.kind === "image" ? Upload : FileText} onClick={() => onSample(s.id)}>
                {s.title} · {s.detail}
              </Button>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}

/* ---------------- 2. Reading + review (one screen) ---------------- */

function ReviewStep({ state, dispatch, onRetry }: { state: FlowState; dispatch: (a: Action) => void; onRetry: () => void }) {
  const reading = state.phase === "reading";
  const failed = state.phase === "failed";
  const list = issues(state);
  const supplier = matchedSupplier(state);
  const totals = totalsCheck(state);
  const headingRef = useRef(false);

  const formRef = useRef<HTMLDivElement>(null);
  // Focus follows the work: the reading heading when Clara starts (the sample button that had focus
  // is gone), the summary when she finishes, the first action when she can't read the file.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    if (state.phase === "reading") {
      headingRef.current = false;
      const h = form.querySelector<HTMLElement>("h2");
      h?.setAttribute("tabindex", "-1");
      h?.focus();
    } else if (state.phase === "review" && !headingRef.current) {
      headingRef.current = true;
      document.getElementById(SUMMARY_ID)?.focus();
    } else if (state.phase === "failed") {
      form.querySelector<HTMLElement>("button")?.focus();
    }
  }, [state.phase, state.caseId]);

  const progressSteps: ReadingStep[] = readingSteps.map((s, i) => ({
    id: s.id,
    label: s.label,
    state: failed && i === state.stepIndex ? "error" : i < state.stepIndex ? "done" : i === state.stepIndex && !failed ? "active" : "pending",
  }));

  const focusField = (key: string) => document.getElementById(fieldId(key as FieldKey))?.focus();

  const detail = (key: FieldKey): string => {
    const s = fieldStatus(state, key);
    if (key === "total" && s === "mismatch") return `Subtotal más IVA da ${formatMoney(totals.expected ?? 0)}.`;
    if (key === "supplier_rfc") return s === "mismatch" ? "Debe tener 12 caracteres." : "Está incompleto.";
    if (key === "due_date") return "Clara no está segura de la fecha.";
    return "Compáralo con la factura.";
  };

  return (
    <div className="pay__review">
      <div className="pay__viewer">
        <FileViewer
          src={state.fileUrl}
          kind={state.fileKind}
          fileName={state.fileName}
          reading={reading}
          header={
            <>
              <span>{state.fileName}</span>
              {reading && <Tag status="intelligence" variant="glass-light">Leyendo</Tag>}
              {state.phase === "review" && <Tag status={list.length ? "warning" : "success"} variant="glass-light">{list.length ? "Por revisar" : "Lista"}</Tag>}
              {failed && <Tag status="critical" variant="glass-light">No se pudo leer</Tag>}
            </>
          }
        />
      </div>

      <div className="pay__form" ref={formRef}>
        {reading && (
          <ReadingProgress
            title="Clara Intelligence está leyendo tu factura"
            hint={state.caseId === "b" ? "Es un escaneo, puede tardar hasta 12 segundos." : "Suele tardar menos de 10 segundos."}
            steps={progressSteps}
            percent={state.percent}
            found={`${state.found.length} de ${fieldOrder.length} datos encontrados`}
          />
        )}

        {failed && state.error && (
          <Alert
            status="critical"
            live
            title={state.error.code === "NOT_AN_INVOICE" ? "Este archivo no es una factura" : "No pudimos leer la foto"}
            action={
              <div className="pay__row">
                {state.error.retryable && (
                  <Button variant="secondary" iconStart={RotateCcw} onClick={onRetry}>
                    Intentar de nuevo
                  </Button>
                )}
                <Button onClick={() => dispatch({ type: "reset" })}>Subir otro archivo</Button>
              </div>
            }
          >
            {state.error.code === "NOT_AN_INVOICE"
              ? "Parece una cotización. Pídele al proveedor la factura (CFDI) en PDF o XML y súbela aquí."
              : "Está demasiado borrosa. Toma otra con buena luz y la hoja derecha, o sube el PDF de la factura."}
          </Alert>
        )}

        {state.phase === "review" && (
          <ValidationSummary
            headingId={SUMMARY_ID}
            items={list.map((i) => ({ key: i.key, label: fieldLabels[i.key], detail: detail(i.key), severity: i.severity }))}
            confidentCount={fieldOrder.length - list.length}
            onSelect={focusField}
          />
        )}

        {state.phase === "review" && state.attempted && list.length > 0 && (
          <Alert status="warning" live title={`Revisa ${list.length === 1 ? "1 dato" : `${list.length} datos`} antes de continuar`}>
            Selecciónalos en la lista de arriba para ir directo a cada uno.
          </Alert>
        )}

        {!failed && (
          <>
            <FieldGroup title="Proveedor" keys={["supplier_name", "supplier_rfc"]} state={state} dispatch={dispatch} supplierRfc={supplier?.rfc} />
            <FieldGroup title="Factura" keys={["invoice_uuid", "issue_date", "due_date"]} state={state} dispatch={dispatch} />
            <FieldGroup title="Montos" keys={moneyKeys} state={state} dispatch={dispatch} expectedTotal={totals.expected} />
          </>
        )}

        {state.phase === "review" && (
          <div className="pay__actions">
            <Button variant="ghost" onClick={() => dispatch({ type: "reset" })}>
              Cancelar
            </Button>
            <Button
              size="lg"
              onClick={() => {
                dispatch({ type: "continue" });
                if (list.length) requestAnimationFrame(() => document.getElementById(SUMMARY_ID)?.focus());
              }}
            >
              Continuar al pago
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function FieldGroup({
  title,
  keys,
  state,
  dispatch,
  supplierRfc,
  expectedTotal,
}: {
  title: string;
  keys: FieldKey[];
  state: FlowState;
  dispatch: (a: Action) => void;
  supplierRfc?: string;
  expectedTotal?: number | null;
}) {
  return (
    <SectionCard title={title}>
      <div className="pay__fields" aria-busy={state.phase === "reading" || undefined}>
        {keys.map((key) => {
          const index = fieldOrder.indexOf(key);
          if (!state.found.includes(key) || !state.fields) {
            return (
              <div key={key} className="pay__pending" aria-hidden="true">
                <Skeleton width="32%" />
                <Skeleton shape="control" />
              </div>
            );
          }
          const f = state.fields[key];
          const status = fieldStatus(state, key);
          const common = { id: fieldId(key), label: fieldLabels[key], provenance: status, revealIndex: index % 3, required: true };

          if (key === "supplier_rfc") {
            return (
              <AIField
                key={key}
                {...common}
                value={String(f.value ?? "")}
                onChange={(v) => dispatch({ type: "edit", key, value: v.toUpperCase() })}
                message={status === "review" ? "Leímos solo 8 de 12 caracteres. Complétalo con el RFC de la factura." : status === "mismatch" ? "El RFC de una empresa tiene 12 caracteres. Revisa que no falte ninguno." : undefined}
                suggestion={
                  status !== "suggested" && status !== "read" && supplierRfc
                    ? {
                        text: (
                          <>
                            Este proveedor ya está en tus proveedores con el RFC <strong>{supplierRfc}</strong>.
                          </>
                        ),
                        actionLabel: "Usar este RFC",
                        onAccept: () => dispatch({ type: "accept", key, value: supplierRfc }),
                      }
                    : undefined
                }
              />
            );
          }

          if (key === "due_date" || key === "issue_date") {
            return (
              <AIField
                key={key}
                {...common}
                kind="date"
                value={String(f.value ?? "")}
                onChange={(v) => dispatch({ type: "edit", key, value: v })}
                message={status === "review" ? "La fecha se ve borrosa en el escaneo. Compárala con la factura." : undefined}
                suggestion={
                  status === "review"
                    ? { text: <>Clara leyó {formatDate(String(f.value))}. Si coincide con la factura, confírmala.</>, actionLabel: "Es correcta", onAccept: () => dispatch({ type: "confirmField", key }) }
                    : undefined
                }
              />
            );
          }

          if (moneyKeys.includes(key)) {
            const mismatch = key === "total" && status === "mismatch" && expectedTotal != null;
            return (
              <AIField
                key={key}
                {...common}
                kind="money"
                value={typeof f.value === "number" ? f.value : null}
                onChange={(v) => dispatch({ type: "edit", key, value: v })}
                message={mismatch ? `Subtotal más IVA da ${formatMoney(expectedTotal!)}, no ${formatMoney(Number(f.value ?? 0))}. Corrige el total.` : undefined}
                suggestion={
                  mismatch
                    ? {
                        text: <>Parece que falta un cero. El total que cuadra con el subtotal y el IVA es {formatMoney(expectedTotal!)}.</>,
                        actionLabel: `Usar ${formatMoney(expectedTotal!)}`,
                        onAccept: () => dispatch({ type: "accept", key, value: expectedTotal! }),
                      }
                    : undefined
                }
              />
            );
          }

          return <AIField key={key} {...common} value={String(f.value ?? "")} onChange={(v) => dispatch({ type: "edit", key, value: v })} />;
        })}
      </div>
    </SectionCard>
  );
}

/* ---------------- 3. Confirm ---------------- */

function ConfirmStep({ state, dispatch }: { state: FlowState; dispatch: (a: Action) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Land keyboard and screen reader users on the step's heading.
  useEffect(() => {
    const h = ref.current?.querySelector<HTMLElement>("h2");
    h?.setAttribute("tabindex", "-1");
    h?.focus();
  }, []);
  const f = state.fields!;
  const total = Number(f.total.value);
  const supplier = matchedSupplier(state);

  return (
    <div className="pay__confirm" ref={ref}>
      <SectionCard title="Confirma el pago">
        <SummaryList
          items={[
            { label: "Proveedor", value: String(f.supplier_name.value) },
            { label: "Cuenta destino", value: supplier ? `${supplier.bank} · CLABE •• ${supplier.clabe.slice(-4)}` : "Se pedirá al proveedor" },
            { label: "Folio fiscal", value: String(f.invoice_uuid.value).slice(0, 8) + "…" },
            { label: "Vence", value: formatDate(String(f.due_date.value)) },
            { label: "Método", value: `${paymentRules.payment_rail}, hoy si confirmas antes de las ${paymentRules.same_day_cutoff_local}` },
            { label: "Total a pagar", value: formatMoney(total), emphasis: true },
          ]}
        />
      </SectionCard>
      <SectionCard title="Paga desde">
        <RadioCardGroup
          legend="Origen de los fondos"
          value={state.sourceId}
          onChange={(id) => dispatch({ type: "setSource", id })}
          options={fundingSources.map((s) => ({
            value: s.id,
            title: s.label + (s.last4 ? ` •• ${s.last4}` : ""),
            description: s.available_balance < total ? "Saldo insuficiente para esta factura" : `Disponible ${formatMoney(s.available_balance)}`,
            disabled: s.available_balance < total,
          }))}
        />
      </SectionCard>
      <div className="pay__actions">
        <Button variant="ghost" onClick={() => dispatch({ type: "back" })}>
          Regresar
        </Button>
        <Button size="lg" onClick={() => dispatch({ type: "pay" })}>
          Pagar {formatMoney(total)}
        </Button>
      </div>
    </div>
  );
}

/* ---------------- 4. Paid ---------------- */

function PaidStep({ state, dispatch }: { state: FlowState; dispatch: (a: Action) => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const f = state.fields!;
  return (
    <Card padding="lg" className="pay__paid">
      <span className="pay__paid-icon">
        <Icon icon={CircleCheck} size="lg" />
      </span>
      <h2 ref={ref} tabIndex={-1} className="pay__paid-title">
        Pago programado
      </h2>
      <p className="pay__paid-text" role="status">
        Enviamos {formatMoney(Number(f.total.value))} a {String(f.supplier_name.value)} por {paymentRules.payment_rail}. Te avisamos cuando llegue.
      </p>
      <div className="pay__row">
        {/* The task is done: no high-emphasis action. The likely next step is medium, leaving is low. */}
        <Button variant="tonal" onClick={() => dispatch({ type: "reset" })}>
          Pagar otra factura
        </Button>
        <Button variant="ghost" onClick={() => (window.location.hash = "#/home")}>
          Ir a inicio
        </Button>
      </div>
    </Card>
  );
}
