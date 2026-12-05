// Segment and Tab atoms, and the molecules that use them: roles, names and selection stay as before.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Segment, Tab } from "../src/components/atoms";
import { SegmentedControl, Tabs } from "../src/components/molecules";

afterEach(cleanup);

describe("Segment", () => {
  it("shows its state as a class and keeps the dot out of the accessibility tree", () => {
    const { container } = render(<Segment label="Todas" state="selected" dot="success" />);
    expect(container.querySelector(".segment--selected")).not.toBeNull();
    expect(container.querySelector(".segment__dot")?.getAttribute("aria-hidden")).toBe("true");
  });
});

describe("SegmentedControl", () => {
  it("is a radio group where the checked option is the value, and a click changes it", () => {
    const onChange = vi.fn();
    render(<SegmentedControl legend="Vista" value="a" onChange={onChange} segments={[{ value: "a", label: "Todas" }, { value: "b", label: "Pendientes" }]} />);
    expect(screen.getByRole("radio", { name: "Todas" })).toHaveProperty("checked", true);
    fireEvent.click(screen.getByRole("radio", { name: "Pendientes" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
});

describe("Tab and Tabs", () => {
  it("a tab is role tab with aria-selected", () => {
    render(<div role="tablist" aria-label="Ejemplo"><Tab label="Pendientes" selected /></div>);
    expect(screen.getByRole("tab", { name: "Pendientes" }).getAttribute("aria-selected")).toBe("true");
  });
  it("arrow keys move the selection between tabs", () => {
    const onChange = vi.fn();
    render(<Tabs label="Caso" items={[{ id: "a", label: "Uno" }, { id: "b", label: "Dos" }]} value="a" onChange={onChange} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "Uno" }), { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("b");
  });
});
