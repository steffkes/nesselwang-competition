// Was der Fire Trail anders macht als die Defaults im Competitions-Layer
// (layers/competitions-layer/app.config.ts bzw. github:steffkes/competitions-layer).
// Navigation, Bild und Partner unterscheiden sich je Ort und stehen in layouts/<ort>.vue.
export default defineAppConfig({
  competition: {
    hero: {
      logo: "/fire-trail-allgaeu-logo-white.svg",
      // bewusst ohne Verlauf, gilt für beide Orte
      verlauf: { mobil: false, desktop: false },
      tabs: [
        { label: "Immenstadt", to: "/immenstadt" },
        { label: "Nesselwang", to: "/nesselwang" },
      ],
    },
  },
});
