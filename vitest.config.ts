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
      // Only these are read as text: tokens.css by the tokens page test, and the library's styles by the test that
      // checks they don't reach inside the components shown.
      css: { include: [/tokens\.css/, /ComponentLibrary\.css/] },
    },
  }),
);
