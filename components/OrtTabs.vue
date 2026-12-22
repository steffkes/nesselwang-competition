<!-- Umschalter zwischen den Orten, liegt auf der Bild-Spalte (Slot hero in OrtLayout).
     Mobil: Tabs am unteren Bildrand. Desktop: untereinander am rechten Bildrand unter dem Logo.
     Der Wechsel bleibt auf derselben Unterseite, wenn es sie am anderen Ort gibt,
     sonst geht es zur nächsthöheren (bestzeiten/2026 → bestzeiten).
     Props: aktiv (Pfad des aktuellen Orts, z. B. "/nesselwang") -->
<script setup>
const props = defineProps({
  aktiv: { type: String, required: true },
});

const orte = [
  { name: "Immenstadt", pfad: "/immenstadt" },
  { name: "Nesselwang", pfad: "/nesselwang" },
];

const route = useRoute();
const router = useRouter();
const gibtEs = (pfad) =>
  router.getRoutes().some((r) => r.path.replace(/\/$/, "") === pfad);

const ziel = (ort) => {
  const teile = route.path
    .replace(/\/$/, "")
    .slice(props.aktiv.length)
    .split("/");
  while (teile.length > 1) {
    const pfad = ort.pfad + teile.join("/");
    if (gibtEs(pfad)) return pfad;
    teile.pop();
  }
  return ort.pfad;
};
</script>

<template>
  <nav class="tabs is-boxed is-fullwidth ort-tabs" aria-label="Ort wechseln">
    <ul>
      <li
        v-for="ort in orte"
        :key="ort.pfad"
        :class="{ 'is-active': ort.pfad === aktiv }"
      >
        <NuxtLink
          :to="ort.pfad === aktiv ? ort.pfad : ziel(ort)"
          :aria-current="ort.pfad === aktiv ? 'true' : undefined"
          >{{ ort.name }}</NuxtLink
        >
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.ort-tabs {
  position: absolute;
  inset: auto 0 0;
  z-index: 11;
}
.ort-tabs ul {
  border: 0;
}
/* aktiver Tab in der Farbe des Inhalts, geht ohne Kante in ihn über */
.ort-tabs li.is-active a {
  background: var(--bulma-scheme-main);
  border-color: transparent;
  color: var(--bulma-text-strong);
}
/* auf dem Foto: weiße Schrift auf leicht dunklem Grund, damit sie überall lesbar ist */
.ort-tabs li:not(.is-active) a {
  background: rgb(0 0 0 / 0.4);
  border-color: transparent;
  color: #fff;
}
.ort-tabs li:not(.is-active) a:hover {
  background: rgb(0 0 0 / 0.6);
}

@media screen and (min-width: 1024px) {
  /* rechte Kante = Kante der fixierten Bild-Spalte (42 %, CompetitionsHero) */
  .ort-tabs {
    position: fixed;
    inset: var(--ort-tabs-oben) auto auto 0;
    width: 42%;
    justify-content: flex-end;
    pointer-events: none;
  }
  .ort-tabs ul {
    flex: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    pointer-events: auto;
  }
  .ort-tabs li a {
    justify-content: flex-start;
    border-radius: var(--bulma-radius) 0 0 var(--bulma-radius);
  }
}
</style>
