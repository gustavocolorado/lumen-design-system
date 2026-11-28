import { useEffect, useState } from "react";
import { Catalog } from "./catalog/Catalog";
import { ToastProvider } from "./components/molecules";
import { TokenPreview } from "./TokenPreview";

type Theme = "system" | "light" | "dark";
type Route = "components" | "tokens";

// Hash routes that start with "#/" are pages; plain anchors (#atoms) stay on the current page.
const readRoute = (): Route => (window.location.hash.startsWith("#/tokens") ? "tokens" : "components");

export function App() {
  const [theme, setTheme] = useState<Theme>("system");
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <ToastProvider>
      <div className="dev-bar">
        <nav aria-label="Páginas del proyecto" className="dev-bar__nav">
          <a href="#/components" aria-current={route === "components" ? "page" : undefined}>
            Componentes
          </a>
          <a href="#/tokens" aria-current={route === "tokens" ? "page" : undefined}>
            Tokens
          </a>
        </nav>
        <label className="dev-bar__theme">
          Tema
          <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            <option value="system">Sistema</option>
            <option value="light">Claro</option>
            <option value="dark">Oscuro</option>
          </select>
        </label>
      </div>
      <main>
        {route === "components" && <Catalog />}
        {route === "tokens" && (
          <div className="app">
            <h1 className="app-title">Prism tokens</h1>
            <TokenPreview />
          </div>
        )}
      </main>
    </ToastProvider>
  );
}
