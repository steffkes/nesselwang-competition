<!-- Gerüst der Ortsseiten: CompetitionsLayout aus dem Layer, dazu das, was bei allen
     Orten gleich ist (Navigation, Seitentitel, Footer-Name). Verwendet in layouts/<ort>.vue.
     Props: event (aus event-<ort>.js), ort (Name im Seitentitel), pfad ("/nesselwang"),
     bild + bildPosition (Bild-Spalte), button ({ to, label }, rechts in der Navigation)
     Slots: default (Seiteninhalt), partners -->
<script setup>
const props = defineProps({
  event: { type: Object, required: true },
  ort: { type: String, required: true },
  pfad: { type: String, required: true },
  bild: { type: String, required: true },
  bildPosition: { type: String, default: "50% 50%" },
  button: { type: Object, default: null },
});

const { event: serie } = await useGenericEvent();

const navigation = [
  { to: props.pfad, label: "Startseite" },
  {
    label: "Wettkampf",
    children: [
      { to: `${props.pfad}/wettkampf/zeitplan`, label: "Zeitplan" },
      { to: `${props.pfad}/wettkampf/tickets`, label: "Tickets" },
      { to: `${props.pfad}/wettkampf/bestzeiten`, label: "Bestzeiten" },
      { to: `${props.pfad}/wettkampf/regeln`, label: "Regeln" },
      { to: `${props.pfad}/wettkampf/strecke`, label: "Strecke" },
      { to: `${props.pfad}/wettkampf/impressionen`, label: "Impressionen" },
    ],
  },
  {
    label: "Teilnehmende",
    children: [
      { to: `${props.pfad}/teilnehmende/anfahrt`, label: "Anfahrt" },
      { to: `${props.pfad}/teilnehmende/unterkunft`, label: "Unterkunft" },
      {
        to: `${props.pfad}/teilnehmende/ausflugsziele`,
        label: "Ausflugsziele",
      },
    ],
  },
];

// Datums-Sticker nur mit genauem Tag: aus "2027-05" würde sonst der 1. Mai
const heroEvent = computed(() =>
  props.event.startDate?.length >= 10
    ? props.event
    : { ...props.event, startDate: undefined },
);

// "$headline @ $ort | Fire Trail Allgäu", hat Vorrang vor dem Titel aus dem Layer
useHead(
  {
    titleTemplate: (pageTitle) =>
      [pageTitle ? `${pageTitle} @ ${props.ort}` : props.ort, serie.name].join(
        " | ",
      ),
    link: [{ rel: "manifest", href: "/site.webmanifest" }],
  },
  { tagPriority: "high" },
);
</script>

<template>
  <!-- origin: event.url enthält schon den Pfad des Orts, og:url hängt ihn selbst an -->
  <CompetitionsLayout
    :event="event"
    :origin="serie.url"
    :navigation="navigation"
  >
    <template #hero>
      <CompetitionsHero
        :event="heroEvent"
        :style="{
          '--hero-bild': `url(${bild})`,
          '--hero-position': bildPosition,
        }"
      />
    </template>

    <template v-if="button" #nav-end>
      <div class="navbar-item">
        <a :href="button.to" class="button is-success">{{ button.label }}</a>
      </div>
    </template>

    <slot />

    <template #partners>
      <slot name="partners" />
    </template>

    <template #footer>
      <CompetitionsFooter :event="event" :name="serie.name" />
    </template>
  </CompetitionsLayout>
</template>

<style scoped>
:deep(.hero-column .hero-image) {
  background-position: var(--hero-position);
}
</style>
