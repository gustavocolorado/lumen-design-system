// The library: sheets stay in step with the code, and people find components by their own words.
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { platformsOf, webComponents } from "../src/library/availability";
import { ComponentLibrary } from "../src/library/ComponentLibrary";
import styles from "../src/library/ComponentLibrary.css?raw";
import { iconGroups } from "../src/library/icons";
import { previews } from "../src/library/previews";
import { search } from "../src/library/search";
import { internal, sheets } from "../src/library/sheets";
import { usages } from "../src/library/usages";

afterEach(cleanup);

const first = (query: string) => search(sheets, query)[0]?.sheet.name;

describe("component sheets", () => {
  it("every component has a sheet unless it is an internal wrapper, and nothing points at a missing component", () => {
    const listed = [...sheets.map((s) => s.name), ...internal];
    expect([...listed].sort()).toEqual([...webComponents.keys()].sort());
  });
  it("only these are missing in Figma, and each one says why", () => {
    const missing = sheets.filter((s) => !platformsOf(s.name).includes("figma"));
    expect(missing.map((s) => s.name).sort()).toEqual(["Accordion", "Dialog", "Icon", "LumenMark"]);
    expect(missing.every((s) => s.figmaNote)).toBe(true);
  });
  it("every sheet has a preview and at least one use in context", () => {
    const names = sheets.map((s) => s.name).sort();
    expect(Object.keys(previews).sort()).toEqual(names);
    expect(Object.keys(usages).sort()).toEqual(names);
    expect(Object.values(usages).every((list) => list.length > 0)).toBe(true);
  });
  it("every preview and use draws without errors, such as a list item outside a list", () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    for (const sheet of sheets) {
      // Inside a list item, as in the library, so invalid nesting shows up.
      render(<ul><li>{previews[sheet.name].node}</li></ul>);
      for (const use of usages[sheet.name]) render(<ul><li>{use.node}</li></ul>);
      cleanup();
    }
    const messages = errors.mock.calls.map((call) => call.join(" "));
    errors.mockRestore();
    expect(messages).toEqual([]);
  });
  it("lists every icon the product uses, with its use", () => {
    const code = import.meta.glob<string>("../src/{components,pages,templates}/**/*.{ts,tsx}", { query: "?raw", import: "default", eager: true });
    // Two icons have a second name in Lucide.
    const other: Record<string, string> = { TriangleAlert: "AlertTriangle", CircleCheck: "CheckCircle2" };
    const used = Object.values(code).flatMap((text) =>
      [...text.matchAll(/import \{([^}]+)\} from "lucide-react"/g)]
        .flatMap((m) => m[1].split(","))
        .map((n) => n.trim())
        .filter((n) => n && n !== "LucideIcon" && !n.startsWith("type ")),
    );
    expect(used.length).toBeGreaterThan(30);
    const listed = new Set(iconGroups.flatMap((g) => g.icons.map((i) => i.name)));
    expect([...new Set(used.map((n) => other[n] ?? n))].filter((n) => !listed.has(n))).toEqual([]);
  });
  it("reads iOS availability from the native files", () => {
    expect(platformsOf("Tag")).toEqual(["web", "figma", "ios"]);
    expect(platformsOf("Toast")).toEqual(["web", "figma"]);
  });
});

describe("search", () => {
  it.each([
    ["chip", "Tag"],
    ["etiqueta", "Tag"],
    ["snackbar", "Toast"],
    ["pestañas", "Tabs"],
    ["pestanas", "Tabs"],
    ["avisar que algo falló", "Alert"],
    ["encender o apagar", "Switch"],
    ["aceptar los términos", "CheckboxField"],
    ["segmented control", "SegmentedControl"],
    ["toggle", "Toggle"],
  ])("“%s” finds %s first", (query, name) => {
    expect(first(query)).toBe(name);
  });
  it("says why a result came up", () => {
    expect(search(sheets, "chip")[0].reason).toBe("Also called “chip”");
  });
  it("forgives a typing mistake and marks it as a guess", () => {
    const [match] = search(sheets, "snakbar");
    expect(match.sheet.name).toBe("Toast");
    expect(match.approximate).toBe(true);
  });
  it("drops guesses when something matches for sure", () => {
    expect(search(sheets, "casilla").map((m) => m.sheet.name)).toEqual(["Checkbox", "CheckboxField"]);
  });
  it.each(["datos", "data", "números", "métricas", "kpi", "dashboard"])("“%s” brings the data components, StatCard first", (query) => {
    const found = search(sheets, query);
    expect(found.slice(0, 4).map((m) => m.sheet.name)).toEqual(["StatCard", "Count", "BarChart", "Table"]);
    expect(found[0].reason).toBe(`Related to “${query}”`);
  });
  it("puts the component called exactly that before the rest", () => {
    expect(first("gráfica")).toBe("BarChart");
    expect(first("tabla")).toBe("Table");
    expect(first("pendientes")).toBe("TaskList");
  });
  it.each(["formulario", "capturar datos", "form"])("“%s” brings the form components, Field first", (query) => {
    expect(search(sheets, query).slice(0, 4).map((m) => m.sheet.name)).toEqual(["Field", "Input", "Select", "CurrencyInput"]);
  });
  it.each([
    ["button", "Button"],
    ["botón", "Button"],
    ["dropdown", "Select"],
    ["subir archivo", "FileUpload"],
    ["monto", "CurrencyInput"],
    ["input", "Input"],
  ])("“%s” finds %s first", (query, name) => {
    expect(first(query)).toBe(name);
  });
  it.each(["btn", "botón", "botones", "button", "buttons", "BTN"])("“%s” brings every component that is a kind of button, Button first", (query) => {
    const found = search(sheets, query).map((m) => m.sheet.name);
    expect(found[0]).toBe("Button");
    expect([...found].sort()).toEqual(["Button", "IconButton", "Radio", "RadioField", "SegmentedControl", "Switch"]);
  });
  it("understands the abbreviation next to another word", () => {
    expect(first("icon btn")).toBe("IconButton");
  });
  it("returns nothing for words that match nothing", () => {
    expect(search(sheets, "zzzzqqq")).toEqual([]);
  });
});

