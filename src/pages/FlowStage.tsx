import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "../components/atoms";
import { SegmentedControl, type Segment } from "../components/molecules";
import { StoryTimeline, type Beat } from "../components/organisms";
import "./FlowStage.css";

const W = 1440;
const H = 1000;
/** Share of the product window shown; its foot fades out (stageshow: bottom bleed). */
const CROP = 0.8;
/** Room the header, timeline and gutters take, in CSS px of the stage. */
const CHROME = 380;

type CaseId = "a" | "b" | "c" | "unreadable";
const cases: Array<Segment & { value: CaseId; note: string }> = [
  { value: "a", label: "Todo en orden", tone: "success", note: "PDF digital. Clara lee los 8 datos con confianza alta y cuadra las cuentas." },
  { value: "b", label: "Dato dudoso", tone: "warning", note: "Escaneo chueco. El RFC llega incompleto y la fecha borrosa: Clara lo marca y propone el RFC de tus proveedores." },
  { value: "c", label: "Dato mal leído", tone: "critical", note: "Clara leyó $2,900.00 con seguridad, pero subtotal más IVA da $29,000.00. La revisión de cuentas lo atrapa." },
  { value: "unreadable", label: "No se pudo leer", tone: "neutral", note: "Una foto borrosa. Clara se detiene, explica por qué y te dice qué hacer." },
];

type FlowMessage = { source: "prism-flow"; phase: string; stepIndex: number; issues: number };

/**
 * Presentation page (stageshow principles): the real flow, framed on the Clara-blue stage,
 * with the story told underneath. The window is the product itself in an iframe, so anyone can
 * click through it; the timeline listens to what the flow reports and lights the current beat.
 */
export function FlowStage() {
  const [caseId, setCaseId] = useState<CaseId>("b");
  const [run, setRun] = useState(0);
  const [msg, setMsg] = useState<FlowMessage | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data?.source === "prism-flow") setMsg(e.data as FlowMessage);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth / W, Math.max(0.4, (window.innerHeight - CHROME) / (H * CROP))));
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  useEffect(() => setMsg(null), [caseId, run]);

  const beats = toBeats(msg);
  const current = cases.find((c) => c.value === caseId)!;

  return (
    // The stage is always dark: a theme scope keeps its text and controls right in light mode too.
    <div className="flow-stage" data-theme="dark">
      <header className="flow-stage__header">
        <div>
          <p className="flow-stage__eyebrow">Prism · Pagar a proveedor</p>
          <h1 className="flow-stage__title">De la factura al pago, con Clara Intelligence</h1>
          <p className="flow-stage__note" aria-live="polite">
            {current.note}
          </p>
        </div>
        <SegmentedControl tone="inverse" legend="Caso de la factura" value={caseId} onChange={(v) => setCaseId(v as CaseId)} segments={cases} />
      </header>

      <div className="flow-stage__frame" ref={stageRef}>
        <div className="flow-stage__window" style={{ width: W * scale, height: H * scale * CROP }}>
          <iframe
            key={`${caseId}-${run}`}
            src={`/#/pagar?case=${caseId}&autoplay=1&theme=light`}
            title={`Flujo de pago, caso: ${current.label}`}
            width={W}
            height={H}
            style={{ transform: `scale(${scale})` }}
          />
        </div>
      </div>

      <footer className="flow-stage__footer">
        <StoryTimeline label="Qué está pasando" beats={beats} />
        <Button variant="inverseGhost" size="sm" iconStart={RotateCcw} onClick={() => setRun((r) => r + 1)}>
          Repetir
        </Button>
      </footer>
    </div>
  );
}

/** Maps what the flow reports to the four beats of the story. */
function toBeats(msg: FlowMessage | null): Beat[] {
  const b = (title: string, actor: Beat["actor"], state: Beat["state"]): Beat => ({
    title,
    actor,
    actorLabel: actor === "user" ? "Tú" : "Clara Intelligence",
    state,
  });
  const phase = msg?.phase ?? "upload";
  const step = msg?.stepIndex ?? 0;
  const reading = phase === "reading";
  const failed = phase === "failed";
  const reviewed = phase === "review" || phase === "confirm" || phase === "paid";

  const upload = phase === "upload" ? "active" : "done";
  const read = failed ? "error" : reading && step < 3 ? "active" : reading || reviewed ? "done" : "upcoming";
  const check = failed ? "upcoming" : reading && step >= 3 ? "active" : reviewed ? "done" : "upcoming";
  const decide = phase === "paid" ? "done" : phase === "review" || phase === "confirm" ? "active" : "upcoming";

  const decideTitle = phase === "paid" ? "Pagaste" : phase === "review" && msg?.issues ? `Revisas ${msg.issues === 1 ? "1 dato" : `${msg.issues} datos`}` : "Confirmas el pago";
  return [
    b("Subes la factura", "user", upload),
    b(failed ? "No se pudo leer" : "Clara la lee", "intelligence", read),
    b("Clara valida con el SAT", "intelligence", check),
    b(decideTitle, "user", decide),
  ];
}
