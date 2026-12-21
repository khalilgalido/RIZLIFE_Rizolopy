import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Builds the original Phaser game to dist/legacy.html. Runs after the main build, so it must not
// empty dist/ or copy public/ again.
export default defineConfig({
  base: "./",
  plugins: [viteSingleFile()],
  build: {
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 4000,
    emptyOutDir: false,
    copyPublicDir: false,
    rollupOptions: { input: "legacy.html" },
  },
});
