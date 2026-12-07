// RadioField and CheckboxField add a visible label to the atoms: the label names, the description describes.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CheckboxField, RadioField } from "../src/components/molecules";

afterEach(cleanup);

const described = (el: HTMLElement) => document.getElementById(el.getAttribute("aria-describedby") ?? "")?.textContent;

describe("RadioField", () => {
  it("is named by its label alone, with the description as its description", () => {
    render(<RadioField label="Pago programado" description="Se envía en la fecha que elijas" />);
    const radio = screen.getByRole("radio", { name: "Pago programado" });
    expect(described(radio)).toBe("Se envía en la fecha que elijas");
  });
  it("clicking the text chooses it", () => {
    const onChange = vi.fn();
    render(<RadioField label="Pago único" onChange={onChange} />);
    fireEvent.click(screen.getByText("Pago único"));
    expect(onChange).toHaveBeenCalledOnce();
  });
});

describe("CheckboxField", () => {
  it("is named by its label and toggles when the text is clicked", () => {
    render(<CheckboxField label="Guardar proveedor" />);
    const box = screen.getByRole("checkbox", { name: "Guardar proveedor" }) as HTMLInputElement;
    expect(box.hasAttribute("aria-describedby")).toBe(false);
    fireEvent.click(screen.getByText("Guardar proveedor"));
    expect(box.checked).toBe(true);
  });
  it("passes mixed and disabled to the input", () => {
    render(<CheckboxField label="Todas las facturas" indeterminate disabled />);
    const box = screen.getByRole("checkbox", { name: "Todas las facturas" }) as HTMLInputElement;
    expect(box.indeterminate).toBe(true);
    expect(box.disabled).toBe(true);
  });
});
