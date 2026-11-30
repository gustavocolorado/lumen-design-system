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
    <div className="lab" lang="en">
      <header className="lab__header">
        <h1 className="lab__title">One light</h1>
        <p className="lab__lede">
          The spark says it was Clara Intelligence; the light says what it is doing. A sweep when it finishes something, a looping orbit on AI
          objects and a still ring at rest. What it did is always said in text too.
        </p>
      </header>

      <ol className="lab__grid">
        <Specimen n="01" name="Notice" note="The light travels the edge once on arrival: Clara finished something for you.">
          <BannerSpecimen tone="dark" />
        </Specimen>
        <Specimen n="02" name="Reading" note="The light orbits the ring in a loop while it fills.">
          <ReadingSpecimen tone="dark" />
        </Specimen>
        <Specimen n="03" name="Suggestion" note="A value Clara suggested keeps the ring until you confirm it.">
          <FieldSpecimen tone="dark" />
        </Specimen>
        <Specimen n="04" name="Apply" note="The action that confirms the AI's work, with its light in continuous orbit.">
          <ApplySpecimen />
        </Specimen>
      </ol>
    </div>
  );
}

function Specimen({ n, name, note, children }: { n: string; name: string; note: string; children: React.ReactNode }) {
  return (
    <li className="lab__cell">
      <div className="lab__stage" lang="es-MX">{children}</div>
      <p className="lab__caption">
        <span className="lab__number">{n}</span> {name}
      </p>
      <p className="lab__note">{note}</p>
    </li>
  );
}
