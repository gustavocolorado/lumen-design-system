import { ApplySpecimen, BannerSpecimen, FieldSpecimen, ReadingSpecimen } from "../demos/IntelligenceSpecimens";
import "./IntelligenceLab.css";

/**
 * Exploration: Clara Intelligence as light (reference: "Halo", one light, nine controls).
 * Four moments the invoice flow needs, on the near-black Intelligence surface. The light sweeps once
 * when Clara finishes something, orbits in a loop on Intelligence objects, and rests as a quiet ring.
 * With reduced motion every specimen shows its final state, which tells the story alone.
 */
export function IntelligenceLab() {
  return (
    <div className="lab">
      <header className="lab__header">
        <p className="lab__eyebrow">Exploración · Clara Intelligence</p>
        <h1 className="lab__title">Una sola luz</h1>
        <p className="lab__lede">
          La chispa dice que fue Clara Intelligence; la luz dice qué está haciendo. Un barrido cuando termina algo, una órbita en loop en los
          objetos de IA y un anillo quieto en reposo. Lo que hizo siempre se dice también con texto.
        </p>
      </header>

      <ol className="lab__grid">
        <Specimen n="01" name="Aviso" note="La luz recorre el borde una vez al llegar: Clara terminó algo para ti.">
          <BannerSpecimen tone="dark" />
        </Specimen>
        <Specimen n="02" name="Lectura" note="La luz orbita en loop alrededor del anillo mientras se llena.">
          <ReadingSpecimen tone="dark" />
        </Specimen>
        <Specimen n="03" name="Sugerencia" note="Un dato que propuso Clara lleva el anillo hasta que lo confirmas.">
          <FieldSpecimen tone="dark" />
        </Specimen>
        <Specimen n="04" name="Aplicar" note="La acción que confirma el trabajo de la IA, con su luz en órbita continua.">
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
