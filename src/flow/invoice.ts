import a from "../../data/ocr/a-success.json";
import b from "../../data/ocr/b-low-confidence.json";
import c from "../../data/ocr/c-misread.json";
import unreadable from "../../data/ocr/unreadable.json";
import invalid from "../../data/ocr/invalid.json";
import processing from "../../data/ocr/processing.json";
import suppliers from "../../data/suppliers.json";
import account from "../../data/account.json";
import type { Provenance } from "../components/atoms";

/*
 * The invoice payment flow as data. Every screen reads from this state; the OCR responses in
 * data/ocr are the single source for what Clara found. No screen keeps its own copy of a value.
 */

export type CaseId = "a" | "b" | "c" | "unreadable" | "invalid";

export type Sample = { id: CaseId; file: string; kind: "pdf" | "image"; title: string; detail: string };

export const samples: Sample[] = [
  { id: "a", file: "invoice-a-papeleria-lumbre.pdf", kind: "pdf", title: "Papelería Lumbre", detail: "todo se lee bien" },
  { id: "b", file: "invoice-b-transportes-cerro-alto.pdf", kind: "pdf", title: "Transportes Cerro Alto", detail: "escaneo con datos dudosos" },
  { id: "c", file: "invoice-c-agencia-brujula.pdf", kind: "pdf", title: "Agencia Brújula", detail: "un dato mal leído" },
  { id: "unreadable", file: "blurry-photo.jpg", kind: "image", title: "Foto borrosa", detail: "no se puede leer" },
  { id: "invalid", file: "not-an-invoice-quote.pdf", kind: "pdf", title: "Cotización", detail: "no es una factura" },
];

type OcrField = { value: string | number; confidence: number; issue?: string; note?: string };
type OcrWarning = { code: string; message: string; fields: string[]; expected_total?: number; found_total?: number };
type OcrResponse = {
  status: string;
  processing_ms: number;
  fields?: Record<string, OcrField>;
  warnings?: OcrWarning[];
  error?: { code: string; message: string; retryable: boolean };
};

const responses: Record<CaseId, OcrResponse> = { a, b, c, unreadable, invalid } as Record<CaseId, OcrResponse>;

export type FieldKey = "supplier_name" | "supplier_rfc" | "invoice_uuid" | "issue_date" | "due_date" | "subtotal" | "tax_iva" | "total";

export const fieldOrder: FieldKey[] = ["supplier_name", "supplier_rfc", "invoice_uuid", "issue_date", "due_date", "subtotal", "tax_iva", "total"];

export const fieldLabels: Record<FieldKey, string> = {
  supplier_name: "Proveedor",
  supplier_rfc: "RFC del proveedor",
  invoice_uuid: "Folio fiscal",
  issue_date: "Fecha de emisión",
  due_date: "Fecha de vencimiento",
  subtotal: "Subtotal",
  tax_iva: "IVA",
  total: "Total",
};

export const moneyKeys: FieldKey[] = ["subtotal", "tax_iva", "total"];

export type FieldState = {
  value: string | number | null;
  /** Where the value came from now. Changes as the user acts. */
  provenance: Provenance;
  /** Clara's provenance when reading finished, to know what was flagged. */
  original: Provenance;
  confidence: number;
  issue?: string;
};

export type Phase = "upload" | "reading" | "review" | "failed" | "confirm" | "paid";

export type FlowState = {
  phase: Phase;
  caseId: CaseId | null;
  fileName: string;
  fileKind: "pdf" | "image";
  fileUrl: string;
  /** 0-100 while reading. */
  percent: number;
  /** Index into processing.steps. */
  stepIndex: number;
  /** Keys Clara has found so far, in order. */
  found: FieldKey[];
  fields: Record<FieldKey, FieldState> | null;
  error: OcrResponse["error"] | null;
  sourceId: string;
  /** The user tried to continue with fields still flagged. */
  attempted: boolean;
};

export const readingSteps = processing.steps;

export const initialState: FlowState = {
  phase: "upload",
  caseId: null,
  fileName: "",
  fileKind: "pdf",
  fileUrl: "",
  percent: 0,
  stepIndex: 0,
  found: [],
  fields: null,
  error: null,
  sourceId: account.funding_sources.find((s) => s.default)!.id,
  attempted: false,
};

export type Action =
  | { type: "start"; caseId: CaseId; fileName: string; fileKind: "pdf" | "image"; fileUrl: string }
  | { type: "progress"; percent: number; stepIndex: number; found: FieldKey[] }
  | { type: "finish" }
  | { type: "edit"; key: FieldKey; value: string | number | null }
  | { type: "accept"; key: FieldKey; value: string | number }
  | { type: "confirmField"; key: FieldKey }
  | { type: "setSource"; id: string }
  | { type: "continue" }
  | { type: "back" }
  | { type: "pay" }
  | { type: "reset" };

/** Clara's confidence threshold: below it, the user should check the value. */
const CONFIDENT = 0.85;

