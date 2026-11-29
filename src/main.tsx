import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { applyTheme, initialTheme } from "./lib/theme";
import { initMotion } from "./lib/motion";
import "./styles/base.css";
import "./App.css";

// Apply the starting theme before the first paint: no flash of the wrong mode.
applyTheme(initialTheme());
// Restore the site's motion choice the same way.
initMotion();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
