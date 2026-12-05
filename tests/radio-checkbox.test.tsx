// Radio and Checkbox are bare atoms on native inputs: role, checked state, keyboard and indeterminate come from the browser.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Checkbox, Radio } from "../src/components/atoms";

afterEach(cleanup);

describe("Radio", () => {
  it("is a radio named by its label, with the checked state", () => {
    render(<Radio aria-label="Opción A" checked onChange={() => {}} />);
    expect(screen.getByRole("radio", { name: "Opción A" })).toHaveProperty("checked", true);
  });
  it("is unchecked by default and a click selects it", () => {
    const onChange = vi.fn();
    render(<Radio aria-label="Opción A" onChange={onChange} />);
    const r = screen.getByRole("radio", { name: "Opción A" });
    expect(r).toHaveProperty("checked", false);
    fireEvent.click(r);
    expect(onChange).toHaveBeenCalledOnce();
  });
  it("radios with the same name form one group: checking one unchecks the other (what the arrow keys rely on)", () => {
    render(<><Radio name="g" aria-label="Uno" defaultChecked /><Radio name="g" aria-label="Dos" /></>);
    fireEvent.click(screen.getByRole("radio", { name: "Dos" }));
    expect(screen.getByRole("radio", { name: "Uno" })).toHaveProperty("checked", false);
    expect(screen.getByRole("radio", { name: "Dos" })).toHaveProperty("checked", true);
  });
  it("disabled is exposed to assistive technology", () => {
    render(<Radio aria-label="Opción A" disabled />);
    expect(screen.getByRole("radio", { name: "Opción A" })).toHaveProperty("disabled", true);
  });
});

describe("Checkbox", () => {
  it("is a checkbox named by its label, with the checked state", () => {
    render(<Checkbox aria-label="Acepto" checked onChange={() => {}} />);
    expect(screen.getByRole("checkbox", { name: "Acepto" })).toHaveProperty("checked", true);
  });
  it("is a native, focusable input and a click toggles it (Space does the same in the browser)", () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="Acepto" onChange={onChange} />);
    const c = screen.getByRole("checkbox", { name: "Acepto" }) as HTMLInputElement;
    expect(c.tabIndex).toBe(0);
    fireEvent.click(c);
    expect(onChange).toHaveBeenCalledOnce();
  });
  it("indeterminate is set on the element and drops when it clears", () => {
    const { rerender } = render(<Checkbox aria-label="Todas" indeterminate onChange={() => {}} />);
    const c = screen.getByRole("checkbox", { name: "Todas" }) as HTMLInputElement;
    expect(c.indeterminate).toBe(true);
    rerender(<Checkbox aria-label="Todas" onChange={() => {}} />);
    expect(c.indeterminate).toBe(false);
  });
  it("forwards its ref to the input", () => {
    let el: HTMLInputElement | null = null;
    render(<Checkbox aria-label="Acepto" ref={(e) => { el = e; }} onChange={() => {}} />);
    expect(el).toBeInstanceOf(HTMLInputElement);
  });
});
