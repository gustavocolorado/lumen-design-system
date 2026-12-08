// MultiSelect: several choices in the space of one field, with the keyboard.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { MultiSelect } from "../src/components/molecules";

afterEach(cleanup);

const options = [{ value: "a", label: "Por pagar" }, { value: "b", label: "Vencidas" }];

function Filter() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <>
      <MultiSelect label="Estatus" emptyText="Todos" options={options} value={value} onChange={setValue} />
      <button type="button">Fuera</button>
    </>
  );
}

const trigger = () => screen.getByRole("button", { name: /^Estatus:/ });

describe("MultiSelect", () => {
  it("opens a labelled group, keeps it open while choosing and says what is chosen", () => {
    render(<Filter />);
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger());
    expect(screen.getByRole("group", { name: "Estatus" })).toBeTruthy();
    // Chosen in the other order: the list's order wins.
    fireEvent.click(screen.getByRole("checkbox", { name: "Vencidas" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Por pagar" }));
    expect(trigger().getAttribute("aria-label")).toBe("Estatus: Por pagar, Vencidas");
    expect(trigger().textContent).toBe("Por pagar +1");
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
  });
  it("closes with Escape and returns to the button", () => {
    render(<Filter />);
    fireEvent.click(trigger());
    const box = screen.getByRole("checkbox", { name: "Por pagar" });
    box.focus();
    fireEvent.keyDown(box, { key: "Escape" });
    expect(screen.queryByRole("group")).toBeNull();
    expect(document.activeElement).toBe(trigger());
  });
  it("closes when the pointer or the focus goes elsewhere", () => {
    render(<Filter />);
    fireEvent.click(trigger());
    fireEvent.pointerDown(screen.getByRole("button", { name: "Fuera" }));
    expect(screen.queryByRole("group")).toBeNull();
    fireEvent.click(trigger());
    fireEvent.focusIn(screen.getByRole("button", { name: "Fuera" }));
    expect(screen.queryByRole("group")).toBeNull();
  });
  it("removes every choice and leaves the focus on the button", () => {
    render(<Filter />);
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole("checkbox", { name: "Por pagar" }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar selección" }));
    expect(trigger().textContent).toBe("Todos");
    expect(document.activeElement).toBe(trigger());
  });
});
