import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // The kit's data/ folder (invoices, OCR responses) is served as static files.
  publicDir: "data",
});
