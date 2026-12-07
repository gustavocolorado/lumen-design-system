import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BarChart } from "../src/components/organisms";

afterEach(cleanup);

const data = [
  { label: "oct", fullLabel: "octubre 2026", value: 10 },
  { label: "nov", fullLabel: "noviembre 2026", value: 20 },
];

describe("BarChart readout (replaces the tooltip on a narrow chart)", () => {
  it("shows the current period and follows the arrow keys", () => {
    const { container } = render(<BarChart title="Gasto" data={data} activeIndex={1} format={(v) => `$${v}`} tooltip explore />);
    const readout = () => container.querySelector(".bar-chart__readout")?.textContent;
    expect(readout()).toBe("noviembre 2026$20");
    fireEvent.keyDown(screen.getByRole("group"), { key: "ArrowLeft" });
    expect(readout()).toBe("octubre 2026$10");
  });
});
