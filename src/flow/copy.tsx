import type { ReactNode } from "react";
import type { Provenance } from "../components/atoms";
import { formatDate, formatMoney } from "../lib/format";
import { fieldStatus, matchedSupplier, totalsCheck, type FieldKey, type FlowState } from "./invoice";

/*
 * What the review says about each field. The web screen and the iOS mockup read from here, so
 * the copy can't drift apart.
 */

export function summaryDetail(state: FlowState, key: FieldKey) {
  const status = fieldStatus(state, key);
  if (key === "total" && status === "mismatch") return `Subtotal más IVA da ${formatMoney(totalsCheck(state).expected ?? 0)}.`;
  if (key === "supplier_rfc") return status === "mismatch" ? "Debe tener 12 caracteres." : "Está incompleto.";
  if (key === "due_date") return "Lumen no está segura de la fecha.";
  return "Compáralo con la factura.";
}

/** Why a field needs attention, and what to do. */
export function fieldMessage(state: FlowState, key: FieldKey): string | undefined {
  const status: Provenance = fieldStatus(state, key);
  if (key === "supplier_rfc") {
    if (status === "review") return "Leímos solo 8 de 12 caracteres. Complétalo con el RFC de la factura.";
    if (status === "mismatch") return "El RFC de una empresa tiene 12 caracteres. Revisa que no falte ninguno.";
  }
  if ((key === "due_date" || key === "issue_date") && status === "review") return "La fecha se ve borrosa en el escaneo. Compárala con la factura.";
  const { expected } = totalsCheck(state);
  if (key === "total" && status === "mismatch" && expected != null) {
    return `Subtotal más IVA da ${formatMoney(expected)}, no ${formatMoney(Number(state.fields![key].value ?? 0))}. Corrige el total.`;
  }
  return undefined;
}

export type SuggestionCopy = {
  /** Says where the suggestion comes from. */
  text: ReactNode;
  actionLabel: string;
  /** The value to accept. Without it, the action confirms what Lumen read. */
  value?: string | number;
};

export function fieldSuggestion(state: FlowState, key: FieldKey): SuggestionCopy | undefined {
  const status = fieldStatus(state, key);
  if (key === "supplier_rfc") {
    const rfc = matchedSupplier(state)?.rfc;
    if (status === "suggested" || status === "read" || !rfc) return undefined;
    return {
      text: (
        <>
          Este proveedor ya está en tus proveedores con el RFC <strong>{rfc}</strong>.
        </>
      ),
      actionLabel: "Usar este RFC",
      value: rfc,
    };
  }
  if ((key === "due_date" || key === "issue_date") && status === "review") {
    return { text: <>Lumen leyó {formatDate(String(state.fields![key].value))}. Si coincide con la factura, confírmala.</>, actionLabel: "Es correcta" };
  }
  const { expected } = totalsCheck(state);
  if (key === "total" && status === "mismatch" && expected != null) {
    return {
      text: <>Parece que falta un cero. El total que cuadra con el subtotal y el IVA es {formatMoney(expected)}.</>,
      actionLabel: `Usar ${formatMoney(expected)}`,
      value: expected,
    };
  }
  return undefined;
}
