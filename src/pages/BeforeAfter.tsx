import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Icon } from "../components/atoms";
import { SegmentedControl } from "../components/molecules";
import { ThemeSwitch } from "../components/organisms";
import before from "../../screens/home-lumen.png";
import "./BeforeAfter.css";

const W = 1440;
const H = 1100;

type Mode = "slider" | "side";

/**
 * The before/after deliverable. "Antes" is screens/home-lumen.png: the kit's Home screenshot with the Lumen
 * name and logo swapped in, the same sample names as the live page and a stronger gradient on the AI banner.
 * "Después" is the live #/home page in an iframe at the same 1440px width, so it's the real
 * product built from Lux, not a picture of it.
 */
export function BeforeAfter() {
  const [mode, setMode] = useState<Mode>("slider");
  const [split, setSplit] = useState(50);
  // The theme of the live "después" page. Controlled here, outside the iframe, so keyboard users can reach it.
  const [afterTheme, setAfterTheme] = useState<"light" | "dark">("light");
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const moveTo = (value: number) => setSplit(Math.min(100, Math.max(0, Math.round(value))));
  const fromPointer = (clientX: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const { left, width } = el.getBoundingClientRect();
    moveTo(((clientX - left) / width) * 100);
  };
  // Arrows nudge 5 points (10 with Shift), Home and End go to the edges.
  const onKnobKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    const nudge: Record<string, number> = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step };
    if (e.key in nudge) {
      e.preventDefault();
      moveTo(split + nudge[e.key]);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      moveTo(e.key === "Home" ? 0 : 100);
    }
  };
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      // The slider's frame matches the header; its 40px gutters on each side hold the labels.
      const width = mode === "side" ? (entry.contentRect.width - 16) / 2 : mode === "slider" ? entry.contentRect.width - 80 : entry.contentRect.width;
      setScale(width / W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  const frame = (kind: "before" | "after") =>
    kind === "before" ? (
      <img src={before} alt="Lux Home before the evolution, based on the kit's screenshot" width={W} height={H} className="ba__img" />
    ) : (
      <iframe key={afterTheme} src={`/#/home?theme=${afterTheme}`} title="Home with the evolved Lux, live" width={W} height={H} className="ba__iframe" tabIndex={mode === "slider" ? -1 : 0} />
    );

  return (
    <div className="ba" lang="en">
      <header className="ba__header">
        <div>
          <h1 className="ba__title">Before and after</h1>
          <p className="ba__lede">
            Same layout. The content is transformed with data from the same period, and the change is in the core and in Lux's new components.
          </p>
        </div>
        <div className="ba__controls">
        <div className="ba__switches">
          <ThemeSwitch locale="en" checked={afterTheme === "dark"} onToggle={() => setAfterTheme(afterTheme === "dark" ? "light" : "dark")} />
          <SegmentedControl
            size="sm"
            legend="Comparison mode"
            value={mode === "side" ? "side" : "slider"}
            onChange={(v) => setMode(v as Mode)}
            segments={[
              { value: "slider", label: "Split" },
              { value: "side", label: "Compare" },
            ]}
          />
        </div>
        </div>
      </header>

      <div ref={stageRef} className={`ba__stage ba__stage--${mode}`}>
        {mode === "slider" ? (
          <>
          <div ref={viewportRef} className="ba__viewport" style={{ height: H * scale }}>
            <div className="ba__layer" style={{ transform: `scale(${scale})` }}>
              {frame("before")}
            </div>
            <div className="ba__layer ba__layer--after" style={{ transform: `scale(${scale})`, clipPath: `inset(0 0 0 ${split}%)` }}>
              {frame("after")}
            </div>
            <span className="ba__handle" style={{ left: `${split}%` }} aria-hidden="true" />
            <div
              className="ba__knob"
              role="slider"
              tabIndex={0}
              aria-label="Move the divider"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={split}
              aria-valuetext={`${split}% before`}
              style={{ left: `${split}%` }}
              onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                fromPointer(e.clientX);
              }}
              onPointerMove={(e: PointerEvent<HTMLDivElement>) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e.clientX);
              }}
              onPointerUp={(e: PointerEvent<HTMLDivElement>) => e.currentTarget.releasePointerCapture(e.pointerId)}
              onKeyDown={onKnobKey}
            >
              <Icon icon={ChevronLeft} size="sm" />
              <Icon icon={ChevronRight} size="sm" />
            </div>
          </div>
            <span className="ba__chip ba__chip--before">Before</span>
            <span className="ba__chip ba__chip--after">After</span>
          </>
        ) : (
          <div className="ba__side">
            {(["before", "after"] as const).map((k) => (
              <figure key={k} className="ba__figure">
                <div className="ba__viewport" style={{ height: H * scale }}>
                  <div className="ba__layer" style={{ transform: `scale(${scale})` }}>
                    {frame(k)}
                  </div>
                </div>
                <figcaption>{k === "before" ? "Before" : "After"}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
