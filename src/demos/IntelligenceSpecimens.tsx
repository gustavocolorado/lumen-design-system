import { useEffect, useId, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import processing from "../../data/ocr/processing.json";
import { Button, ConfidenceMarker, Halo, Input, type ButtonVariant } from "../components/atoms";
import { Banner, ReadingRing } from "../components/organisms";
import "./IntelligenceSpecimens.css";

/*
 * The four "Luz de IA" moments as live demos, shared by the exploration page (#/intelligence)
 * and the component catalog. Components take their colors from the theme scope they sit in;
 * only the button variants change, because inverse buttons exist for dark surfaces.
 */

export type Tone = "light" | "dark";

const variants: Record<Tone, { medium: ButtonVariant; low: ButtonVariant }> = {
  light: { medium: "secondary", low: "ghost" },
  dark: { medium: "inverseSecondary", low: "inverseGhost" },
};

export function BannerSpecimen({ tone }: { tone: Tone }) {
  const [run, setRun] = useState(0);
  return (
    <div className="ai-demo__stack">
      <Banner
        key={run}
        variant="intelligence"
        title="Clara Intelligence clasificó 128 gastos"
        description="Revisa las 6 sugerencias pendientes."
        actions={<Button variant={variants[tone].medium}>Revisar</Button>}
      />
      <Button variant={variants[tone].low} size="sm" iconStart={RotateCcw} onClick={() => setRun((r) => r + 1)}>
        Repetir
      </Button>
    </div>
  );
}

const steps = processing.steps;

export function ReadingSpecimen({ tone }: { tone: Tone }) {
  const [percent, setPercent] = useState(0);
  const [cue, setCue] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const done = percent >= 100;
  const step = steps[Math.min(steps.length - 1, Math.floor((percent / 100) * steps.length))];

  useEffect(() => () => window.clearInterval(timer.current), []);

  const start = () => {
    window.clearInterval(timer.current);
    setPercent(1);
    timer.current = window.setInterval(() => {
      setPercent((p) => {
        const next = Math.min(100, p + 4 + Math.random() * 6);
        if (next >= 100) {
          window.clearInterval(timer.current);
          setCue((c) => c + 1);
        }
        return next;
      });
    }, 260);
  };

  return (
    <div className="ai-demo__stack">
      <ReadingRing
        percent={percent}
        cue={cue}
        done={done}
        label="Lectura de la factura"
        status={percent === 0 ? "Sin empezar" : done ? "Lista para revisar" : `${step.label}…`}
      />
      <Button variant={variants[tone].medium} size="sm" onClick={start} disabled={percent > 0 && !done}>
        {percent === 0 ? "Leer factura" : "Leer de nuevo"}
      </Button>
    </div>
  );
}

export function FieldSpecimen({ tone }: { tone: Tone }) {
  const id = useId();
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="ai-demo__field">
      <label className="ai-demo__field-label" htmlFor={id}>
        RFC del proveedor <ConfidenceMarker provenance={confirmed ? "confirmed" : "suggested"} />
      </label>
      <Halo shape="control" mode={confirmed ? "rest" : "sweep"} glow={!confirmed}>
        <Input id={id} defaultValue="TCA210407Q52" status={confirmed ? "default" : "intelligence"} />
      </Halo>
      <p className="ai-demo__field-help">{confirmed ? "Confirmaste el RFC." : "Clara lo tomó de tus proveedores: Transportes Cerro Alto."}</p>
      <div className="ai-demo__row">
        <Button variant={variants[tone].medium} size="sm" onClick={() => setConfirmed((c) => !c)}>
          {confirmed ? "Deshacer" : "Confirmar RFC"}
        </Button>
      </div>
    </div>
  );
}

type ApplyState = "idle" | "working" | "done";

export function ApplySpecimen() {
  const [state, setState] = useState<ApplyState>("idle");
  const [cue, setCue] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const apply = () => {
    if (state === "done") {
      setState("idle");
      return;
    }
    setState("working");
    timer.current = window.setTimeout(() => {
      setState("done");
      setCue((c) => c + 1);
    }, 1600);
  };

  return (
    <div className="ai-demo__stack">
      <Halo shape="pill" mode={state === "working" ? "orbit" : state === "done" ? "sweep" : "rest"} cue={cue} glow={state !== "idle"}>
        <Button variant="intelligence" size="lg" iconStart={state === "done" ? Check : undefined} onClick={apply} aria-disabled={state === "working"}>
          {state === "idle" && "Aplicar 6 sugerencias"}
          {state === "working" && "Aplicando…"}
          {state === "done" && "6 sugerencias aplicadas"}
        </Button>
      </Halo>
      <p className="visually-hidden" aria-live="polite">
        {state === "working" ? "Aplicando sugerencias…" : state === "done" ? "6 sugerencias aplicadas." : ""}
      </p>
    </div>
  );
}
