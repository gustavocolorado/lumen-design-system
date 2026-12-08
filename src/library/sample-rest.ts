/* Sample data shared by the previews and the uses of the remaining components. */
import type { Beat, Step } from "../components/molecules";
import type { Insight, ReadingStep, ValidationItem } from "../components/organisms";

export const none = () => {};

export const steps: Step[] = [
  { id: "1", label: "Subir", state: "completed" },
  { id: "2", label: "Revisar", state: "current" },
  { id: "3", label: "Pagar", state: "upcoming" },
];

/* The same content the catalog shows for ReadingProgress, so its picture is the component as it really looks. */
export const reading = {
  title: "Lumen está leyendo tu factura",
  hint: "Esto toma unos segundos. Puedes seguir en otra pestaña.",
  percent: 62,
  found: "Encontré 11 datos de 12 hasta ahora.",
  steps: [
    { id: "uploading", label: "Subiendo archivo", state: "done" },
    { id: "reading_document", label: "Leyendo el documento", state: "active" },
    { id: "validating_data", label: "Validando datos", state: "pending" },
    { id: "ready", label: "Listo", state: "pending" },
  ] satisfies ReadingStep[],
};

export const beats: Beat[] = [
  { title: "Subes tu factura", actor: "user", actorLabel: "Tú", state: "done" },
  { title: "Lumen la lee", actor: "aiLight", actorLabel: "Lumen", state: "active" },
  { title: "Confirmas y pagas", actor: "user", actorLabel: "Tú", state: "upcoming" },
];

export const insights: Insight[] = [{ title: "Tu gasto en viajes subió 18%", description: "Revisa las reservas de noviembre" }];

export const reviewItems: ValidationItem[] = [
  { key: "rfc", label: "RFC del proveedor", detail: "Falta un carácter", severity: "review" },
  { key: "total", label: "Total", detail: "No coincide con la suma", severity: "mismatch" },
];
