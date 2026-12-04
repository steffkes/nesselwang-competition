<script setup>
definePageMeta({
  layout: "immenstadt",
});

useSeoMeta({
  title: "Wettkampf-Strecke",
  description: "Damit auch alle das Ziel finden",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <h1 class="title">Die Strecke im Überblick</h1>

      <div class="notification is-info is-light">
        <p>
          Der genaue Streckenverlauf und das Höhenprofil folgen. Hier schon mal
          ein paar Eindrücke aus dem Gelände.
        </p>
      </div>
    </div>
  </section>

  <ImageSection url="/immenstadt/images/strecke/tobel.jpg" :position="{ y: 60 }">
    <p class="title is-4">Durch den Tobel</p>
    <p class="subtitle is-6">Wald, Wurzeln & Wasserfälle</p>
    <p>
      Unten im Tal geht es schattig los: schmale Pfade, Stufen und Holzgeländer,
      immer am rauschenden Bach entlang.
    </p>
  </ImageSection>

  <ImageSection url="/immenstadt/images/strecke/alpweg.jpg" :position="{ y: 70 }">
    <p class="title is-4">Raus aus dem Wald</p>
    <p class="subtitle is-6">Über Almwege nach oben</p>
    <p>
      Weiter oben öffnet sich das Gelände – breite Wege, Almwiesen und die
      ersten Blicke ins Tal.
    </p>
  </ImageSection>

  <ImageSection
    url="/immenstadt/images/strecke/panorama.jpg"
    :position="{ y: 60 }"
  >
    <p class="title is-4">Mit Aussicht</p>
    <p class="subtitle is-6">Richtung Mittag</p>
    <p>
      Auf den letzten Metern gibt es zur Belohnung das Panorama über das
      Illertal.
    </p>

    <p class="mt-4">
      Du kannst dir auch
      <NuxtLink href="/immenstadt/wettkampf/impressionen"
        >weitere Impressionen der Strecke</NuxtLink
      >
      anschauen.
    </p>
  </ImageSection>
</template>

<style scoped></style>
