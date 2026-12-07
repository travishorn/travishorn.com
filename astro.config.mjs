import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import netlify from "@astrojs/netlify";
import { redirectMapping } from "./src/redirects.js";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  site: "https://travishorn.com",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],

  build: {
    inlineStylesheets: "always",
  },

  markdown: {
    shikiConfig: {
      theme: "github-dark-high-contrast",
    },
  },

  redirects: redirectMapping,

  adapter: netlify(),
});
