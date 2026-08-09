import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// GitHub Pages project site: https://nphueklieng.github.io/cybersecurity-portfolio/
const base =
  process.env.GITHUB_ACTIONS === "true" || process.env.NODE_ENV === "production"
    ? "/cybersecurity-portfolio/"
    : "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
