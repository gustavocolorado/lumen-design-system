// Accessibility smoke test: renders the component catalog and runs axe-core on it.
// jsdom has no layout, so color contrast is checked by scripts/check-contrast.mjs instead;
// this catches structure: names, roles, labels, ids, ARIA, landmarks inside components.
import { Welcome } from "../src/pages/Welcome";
import { cleanup, render } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";

afterEach(cleanup);
import { Catalog } from "../src/catalog/Catalog";
import { ToastProvider } from "../src/components/molecules";
import { PayInvoice } from "../src/pages/PayInvoice";
import { FlowStage } from "../src/pages/FlowStage";

describe("component catalog", () => {
  it("has no axe violations", async () => {
    const { container } = render(
      <ToastProvider>
        <main>
          <Catalog />
        </main>
      </ToastProvider>,
    );
    const results = await axe.run(container, {
      iframes: false, // the PDF preview iframe has no document in jsdom
      rules: {
        "color-contrast": { enabled: false },
        // The catalog shows the same component in several states, and on light and dark surfaces, so identical
        // landmark names are expected here. In a real screen each landmark has its own name.
        "landmark-unique": { enabled: false },
      },
    });
    const report = results.violations.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`);
    expect(report).toEqual([]);
  });
});

describe("invoice flow pages", () => {
  // jsdom has no ResizeObserver; the stage only needs it for scaling.
  globalThis.ResizeObserver ??= class {
    observe() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;

  it.each([
    ["upload step", <PayInvoice key="pay" />],
    ["presentation stage", <FlowStage key="stage" />],
    ["welcome case study", <Welcome key="welcome" />],
  ])("%s has no axe violations", async (_name, page) => {
    const { container } = render(<ToastProvider>{page}</ToastProvider>);
    const results = await axe.run(container, { iframes: false, rules: { "color-contrast": { enabled: false } } });
    const report = results.violations.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`);
    expect(report).toEqual([]);
  });
});

describe("the check itself", () => {
  it("catches an icon button with no name", async () => {
    const { container } = render(
      <button type="button">
        <svg aria-hidden="true" />
      </button>,
    );
    const results = await axe.run(container, { iframes: false });
    expect(results.violations.map((v) => v.id)).toContain("button-name");
  });
});
