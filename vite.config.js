import { defineConfig } from "vitest/config";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build` makes two self-contained pages, one after the other:
//   dist/index.html   Rizalopoly, the React app (this config)
//   dist/legacy.html  Rizolopy, the original Phaser game (vite.legacy.config.js)
// They work on GitHub Pages and also when opened straight from a folder by double-clicking.
// The single-file plugin allows one page per build, which is why there are two configs.
export default defineConfig({
  base: "./",
  plugins: [viteSingleFile()],
  build: { assetsInlineLimit: 100000000, chunkSizeWarningLimit: 4000 },
  test: { include: ["src/**/*.test.ts", "src/**/*.test.tsx"], environment: "node" },
});
