// Tabs draws status dots on all tabs or on none; ProgressMeter names its bar and reads the numbers.
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Tabs } from "../src/components/atoms";
import { ProgressMeter } from "../src/components/molecules";

afterEach(cleanup);

const items = [
  { id: "a", label: "Correcto", tone: "success" as const },
  { id: "b", label: "Dudoso", tone: "warning" as const },
  { id: "c", label: "Sin lectura" },
];

describe("Tabs status", () => {
  it("draws no dots by default, even when items carry a tone", () => {
    const { container } = render(<Tabs label="Caso" items={items} value="a" onChange={() => {}} />);
    expect(container.querySelectorAll(".tabs__dot")).toHaveLength(0);
  });
  it('draws a dot on every tab with status="dot"', () => {
    const { container } = render(<Tabs label="Caso" status="dot" items={items} value="a" onChange={() => {}} />);
    expect(container.querySelectorAll(".tabs__dot")).toHaveLength(3);
    expect(container.querySelectorAll(".tabs__dot--neutral")).toHaveLength(1);
  });
});

describe("ProgressMeter", () => {
  it("is a progressbar named by the label, with the numbers as its value text", () => {
    render(<ProgressMeter label="Facturas conciliadas" valueText="48 de 48" value={48} max={48} />);
    const bar = screen.getByRole("progressbar", { name: "Facturas conciliadas" });
    expect(bar.getAttribute("aria-valuetext")).toBe("48 de 48");
    expect(bar.getAttribute("aria-valuenow")).toBe("48");
  });
});
