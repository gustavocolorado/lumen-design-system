import { useEffect, useState } from "react";
import { TokenPreview } from "./TokenPreview";

type Theme = "system" | "light" | "dark";

export function App() {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <main className="app">
      <header className="app-header">
        <h1 className="app-title">Prism tokens</h1>
        <label>
          Tema{" "}
          <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            <option value="system">Sistema</option>
            <option value="light">Claro</option>
            <option value="dark">Oscuro</option>
          </select>
        </label>
      </header>
      <TokenPreview />
    </main>
  );
}
