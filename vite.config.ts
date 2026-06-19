import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "./", // important so file:// paths work
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  plugins: [
    react(),
    viteSingleFile(), // inlines JS, CSS, assets into index.html
    tailwindcss(),
  ],
  build: {
    target: "es2018",
    cssCodeSplit: false, // all CSS inlined into HTML
    assetsInlineLimit: 100_000_000, // inline even large images/fonts as data: URIs
    rollupOptions: {
      output: {
        inlineDynamicImports: true, // bundle all JS into one file
      },
    },
  },
});
