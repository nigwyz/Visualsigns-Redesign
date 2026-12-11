import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          src: ".htaccess",
          dest: ".",
        },
        {
          src: "robots.txt",
          dest: ".",
        },
        {
          src: "sitemap.xml",
          dest: ".",
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    proxy: {
      // The placement test and (later) the rest of the site call the local API
      // through the same origin, avoiding CORS in development.
      "/api": {
        target:
          globalThis.process?.env?.VITE_DEV_API_TARGET || "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/uploads": {
        target:
          globalThis.process?.env?.VITE_DEV_API_TARGET || "http://127.0.0.1:5001",
        changeOrigin: true,
      },
    },
  },
  base: "/",
});
