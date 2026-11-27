import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { readVersionName } from "./scripts/app-version";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Capacitor build — no singlefile, base "./" for file:// loading
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  define: {
    __APP_VERSION__: JSON.stringify(readVersionName(__dirname)),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "dist-cap",
    target: "es2020",
  },
});
