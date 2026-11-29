import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      // Only tokens.css is read, by the tokens page test, which compares names against it.
      css: { include: [/tokens\.css/] },
    },
  }),
);
