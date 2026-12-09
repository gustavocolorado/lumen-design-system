/* What Lumen does and says. Sample copy is in Spanish, like the product. */
import { AILightChip, Card, ConfidenceMarker, Halo, type HaloMode, type Provenance } from "../components/atoms";
import { AIField, ReadingRing, StoryTimeline } from "../components/molecules";
import { AILightCard, ReadingProgress, ValidationSummary, type ReadingStep } from "../components/organisms";
import { beats, reading, reviewItems } from "./sample-rest";
import { attr, choice, element, flag, none, num, plain, text, when, type Config } from "./playground-kit";

const insights = [
  { title: "Tu gasto en viajes subió 18%", description: "Revisa las reservas de noviembre" },
  { title: "Junio fue tu mes con más gasto", description: "Llegó a $1,856,000.00" },
  { title: "3 gastos siguen sin comprobante", description: "Son del equipo de Ventas" },
];
const readingAt: Record<string, ReadingStep["state"][]> = {
  "Subiendo": ["active", "pending", "pending", "pending"],
  "Leyendo": ["done", "active", "pending", "pending"],
  "Validando": ["done", "done", "active", "pending"],
  "No se pudo leer": ["done", "error", "pending", "pending"],
};
const count = (value: string | boolean) => parseInt(String(value), 10);

export const lumenPlaygrounds: Record<string, Config> = {
  ReadingRing: {
    start: { percent: "56", status: "Leyendo los conceptos", label: "Lectura de la factura" },
    wide: true,
    render: (v) => <ReadingRing percent={num(v.percent, 0, 0, 100)} status={String(v.status)} label={String(v.label)} done={Boolean(v.done)} />,
    code: (v) => element("ReadingRing", [`percent={${num(v.percent, 0, 0, 100)}}`, attr("status", String(v.status)), attr("label", String(v.label)), ...plain("ReadingRing", v, "done")]),
  },
  ReadingProgress: {
    start: { title: reading.title, steps: "Leyendo", percent: "62", hint: reading.hint, found: reading.found },
    offers: { steps: choice("steps", "Where Lumen is", Object.keys(readingAt)) },
    wide: true,
    render: (v) => (
      <ReadingProgress
        title={String(v.title)}
        steps={reading.steps.map((s, i) => ({ ...s, state: readingAt[String(v.steps)][i] }))}
        percent={num(v.percent, 0, 0, 100)}
        hint={String(v.hint) || undefined}
        found={String(v.found) || undefined}
      />
    ),
    code: (v) => element("ReadingProgress", [attr("title", String(v.title)), "steps={steps}", `percent={${num(v.percent, 0, 0, 100)}}`, ...plain("ReadingProgress", v, "hint", "found")]),
  },
  StoryTimeline: {
    start: { beats: "3 momentos", label: "Qué está pasando" },
    offers: { beats: choice("beats", "How many moments", ["2 momentos", "3 momentos"]) },
    theme: () => "dark",
    wide: true,
    render: (v) => <StoryTimeline label={String(v.label)} beats={beats.slice(0, count(v.beats))} />,
    code: (v) => element("StoryTimeline", ["beats={beats}", attr("label", String(v.label))]),
  },
  AIField: {
    start: { label: "RFC del proveedor", provenance: "read" },
    offers: { suggestion: flag("suggestion", "Lumen offers a value to accept"), message: text("message", "Why it needs attention") },
    wide: true,
    render: (v, set) => {
      // Typing hands the value to the person: the screen marks it as edited.
      const edit = (key: string, typed: string) => {
        set(key, typed);
        set("provenance", "edited");
      };
      return (
        <AIField
          // Starts over when the kind changes: each one holds a different value.
          key={String(v.kind)}
          label={String(v.label)}
          provenance={v.provenance as Provenance}
          message={String(v.message) || undefined}
          suggestion={v.suggestion ? { text: "Coincide con el RFC guardado de este proveedor.", actionLabel: "Usar este RFC", onAccept: () => set("provenance", "confirmed") } : undefined}
          {...(v.kind === "money"
            ? { kind: "money" as const, value: v.money === undefined ? 18336.4 : v.money === "" ? null : Number(v.money), onChange: (n: number | null) => edit("money", n === null ? "" : String(n)) }
            : {
                kind: v.kind as "text" | "date",
                value: String(v[`typed-${v.kind}`] ?? (v.kind === "date" ? "2026-11-05" : "TCA210407Q52")),
                onChange: (typed: string) => edit(`typed-${v.kind}`, typed),
              })}
        />
      );
    },
    code: (v) =>
      element("AIField", [attr("label", String(v.label)), attr("provenance", String(v.provenance)), ...plain("AIField", v, "kind"), "value={value}", "onChange={setValue}", when(v.suggestion, "suggestion={suggestion}"), ...plain("AIField", v, "message")]),
  },
  ConfidenceMarker: {
    start: { provenance: "suggested" },
    render: (v) => <ConfidenceMarker provenance={v.provenance as Provenance} />,
    code: (v) => element("ConfidenceMarker", [attr("provenance", String(v.provenance))]),
  },
  ValidationSummary: {
    start: { items: "2 datos", confidentCount: "9" },
    offers: { items: choice("items", "How many need attention", ["0 datos", "1 datos", "2 datos"]), onSelect: "goes to the field" },
    wide: true,
    render: (v) => <ValidationSummary items={reviewItems.slice(0, count(v.items))} confidentCount={num(v.confidentCount)} onSelect={none} />,
    code: (v) => element("ValidationSummary", ["items={issues}", `confidentCount={${num(v.confidentCount)}}`, "onSelect={focusField}"]),
  },
  AILightCard: {
    start: { insights: "1 hallazgos" },
    offers: { insights: choice("insights", "With more than one they take turns", ["1 hallazgos", "3 hallazgos"]), onAction: "what the button does" },
    wide: true,
    render: (v) => <AILightCard insights={insights.slice(0, count(v.insights))} actionLabel={String(v.actionLabel) || undefined} />,
    code: (v) => element("AILightCard", ["insights={insights}", ...plain("AILightCard", v, "actionLabel"), "onAction={review}"]),
  },
  AILightChip: {
    render: (v) => <AILightChip label={String(v.label) || undefined} markOnly={Boolean(v.markOnly)} />,
    code: (v) => element("AILightChip", plain("AILightChip", v, "label", "markOnly")),
  },
  Halo: {
    start: { glow: true, children: "Tarjeta" },
    offers: { children: choice("children", "What the light goes around", ["Tarjeta", "Texto corto"]) },
    wide: true,
    render: (v) => (
      <Halo mode={v.mode as HaloMode} shape={v.shape as "card" | "control" | "pill"} glow={Boolean(v.glow)}>
        <Card padding={v.children === "Tarjeta" ? "lg" : "md"}>{v.children === "Tarjeta" ? "Lumen leyó 11 de 12 datos" : "Lumen"}</Card>
      </Halo>
    ),
    code: (v) => element("Halo", plain("Halo", v, "mode", "shape", "glow"), `<Card>${v.children === "Tarjeta" ? "Lumen leyó 11 de 12 datos" : "Lumen"}</Card>`),
  },
};
