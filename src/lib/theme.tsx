import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "light" | "dark" | "system";

const KEY = "prism-theme";

/**
 * Starting theme: a theme pinned in the hash (?theme=dark, used by embeds) wins, then the viewer's
 * saved choice, then light. Light is the default on purpose: it's the product Lumen ships today.
 */
export function initialTheme(): Theme {
  const pinned = window.location.hash.match(/theme=(light|dark)/);
  if (pinned) return pinned[1] as Theme;
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch {
    // Storage blocked (private window, embeds): fall back to the default.
  }
  return "light";
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

/** The theme actually showing, resolving "system" against the OS setting. */
export function resolvedTheme(theme: Theme): "light" | "dark" {
  if (theme !== "system") return theme;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

type ThemeContextValue = { theme: Theme; setTheme: (t: Theme) => void };
const ThemeContext = createContext<ThemeContextValue>({ theme: "light", setTheme: () => {} });

export function ThemeProvider({ children, forced }: { children: ReactNode; forced?: Theme }) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  useEffect(() => applyTheme(forced ?? theme), [theme, forced]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    // A hash-pinned page (an embed) doesn't overwrite the viewer's saved choice.
    if (/theme=(light|dark)/.test(window.location.hash)) return;
    try {
      window.localStorage.setItem(KEY, t);
    } catch {
      // Not saved; the choice still applies for this visit.
    }
  };

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
