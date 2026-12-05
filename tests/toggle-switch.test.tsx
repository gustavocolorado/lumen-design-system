// Toggle is the bare track and thumb; Switch (role switch) holds it with a label and keeps its behavior.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Toggle } from "../src/components/atoms";
import { Switch } from "../src/components/molecules";

afterEach(cleanup);

describe("Toggle", () => {
  it("is decoration: hidden from assistive technology, with the checked state as a class", () => {
    const { container } = render(<Toggle checked />);
    const el = container.querySelector(".toggle");
    expect(el?.getAttribute("aria-hidden")).toBe("true");
    expect(el?.classList.contains("toggle--checked")).toBe(true);
  });
});

describe("Switch", () => {
  it("is a switch named by its label, checked by aria-checked, with the state text for screen readers", () => {
    const onToggle = vi.fn();
    render(<Switch label="Reducir movimiento" checked stateText="Movimiento reducido" onToggle={onToggle} />);
    const sw = screen.getByRole("switch", { name: /Reducir movimiento/ });
    expect(sw.getAttribute("aria-checked")).toBe("true");
    expect(sw.textContent).toContain("Movimiento reducido");
    fireEvent.click(sw);
    expect(onToggle).toHaveBeenCalledOnce();
  });
  it("disabled blocks the toggle", () => {
    const onToggle = vi.fn();
    render(<Switch label="Tema" checked={false} disabled onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(onToggle).not.toHaveBeenCalled();
  });
});
