import { useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { Button, Input, Select, ThemeScope } from "../components/atoms";
import { Field, Switch } from "../components/molecules";
import { webComponents } from "./availability";
import { controlsOf, playgrounds, startOf, type Values } from "./playground-config";
import "./Playground.css";

/** One component with every property at hand: the live example, its controls and the code of what is on screen. */
export function Playground({ name }: { name: string }) {
  const [values, setValues] = useState<Values>(() => startOf(name));
  const [copied, setCopied] = useState("");
  const { render, code, theme, note } = playgrounds[name];
  const surface = theme?.(values);
  const snippet = code(values);
  const level = webComponents.get(name);
  const set = (key: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [key]: value }));
    setCopied("");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied("Code copied.");
    } catch {
      setCopied("Couldn't copy. Select the code and copy it by hand.");
    }
  };

  const stage = <div className="play__use">{render(values)}</div>;
  const hint = note?.(values);

  return (
    <div className="play">
      <p className="play__meta">Playground{level && ` · Level: ${level.slice(0, -1)}`}</p>
      <div className="play__top">
        {/* A real component, so it can be hovered, focused and pressed. */}
        <section aria-label="Live example">
          {surface ? (
            <ThemeScope theme={surface} className="play__stage">{stage}</ThemeScope>
          ) : (
            <div className="play__stage">{stage}</div>
          )}
        </section>
        {hint && <p className="play__meta">{hint}</p>}
      </div>

      <div className="play__head">
        <h3 className="play__h3">Properties</h3>
        <Button variant="ghost" size="sm" iconStart={RotateCcw} onClick={() => { setValues(startOf(name)); setCopied(""); }}>
          Reset
        </Button>
      </div>
      <div className="play__controls">
        {controlsOf(name).map((c) =>
          c.type === "boolean" ? (
            <div key={c.name} className="play__control">
              <Switch label={c.name} checked={Boolean(values[c.name])} onToggle={() => set(c.name, !values[c.name])} />
              <p className="play__meta">{c.about}</p>
            </div>
          ) : (
            <Field key={c.name} label={c.name} helper={c.about}>
              {(control) =>
                c.type === "options" ? (
                  <Select {...control} value={String(values[c.name])} onChange={(e) => set(c.name, e.target.value)}>
                    {c.options.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </Select>
                ) : (
                  <Input {...control} value={String(values[c.name])} onChange={(e) => set(c.name, e.target.value)} />
                )
              }
            </Field>
          ),
        )}
      </div>

      <div className="play__head">
        <h3 className="play__h3">Code</h3>
        <Button variant="secondary" size="sm" iconStart={copied === "Code copied." ? Check : Copy} onClick={copy}>
          Copy code
        </Button>
      </div>
      <pre className="play__code" tabIndex={0} aria-label="Code of the example">
        <code>{snippet}</code>
      </pre>
      <p className="play__meta" role="status">{copied}</p>
    </div>
  );
}