function readFields(res: OcrResponse): Record<FieldKey, FieldState> {
  const mismatched = new Set((res.warnings ?? []).filter((w) => w.code === "TOTALS_DONT_MATCH").map(() => "total"));
  const out = {} as Record<FieldKey, FieldState>;
  for (const key of fieldOrder) {
    const f = res.fields![key];
    const provenance: Provenance = mismatched.has(key) ? "mismatch" : f.issue || f.confidence < CONFIDENT ? "review" : "read";
    out[key] = { value: f.value, provenance, original: provenance, confidence: f.confidence, issue: f.issue };
  }
  return out;
}

export function reducer(state: FlowState, action: Action): FlowState {
  switch (action.type) {
    case "start": {
      // Clara's answer is known up front in the simulation; fields are revealed as "found" advances.
      const res = responses[action.caseId];
      const fields = res.status === "failed" ? null : readFields(res);
      return { ...initialState, phase: "reading", caseId: action.caseId, fileName: action.fileName, fileKind: action.fileKind, fileUrl: action.fileUrl, fields, sourceId: state.sourceId };
    }
    case "progress":
      return { ...state, percent: action.percent, stepIndex: action.stepIndex, found: action.found };
    case "finish": {
      const res = responses[state.caseId!];
      if (res.status === "failed") return { ...state, phase: "failed", error: res.error!, percent: 100 };
      return { ...state, phase: "review", percent: 100, stepIndex: readingSteps.length, found: fieldOrder, fields: state.fields ?? readFields(res) };
    }
    case "edit": {
      const fields = { ...state.fields! };
      fields[action.key] = { ...fields[action.key], value: action.value, provenance: "edited" };
      return { ...state, fields };
    }
    case "accept": {
      const fields = { ...state.fields! };
      fields[action.key] = { ...fields[action.key], value: action.value, provenance: "suggested" };
      return { ...state, fields };
    }
    case "confirmField": {
      const fields = { ...state.fields! };
      fields[action.key] = { ...fields[action.key], provenance: "confirmed" };
      return { ...state, fields };
    }
    case "setSource":
      return { ...state, sourceId: action.id };
    case "continue":
      return issues(state).length === 0 ? { ...state, phase: "confirm", attempted: false } : { ...state, attempted: true };
    case "back":
      return { ...state, phase: "review" };
    case "pay":
      return { ...state, phase: "paid" };
    case "reset":
      return { ...initialState, sourceId: state.sourceId };
  }
}

/* ---------- Derived values: computed from state, never stored ---------- */

export const caseResponse = (id: CaseId) => responses[id];

export function money(state: FlowState, key: FieldKey) {
  const v = state.fields?.[key].value;
  return typeof v === "number" ? v : null;
}

/** Subtotal + IVA must equal the total, to the cent. Recomputed on every edit. */
export function totalsCheck(state: FlowState) {
  const subtotal = money(state, "subtotal");
  const iva = money(state, "tax_iva");
  const total = money(state, "total");
  if (subtotal === null || iva === null || total === null) return { ok: false, expected: null as number | null, total };
  const expected = Math.round((subtotal + iva) * 100) / 100;
  return { ok: Math.abs(expected - total) < 0.005, expected, total };
}

const RFC = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;

/** The supplier Clara matched by name, if it's saved. */
export function matchedSupplier(state: FlowState) {
  const name = String(state.fields?.supplier_name.value ?? "").toLowerCase();
  return suppliers.find((s) => s.name.toLowerCase() === name) ?? null;
}

/** Live status of each field: what Clara flagged, updated by what the user did and by the checks. */
export function fieldStatus(state: FlowState, key: FieldKey): Provenance {
  const f = state.fields![key];
  if (key === "total" && !totalsCheck(state).ok) return "mismatch";
  if (key === "supplier_rfc" && !RFC.test(String(f.value ?? "").toUpperCase())) return f.provenance === "edited" ? "mismatch" : "review";
  if (f.provenance === "mismatch") return totalsCheck(state).ok ? "read" : "mismatch";
  return f.provenance;
}

export type Issue = { key: FieldKey; severity: "review" | "mismatch" };

export function issues(state: FlowState): Issue[] {
  if (!state.fields) return [];
  return fieldOrder
    .map((key) => ({ key, status: fieldStatus(state, key) }))
    .filter((i) => i.status === "review" || i.status === "mismatch")
    .map((i) => ({ key: i.key, severity: i.status as "review" | "mismatch" }));
}

export const fundingSources = account.funding_sources;
export const paymentRules = account.rules;
export const company = account.company;

/** Maps a file the user picked to the simulated response. Unknown files read as the clean case. */
export function caseForFile(name: string): CaseId {
  const n = name.toLowerCase();
  return samples.find((s) => s.file === n)?.id ?? (n.includes("quote") ? "invalid" : /\.(jpe?g|png)$/.test(n) ? "unreadable" : "a");
}
