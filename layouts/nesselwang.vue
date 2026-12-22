<script setup>
const { event, location } = await useNesselwangEvent();

const logos = "/nesselwang/images/partner";
const partners = [
  {
    name: "Markt Nesselwang",
    logo: `${logos}/markt-nesselwang.svg`,
    class: "invert",
  },
  {
    name: "Alpspitzbahn Nesselwang",
    logo: `${logos}/alpspitzbahn-nesselwang.jpg`,
  },
  { name: "Sportheim Böck", logo: `${logos}/sportheim-boeck.png` },
  { name: "Bergwacht Nesselwang", logo: `${logos}/bergwacht-nesselwang.png` },
  { name: "Feuerwehr Nesselwang", logo: `${logos}/feuerwehr-nesselwang.png` },
  { name: "Explorer Hotels", logo: `${logos}/explorer-hotels.svg` },
  { name: "Schaeffler", logo: `${logos}/schaeffler.svg`, class: "reduced" },
  { name: "KASK", logo: `${logos}/kask.svg` },
];
</script>

<template>
  <OrtLayout
    :event="event"
    :ort="location"
    pfad="/nesselwang"
    bild="/nesselwang/images/hero.jpg"
    bild-position="40% 60%"
    :button="{
      to: '//my.raceresult.com/387452/results',
      label: 'Ergebnisse 2026',
    }"
  >
    <slot />

    <template #partners>
      <section class="section">
        <div class="container is-max-desktop">
          <h2 class="title is-4">Wir sagen Danke!</h2>
          <p class="subtitle is-6">
            Für die Unterstützung durch unsere Partner & Sponsoren
          </p>

          <PartnerGrid :partners="partners" />
        </div>
      </section>
    </template>
  </OrtLayout>
</template>

<style scoped>
/* Das Logo von Markt Nesselwang ist weiß und wird für hellen Grund umgekehrt (invert,
   PartnerGrid im Layer). Auf dunklem Grund bleibt es weiß, sonst Schwarz auf Schwarz. */
@media (prefers-color-scheme: dark) {
  :deep(.as-grid img.invert) {
    filter: none;
  }
}
</style>
