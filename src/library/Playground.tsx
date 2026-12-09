import { useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { Button, Input, Select, ThemeScope } from "../components/atoms";
import { Field, Switch } from "../components/molecules";
import { cx } from "../lib/cx";
import { webComponents } from "./availability";
import { controlsOf, fixedOf, playgrounds, startOf, type Values } from "./playground-config";
import "./Playground.css";

/** One component with every property at hand: the live example, its controls and the code of what is on screen. */
export function Playground({ name }: { name: string }) {
  const [values, setValues] = useState<Values>(() => startOf(name));
  const [copied, setCopied] = useState("");
  // Reset starts the example over, with whatever it keeps on its own.
  const [run, setRun] = useState(0);
  const { render, code, theme, note, wide } = playgrounds[name];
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

  const stage = <div key={run} className={wide ? "play__use play__use--wide" : "play__use"}>{render(values, set)}</div>;
  const controls = controlsOf(name);
  const fixed = fixedOf(name);
  const hint = note?.(values);

  return (
    <div className="play">
      <p className="play__meta">Playground{level && ` · Level: ${level.slice(0, -1)}`}</p>
      <div className="play__top">
        {/* A real component, so it can be hovered, focused and pressed. */}
        <section aria-label="Live example">
          {surface ? (
            <ThemeScope theme={surface} className={cx("play__stage", wide && "play__stage--wide")}>{stage}</ThemeScope>
          ) : (
            <div className={cx("play__stage", wide && "play__stage--wide")}>{stage}</div>
          )}
        </section>
        {hint && <p className="play__meta">{hint}</p>}
      </div>

      <div className="play__head">
        <h3 className="play__h3">Properties</h3>
        <Button variant="ghost" size="sm" iconStart={RotateCcw} onClick={() => { setValues(startOf(name)); setCopied(""); setRun((r) => r + 1); }}>
          Reset
        </Button>
      </div>
      {!controls.length && <p className="play__meta">Nothing to adjust: it always looks like this.</p>}
      <div className="play__controls">
        {controls.map((c) =>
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

      {fixed.length > 0 && (
        <p className="play__meta">Not adjustable here: {fixed.map(([prop, why]) => `${prop} (${why})`).join(", ")}.</p>
      )}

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
