import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const pages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  plugins: [react()],
  base: pages ? "/Visualsigns-Redesign/" : "/",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    proxy: {
      "/api": {
        target: process.env.VITE_DEV_API_TARGET || "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/uploads": {
        target: process.env.VITE_DEV_API_TARGET || "http://127.0.0.1:5001",
        changeOrigin: true,
      },
    },
  },
});
