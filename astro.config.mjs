// @ts-check
import { defineConfig } from "astro/config";
import sugarcube from "@sugarcube-sh/vite";
import netlify from "@astrojs/netlify";

// https://astro.build/config
export default defineConfig({
  site: "https://samcyoung.com/",
  // Images are resized on request by Netlify Image CDN instead of at build time.
  adapter: netlify({ imageCDN: true }),
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [sugarcube()],
  },
});
