// The compact side navigation is a disclosure: closed by default, and it never leaves focus behind an open menu.
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Home } from "lucide-react";
import { afterEach, describe, expect, it } from "vitest";
import { SideNav } from "../src/components/organisms";

afterEach(cleanup);

const nav = (
  <>
    <SideNav breakpoint="mobile" company="Grupo Andino" companyMeta="México · MXN" items={[{ label: "Inicio", icon: Home, href: "#/home", active: true }]} />
    <button type="button">Fuera</button>
  </>
);
const toggle = () => screen.getByRole("button", { name: "Menú" });
const expanded = () => toggle().getAttribute("aria-expanded");

describe("SideNav, mobile", () => {
  it("starts closed, with the links out of reach", () => {
    render(nav);
    expect(expanded()).toBe("false");
    expect(screen.queryByRole("link", { name: "Inicio" })).toBeNull();
  });
  it("opens from the button and closes on Escape, giving the focus back", () => {
    render(nav);
    fireEvent.click(toggle());
    const link = screen.getByRole("link", { name: "Inicio" });
    link.focus();
    fireEvent.keyDown(link, { key: "Escape" });
    expect(expanded()).toBe("false");
    expect(document.activeElement).toBe(toggle());
  });
  it("closes on following a link", () => {
    render(nav);
    fireEvent.click(toggle());
    fireEvent.click(screen.getByRole("link", { name: "Inicio" }));
    expect(expanded()).toBe("false");
  });
  it("closes when focus leaves the navigation", () => {
    render(nav);
    toggle().focus();
    fireEvent.click(toggle());
    act(() => screen.getByRole("button", { name: "Fuera" }).focus());
    expect(expanded()).toBe("false");
  });
});
