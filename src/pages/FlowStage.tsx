import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "../components/atoms";
import { Tabs, type SegmentOption } from "../components/molecules";
import { StoryTimeline, type Beat } from "../components/molecules";
import "./FlowStage.css";

const W = 1440;
const H = 1000;
/** Share of the product window shown; its foot fades out (stageshow: bottom bleed). */
const CROP = 0.8;
/** Room the header, timeline and gutters take, in CSS px of the stage. */
const CHROME = 380;

type CaseId = "a" | "b" | "c" | "unreadable";
const cases: Array<SegmentOption & { value: CaseId; note: string }> = [
  { value: "a", label: "Correct", tone: "success", note: "Digital PDF. Lumen reads all 8 fields with high confidence and the totals add up." },
  { value: "b", label: "Unsure", tone: "warning", note: "A crooked scan. The tax ID comes in incomplete and the date is blurry: Lumen flags both and suggests the tax ID saved for this supplier. This way we validate the set of new key components and their variants." },
  { value: "c", label: "Misread", tone: "critical", note: "Lumen read $2,900.00 with confidence, but subtotal plus VAT is $29,000.00. The totals check catches it." },
  { value: "unreadable", label: "Unreadable", tone: "neutral", note: "A blurry photo. Lumen stops, explains why and says what to do." },
];

type FlowMessage = { source: "lux-flow"; phase: string; stepIndex: number; issues: number };

/**
 * Presentation page (stageshow principles): the real flow, framed on the Lumen-blue stage,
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
      if (e.origin === window.location.origin && e.data?.source === "lux-flow") setMsg(e.data as FlowMessage);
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
    <div className="flow-stage" lang="en">
      <header className="flow-stage__header">
        <div>
          <h1 className="flow-stage__title">Scan flows</h1>
          <p className="flow-stage__note" aria-live="polite">
            {current.note}
          </p>
        </div>
        <Tabs
          width="hug"
          status="dot"
          label="Invoice case"
          items={cases.map((c) => ({ id: c.value, label: c.label, tone: c.tone }))}
          value={caseId}
          onChange={(id) => setCaseId(id as CaseId)}
        />
      </header>

      <div className="flow-stage__frame" ref={stageRef}>
        <div className="flow-stage__window" style={{ width: W * scale, height: H * scale * CROP }}>
          <iframe
            key={`${caseId}-${run}`}
            src={`/#/pagar?case=${caseId}&autoplay=1&theme=light`}
            title={`Payment flow, case: ${current.label}`}
            width={W}
            height={H}
            style={{ transform: `scale(${scale})` }}
          />
        </div>
      </div>

      <footer className="flow-stage__footer">
        <StoryTimeline label="What's happening" beats={beats} />
        <Button variant="inverseGhost" size="sm" iconStart={RotateCcw} onClick={() => setRun((r) => r + 1)}>
          Replay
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
    actorLabel: actor === "user" ? "You" : "Lumen",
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

  const decideTitle = phase === "paid" ? "You paid" : phase === "review" && msg?.issues ? `You review ${msg.issues === 1 ? "1 field" : `${msg.issues} fields`}` : "You confirm the payment";
  return [
    b("You upload the invoice", "user", upload),
    b(failed ? "Couldn't be read" : "Lumen reads it", "aiLight", read),
    b("Lumen checks it with SAT", "aiLight", check),
    b(decideTitle, "user", decide),
  ];
}
