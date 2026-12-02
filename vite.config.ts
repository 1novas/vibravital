import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Cambia "/nombre-del-repo/" por el nombre real de tu repositorio en GitHub.
const REPO_BASE = "/vibravital/";

export default defineConfig({
  base: REPO_BASE,
  css: { transformer: "lightningcss" },
  resolve: {
    alias: { "@": path.resolve(process.cwd(), "src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Genera HTML estático en tiempo de compilación y sigue enlaces encontrados.
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
      // Si el build falla por alguna ruta estática concreta, puedes poner failOnError: false.
    }),
    viteReact(),
  ],
  server: {
    host: "::",
    port: 8080,
  },
});