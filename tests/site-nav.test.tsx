// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { Palette } from "lucide-react";
import { afterEach, describe, expect, it } from "vitest";
import { NavItem } from "../src/components/molecules";
import { App } from "../src/App";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("collapsed NavItem", () => {
  it("keeps the name of the destination", () => {
    render(<NavItem label="Tokens" icon={Palette} href="#/tokens" collapsed />);
    expect(screen.getByRole("link", { name: "Tokens" })).toHaveProperty("title", "Tokens");
  });
});

describe("project menu", () => {
  // jsdom has no matchMedia, so this is the tight layout: collapsed, opening over the screen.
  it("groups the pages from Before and after on as DS Validations", () => {
    render(<App />);
    const group = screen.getByRole("group", { name: "DS Validations" });
    expect(within(group).getAllByRole("link").map((a) => a.textContent)).toEqual(["Before and after", "Home", "Pay invoice", "Scan flows", "Mobile iOS"]);
  });

  it("opens, and closes with Escape giving focus back to its button", () => {
    render(<App />);
    const pages = screen.getByRole("navigation", { name: "Project pages" });
    expect(within(pages).getAllByRole("link")).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: "Expand menu" }));
    const collapse = screen.getByRole("button", { name: "Collapse menu" });
    fireEvent.keyDown(collapse, { key: "Escape" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Expand menu" }));
  });
});
