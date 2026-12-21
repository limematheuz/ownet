import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.ownet.es",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "ca", "fr", "en", "de"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes("/admin/"),
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es-ES",
          ca: "ca-ES",
          fr: "fr-FR",
          en: "en-US",
          de: "de-DE",
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
