// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://capebaldie.github.io",
  base: "/moss-factory",
  vite: {
    plugins: [tailwindcss()],
  },
});
