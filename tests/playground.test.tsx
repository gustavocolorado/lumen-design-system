// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";
import { ComponentLibrary } from "../src/library/ComponentLibrary";
import { Playground } from "../src/library/Playground";
import { controlsOf, fixedOf, playgrounds, startOf } from "../src/library/playground-config";
import { internal, sheets } from "../src/library/sheets";

afterEach(cleanup);

const code = () => screen.getByLabelText("Code of the example").textContent;

describe("playground", () => {
  it("exists for every component, and accounts for every property of its sheet", () => {
    expect(Object.keys(playgrounds).sort()).toEqual(sheets.map((s) => s.name).filter((n) => !internal.includes(n)).sort());
    for (const name of Object.keys(playgrounds)) {
      const props = sheets.find((s) => s.name === name)!.props.map((p) => p.name);
      expect([...controlsOf(name).map((c) => c.name), ...fixedOf(name).map(([prop]) => prop)].sort(), name).toEqual(props.sort());
    }
  });

  it.each(Object.keys(playgrounds))("%s survives every value of every control", (name) => {
    const { render: draw, code } = playgrounds[name];
    const start = startOf(name);
    const tries = [start];
    for (const control of controlsOf(name)) {
      const values = control.type === "options" ? control.options : control.type === "boolean" ? [true, false] : ["", "abc", "-1", "999999", 'a "<b>"'];
      for (const value of values) tries.push({ ...start, [control.name]: value });
    }
    const { rerender } = render(<div>{draw(start, () => {})}</div>);
    for (const values of tries) {
      rerender(<div>{draw(values, () => {})}</div>);
      expect(code(values), JSON.stringify(values)).not.toMatch(/undefined|NaN|\[object/);
    }
  });

  it("starts from the defaults, so the code only says what differs", () => {
    expect(playgrounds.Button.code(startOf("Button"))).toBe("<Button>Pagar factura</Button>");
    expect(playgrounds.Tag.code(startOf("Tag"))).toBe('<Tag status="success">Pagada</Tag>');
  });

  it("writes text that would break the code in braces", () => {
    expect(playgrounds.Button.code({ ...startOf("Button"), children: "a < b" })).toBe('<Button>{"a < b"}</Button>');
    expect(playgrounds.Alert.code({ ...startOf("Alert"), title: 'Dice "no"' })).toContain('title={"Dice \\"no\\""}');
  });

  it("changes the example and the code together, and resets", () => {
    render(<Playground name="Button" />);
    fireEvent.change(screen.getByRole("combobox", { name: "variant" }), { target: { value: "secondary" } });
    fireEvent.click(screen.getByRole("switch", { name: /iconStart/ }));
    const example = screen.getByRole("region", { name: "Live example" });
    expect(within(example).getByRole("button", { name: "Pagar factura" }).className).toContain("button--secondary");
    expect(code()).toBe('<Button variant="secondary" iconStart={Plus}>Pagar factura</Button>');
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(code()).toBe("<Button>Pagar factura</Button>");
  });

  it("doesn't announce the live example, only the code says live", () => {
    render(<Playground name="Alert" />);
    fireEvent.click(screen.getByRole("switch", { name: /live/ }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(code()).toContain("live");
  });

  it.each(Object.keys(playgrounds))("opens %s on its playground, with the rest one button away", (name) => {
    render(<ComponentLibrary />);
    fireEvent.click(screen.getByRole("button", { name, hidden: true }));
    const dialog = screen.getByRole("dialog", { name, hidden: true });
    expect(dialog.className).toContain("dialog--lg");
    expect(dialog.textContent).not.toContain("In context");
    fireEvent.click(within(dialog).getByRole("button", { name: "Uses and details", hidden: true }));
    expect(dialog.textContent).toContain("In context");
    expect(dialog.querySelector(".lib__side .lib__folds")).toBeTruthy();
  });

  it("keeps what was set when going to the uses and back", () => {
    render(<ComponentLibrary />);
    fireEvent.click(screen.getByRole("button", { name: "Button", hidden: true }));
    const dialog = screen.getByRole("dialog", { name: "Button", hidden: true });
    const variant = () => within(dialog).getByRole("combobox", { name: "variant", hidden: true }) as HTMLSelectElement;
    expect(dialog.textContent).not.toContain("In context");
    fireEvent.change(variant(), { target: { value: "ghost" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Uses and details", hidden: true }));
    expect(dialog.textContent).toContain("In context");
    fireEvent.click(within(dialog).getByRole("button", { name: "Playground", hidden: true }));
    expect(dialog.textContent).not.toContain("In context");
    expect(variant().value).toBe("ghost");
  });

  it.each(Object.keys(playgrounds))("%s has no axe violations", async (name) => {
    const { container } = render(<main><h1>x</h1><h2>x</h2><Playground name={name} /></main>);
    const results = await axe.run(container, {
      iframes: false,
      // The examples are whole components, some with their own page landmarks, shown inside this one.
      rules: { "color-contrast": { enabled: false }, "landmark-unique": { enabled: false }, "landmark-no-duplicate-banner": { enabled: false }, "landmark-banner-is-top-level": { enabled: false }, "landmark-complementary-is-top-level": { enabled: false }, "heading-order": { enabled: false } },
    });
    expect(results.violations.map((v) => `${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
});
