import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      // axe runs over the whole catalog, which takes about 2 s here and over 5 s on a CI runner. Leave room, or
      // the first timeout makes every later axe test fail with "Axe is already running".
      testTimeout: 30_000,
      // Only tokens.css is read, by the tokens page test, which compares names against it.
      css: { include: [/tokens\.css/] },
    },
  }),
);
