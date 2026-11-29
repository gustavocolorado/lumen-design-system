// The tokens page repeats the naming rules of the two build scripts, so check it against their output.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";
import { TokensPage } from "../src/tokens/TokensPage";
import { handWrittenColors, iosNotes, rows } from "../src/tokens/model";
import css from "../src/styles/tokens.css?raw";
import swift from "../native/ios/PrismTokens.swift?raw";

afterEach(cleanup);

describe("token model", () => {
  it("only shows web variables the build writes", () => {
    expect(rows.filter((r) => r.web && !css.includes(`${r.web}:`)).map((r) => r.web)).toEqual([]);
  });

  it("only shows Swift names the build writes", () => {
    const missing = rows.filter((r) => {
      if (!r.swift) return false;
      const [, group, name] = r.swift.split(".");
      const body = swift.slice(swift.indexOf(`enum ${group} {`));
      return !new RegExp(`static (let|func) ${name}\\b`).test(body.slice(0, body.indexOf("\n    }")));
    });
    expect(missing.map((r) => r.swift)).toEqual([]);
  });

  it("marks every token the notes exclude", () => {
    const excluded = iosNotes.notExported.map(([id]) => id).filter((id) => /^(color|shadow)\./.test(id));
    expect(excluded.filter((id) => rows.find((r) => r.id === id)?.ios !== "not-exported")).toEqual([]);
  });
});

describe("hand-written colors", () => {
  it("matches the figure documented in native/ios/tokens.md", () => {
    expect(handWrittenColors).toBe(43);
  });
});

describe("tokens page", () => {
  for (const view of ["Semantic", "Primitives", "iOS differences", "Governance"]) {
    it(`${view} has no axe violations`, async () => {
      const { container } = render(
        <main>
          <TokensPage />
        </main>,
      );
      fireEvent.click(screen.getByRole("radio", { name: view }));
      const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
      expect(result.violations.map((v) => `${v.id}: ${v.nodes[0].target}`)).toEqual([]);
    }, 60000);
  }

  it("filters by search and says when nothing matches", () => {
    render(<TokensPage />);
    const search = screen.getByRole("searchbox", { name: /search/i });
    fireEvent.change(search, { target: { value: "fg.link" } });
    expect(screen.getByRole("status").textContent).toBe("1 token");
    fireEvent.change(search, { target: { value: "zzz" } });
    expect(screen.getByRole("status").textContent).toContain("No tokens match");
  });
});
