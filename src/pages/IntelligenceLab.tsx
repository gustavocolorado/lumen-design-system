import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import processing from "../../data/ocr/processing.json";
import { Button, ConfidenceMarker, Halo, Input } from "../components/atoms";
import { Banner, ReadingRing } from "../components/organisms";
import "./IntelligenceLab.css";

/**
 * Exploration: Clara Intelligence as light (reference: "Halo", one light, nine controls).
 * Four moments the invoice flow needs, on the near-black Intelligence surface. The rule they share:
 * the light only moves when the AI is working (orbit) or has just finished (one sweep). At rest
 * it's a quiet ring. With reduced motion every specimen shows its final state, which tells the story alone.
 */
export function IntelligenceLab() {
  return (
    <div className="lab">
      <header className="lab__header">
        <p className="lab__eyebrow">Exploración · Clara Intelligence</p>
        <h1 className="lab__title">Una sola luz</h1>
        <p className="lab__lede">
          La chispa dice que fue Clara Intelligence; la luz dice qué está haciendo. Se mueve solo cuando la IA trabaja o termina; en reposo es un anillo
          quieto. Lo que hizo siempre se dice también con texto.
        </p>
      </header>

      <ol className="lab__grid">
        <Specimen n="01" name="Aviso" note="La luz recorre el borde una vez al llegar: Clara terminó algo para ti.">
          <BannerSpecimen />
        </Specimen>
        <Specimen n="02" name="Lectura" note="Mientras lee, la luz orbita. Al terminar, un barrido y se detiene.">
          <ReadingSpecimen />
        </Specimen>
        <Specimen n="03" name="Sugerencia" note="Un dato que propuso Clara lleva el anillo hasta que lo confirmas.">
          <FieldSpecimen />
        </Specimen>
        <Specimen n="04" name="Aplicar" note="La acción que confirma el trabajo de la IA: trabaja, termina, se apaga.">
          <ApplySpecimen />
        </Specimen>
      </ol>
    </div>
  );
}

function Specimen({ n, name, note, children }: { n: string; name: string; note: string; children: React.ReactNode }) {
  return (
    <li className="lab__cell">
      <div className="lab__stage">{children}</div>
      <p className="lab__caption">
        <span className="lab__number">{n}</span> {name}
      </p>
      <p className="lab__note">{note}</p>
    </li>
  );
}

function BannerSpecimen() {
  const [run, setRun] = useState(0);
  return (
    <div className="lab__stack">
      <Banner
        key={run}
        variant="intelligence"
        title="Clara Intelligence clasificó 128 gastos"
        description="Revisa las 6 sugerencias pendientes."
        actions={<Button variant="inversePrimary">Revisar</Button>}
      />
      <Button variant="inverseGhost" size="sm" iconStart={RotateCcw} onClick={() => setRun((r) => r + 1)}>
        Repetir
      </Button>
    </div>
  );
}

const steps = processing.steps;

function ReadingSpecimen() {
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
    <div className="lab__stack">
      <ReadingRing
        percent={percent}
        cue={cue}
        done={done}
        label="Lectura de la factura"
        status={percent === 0 ? "Sin empezar" : done ? "Lista para revisar" : `${step.label}…`}
      />
      <Button variant="inverseSecondary" size="sm" onClick={start} disabled={percent > 0 && !done}>
        {percent === 0 ? "Leer factura" : "Leer de nuevo"}
      </Button>
    </div>
  );
}

function FieldSpecimen() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="lab__field">
      <label className="lab__field-label" htmlFor="lab-rfc">
        RFC del proveedor <ConfidenceMarker provenance={confirmed ? "edited" : "suggested"} />
      </label>
      <Halo shape="control" mode={confirmed ? "rest" : "sweep"} glow={!confirmed} className={confirmed ? "lab__halo--off" : undefined}>
        <Input id="lab-rfc" defaultValue="TCA210407Q52" status={confirmed ? "default" : "intelligence"} />
      </Halo>
      <p className="lab__field-help">{confirmed ? "Confirmaste el RFC." : "Clara lo tomó de tus proveedores: Transportes Cerro Alto."}</p>
      <div className="lab__row">
        <Button variant="inversePrimary" size="sm" onClick={() => setConfirmed((c) => !c)}>
          {confirmed ? "Deshacer" : "Confirmar RFC"}
        </Button>
      </div>
    </div>
  );
}

type ApplyState = "idle" | "working" | "done";

function ApplySpecimen() {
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
    <div className="lab__stack">
      <Halo shape="pill" mode={state === "working" ? "orbit" : state === "done" ? "sweep" : "rest"} cue={cue} glow={state !== "idle"}>
        <Button
          variant="intelligence"
          size="lg"
          iconStart={state === "done" ? Check : undefined}
          onClick={apply}
          aria-disabled={state === "working"}
        >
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
