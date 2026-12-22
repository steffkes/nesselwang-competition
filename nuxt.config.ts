import { existsSync } from "node:fs";
import { event } from "./event.js";

// Liegt der Layer lokal in layers/, lädt Nuxt ihn von selbst. Dann nicht
// zusätzlich von GitHub holen, sonst ist alles doppelt registriert.
const devLayer = existsSync(
  new URL("./layers/competitions-layer", import.meta.url),
);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  features: {
    inlineStyles: false,
  },
  // install: Nuxt installiert die Abhängigkeiten des Layers (z. B. uqr)
  extends: devLayer
    ? []
    : [
        [
          "github:steffkes/competitions-layer#competitions-template",
          { install: true },
        ],
      ],
  modules: ["@nuxtjs/plausible", "nuxt-swiper"],
  plausible: {
    domain: new URL(event.url).hostname.replace(/^www\./, ""),
  },
});
