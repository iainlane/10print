import path from "node:path";

import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const src = path.resolve(import.meta.dirname, "./src");

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  resolve: {
    alias: {
      "@": src,
    },
  },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          input: {
            demo: path.resolve(import.meta.dirname, "demo.html"),
            main: path.resolve(import.meta.dirname, "index.html"),
          },
        },
      },
    },
  },
  build: {
    sourcemap: true,
  },
});
