import tokens from "../tokens/tokens.json";

type Node = { [key: string]: unknown };

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

// Lists every semantic color as the CSS variable the build script emits.
function colorVars(node: Node, path: string[] = []): string[] {
  return Object.entries(node).flatMap(([key, value]) => {
    const isLeaf = typeof value !== "object" || (value !== null && "light" in value);
    return isLeaf ? [`--color-${kebab([...path, key].join("-"))}`] : colorVars(value as Node, [...path, key]);
  });
}

const groups = Object.entries(tokens.semantic.color as Node).map(([group, node]) => ({
  group,
  vars: typeof node === "object" && node !== null && !("light" in node) ? colorVars(node as Node, [group]) : [`--color-${kebab(group)}`],
}));

const typeStyles = Object.keys(tokens.semantic.typography).map((k) => `--font-${kebab(k).replace(/\./g, "-")}`);

export function TokenPreview() {
  return (
    <div className="tp">
      {groups.map(({ group, vars }) => (
        <section key={group} aria-labelledby={`tp-${group}`}>
          <h2 id={`tp-${group}`} className="tp-h2">color.{group}</h2>
          <ul className="tp-grid">
            {vars.map((v) => (
              <li key={v} className="tp-swatch">
                <span className="tp-chip" style={{ background: `var(${v})` }} aria-hidden="true" />
                <code>{v}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="tp-type">
        <h2 id="tp-type" className="tp-h2">typography</h2>
        {typeStyles.map((v) => (
          <p key={v} style={{
              font: `var(${v})`,
              letterSpacing: `var(${v.replace("--font-", "--tracking-")}, normal)`,
              fontVariantNumeric: `var(${v.replace("--font-", "--numeric-")}, normal)`,
              margin: "0 0 var(--space-2)",
            }}>
            Pagarás $18,336.40 a Papelería Lumbre <code className="tp-meta">{v}</code>
          </p>
        ))}
      </section>
    </div>
  );
}
