import { useEffect, useRef, useState } from "react";
import before from "../../screens/home.png";
import "./BeforeAfter.css";

const W = 1440;
const H = 1100;

type Mode = "slider" | "side";

/**
 * The before/after deliverable. "Antes" is screens/home.png exactly as it came in the kit.
 * "Después" is the live #/home page in an iframe at the same 1440px width, so it's the real
 * product built from Prism, not a picture of it.
 */
export function BeforeAfter() {
  const [mode, setMode] = useState<Mode>("slider");
  const [split, setSplit] = useState(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const width = mode === "side" ? (entry.contentRect.width - 16) / 2 : entry.contentRect.width;
      setScale(width / W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  const frame = (kind: "before" | "after") =>
    kind === "before" ? (
      <img src={before} alt="Home de Prism hoy, captura original del kit" width={W} height={H} className="ba__img" />
    ) : (
      <iframe src="/#/home?theme=light" title="Home con el Prism evolucionado, en vivo" width={W} height={H} className="ba__iframe" tabIndex={mode === "slider" ? -1 : 0} />
    );

  return (
    <div className="ba">
      <header className="ba__header">
        <div>
          <h1 className="ba__title">Antes y después</h1>
          <p className="ba__lede">
            Mismo layout, mismo contenido. Lo único que cambió son los tokens y los componentes de Prism. A la izquierda, la captura original del kit;
            a la derecha, la pantalla real construida con el sistema.
          </p>
        </div>
        <fieldset className="ba__modes">
          <legend className="visually-hidden">Modo de comparación</legend>
          <label>
            <input type="radio" name="ba-mode" checked={mode === "slider"} onChange={() => setMode("slider")} /> Deslizador
          </label>
          <label>
            <input type="radio" name="ba-mode" checked={mode === "side"} onChange={() => setMode("side")} /> Lado a lado
          </label>
        </fieldset>
      </header>

      <div ref={stageRef} className={`ba__stage ba__stage--${mode}`}>
        {mode === "slider" ? (
          <div className="ba__viewport" style={{ height: H * scale }}>
            <div className="ba__layer" style={{ transform: `scale(${scale})` }}>
              {frame("before")}
            </div>
            <div className="ba__layer ba__layer--after" style={{ transform: `scale(${scale})`, clipPath: `inset(0 0 0 ${split}%)` }}>
              {frame("after")}
            </div>
            <span className="ba__handle" style={{ left: `${split}%` }} aria-hidden="true" />
            <span className="ba__chip ba__chip--before">Antes</span>
            <span className="ba__chip ba__chip--after">Después</span>
          </div>
        ) : (
          <div className="ba__side">
            {(["before", "after"] as const).map((k) => (
              <figure key={k} className="ba__figure">
                <div className="ba__viewport" style={{ height: H * scale }}>
                  <div className="ba__layer" style={{ transform: `scale(${scale})` }}>
                    {frame(k)}
                  </div>
                </div>
                <figcaption>{k === "before" ? "Antes" : "Después"}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {mode === "slider" && (
        <label className="ba__range">
          <span>Mover la división</span>
          <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% antes`} />
        </label>
      )}
    </div>
  );
}
