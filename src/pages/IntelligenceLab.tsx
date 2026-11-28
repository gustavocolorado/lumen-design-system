import { ApplySpecimen, BannerSpecimen, FieldSpecimen, ReadingSpecimen } from "../demos/IntelligenceSpecimens";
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
          <BannerSpecimen tone="dark" />
        </Specimen>
        <Specimen n="02" name="Lectura" note="Mientras lee, la luz orbita. Al terminar, un barrido y se detiene.">
          <ReadingSpecimen tone="dark" />
        </Specimen>
        <Specimen n="03" name="Sugerencia" note="Un dato que propuso Clara lleva el anillo hasta que lo confirmas.">
          <FieldSpecimen tone="dark" />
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