describe("ComponentLibrary", () => {
  const names = () => screen.queryAllByRole("article").map((a) => a.getAttribute("aria-label"));
  const type = (value: string) => fireEvent.change(screen.getByRole("searchbox", { name: "Search components" }), { target: { value } });

  it("lists every sheet, then narrows by search and filters", () => {
    render(<ComponentLibrary />);
    expect(names()).toHaveLength(sheets.length);
    type("chip");
    expect(names()[0]).toBe("Tag");
    type("");
    fireEvent.change(screen.getByRole("combobox", { name: "Purpose" }), { target: { value: "navigation" } });
    const navigation = sheets.filter((x) => x.purposes.includes("navigation")).map((x) => x.name);
    expect(names()).toEqual(navigation);
    fireEvent.change(screen.getByRole("combobox", { name: "Available in" }), { target: { value: "ios" } });
    expect(names()).toEqual(navigation.filter((n) => platformsOf(n).includes("ios")));
    type("zzzzqqq");
    expect(names()).toEqual([]);
    expect(screen.getByRole("status").textContent).toContain("Nothing matches");
  });
  const open = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

  it("shows only a preview and the name until a card is opened", () => {
    render(<ComponentLibrary />);
    const card = screen.getByRole("article", { name: "Switch" });
    expect(card.querySelector("[inert]")?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.queryAllByRole("switch")).toEqual([]);
  });
  it("no library style reaches inside a component it is showing", () => {
    const selectors = [...styles.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]+\{/g, "").matchAll(/([^{}]+)\{/g)]
      .flatMap((m) => m[1].split(/,(?![^(]*\))/))
      .map((x) => x.trim())
      .filter((x) => x.startsWith(".") && !/:(hover|focus|after)/.test(x))
      // These size the component's root on purpose.
      .filter((x) => !/^\.lib__(use|preview--\w+) > /.test(x) && x !== ".lib__nav .side-nav");
    // An empty stylesheet would make this pass for nothing.
    expect(selectors.length).toBeGreaterThan(30);
    const leaks = new Set<string>();
    render(<ComponentLibrary />);
    for (const sheet of sheets) {
      open(sheet.name);
      const dialog = screen.getByRole("dialog", { name: sheet.name });
      for (const stage of dialog.querySelectorAll(".lib__use")) {
        for (const el of stage.querySelectorAll("*")) {
          if (/(^|\s)lib__/.test(el.getAttribute("class") ?? "")) continue;
          for (const selector of selectors) if (el.matches(selector)) leaks.add(`${selector} reaches ${sheet.name}`);
        }
      }
      fireEvent.click(within(dialog).getAllByRole("button", { name: "Close", hidden: true })[0]);
    }
    expect([...leaks]).toEqual([]);
  }, 30000);
  it("shows every icon and its use in the Icon dialog", () => {
    render(<ComponentLibrary />);
    open("Icon");
    const dialog = screen.getByRole("dialog", { name: "Icon" });
    expect(dialog.querySelectorAll(".lib__icon-use")).toHaveLength(iconGroups.flatMap((g) => g.icons).length);
    expect(dialog.textContent).toContain("Notifications. A red dot means there are new ones.");
  });
  it("opens a dialog with the uses and the long information closed", () => {
    render(<ComponentLibrary />);
    open("Alert");
    const dialog = screen.getByRole("dialog", { name: "Alert" });
    expect(dialog.textContent).toContain("In the product: Pay invoice, review");
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Close");
    expect([...dialog.querySelectorAll("details")].every((d) => !d.open)).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("offers list or grid only when there is more than one use, and keeps the choice", () => {
    render(<ComponentLibrary />);
    open("Switch");
    expect(screen.queryByRole("radio", { name: "Grid" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    open("Tag");
    fireEvent.click(screen.getByRole("radio", { name: "Grid" }));
    expect(screen.getByRole("dialog").querySelector(".lib__usages--grid")).toBeTruthy();
  });
  it("shows the playground as not available yet", () => {
    render(<ComponentLibrary />);
    open("Tag");
    expect(screen.getByRole("button", { name: "Playground, coming soon" }).getAttribute("aria-disabled")).toBe("true");
  });
  it("moves to a component it is confused with, without leaving the dialog", () => {
    render(<ComponentLibrary />);
    open("Toast");
    // jsdom has no inert background, so look inside the dialog.
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Alert", hidden: true }));
    expect(screen.getByRole("dialog", { name: "Alert" })).toBeTruthy();
  });
});
