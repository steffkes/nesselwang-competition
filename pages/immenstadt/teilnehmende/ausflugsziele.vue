<script setup>
definePageMeta({
  layout: "immenstadt",
});

useSeoMeta({
  title: "Ausflugsziele",
  description: "Was es außenrum für dich/euch noch so gibt",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <h1 class="title">Was du/die Familie unternehmen kannst</h1>
      <p class="subtitle">
        Ein paar Ideen, was es in/um Immenstadt noch so alles gibt
      </p>
    </div>
  </section>

  <ImageSection
    url="/immenstadt/images/ausflugsziele/mittagbahn.jpg"
    :position="{ y: 40 }"
  >
    <p class="title is-4">
      <a href="https://www.mittagbahn.de">Mittagbahn</a>
    </p>
    <p class="subtitle is-6">Immenstadt</p>

    <p>
      Ganz entspannt mit dem Sessellift nach oben: Die Mittagbahn bringt euch
      von Immenstadt aus auf den Mittag – ideal für alle, die den Berg lieber
      ohne Atemschutzgerät erleben wollen.
    </p>
  </ImageSection>

  <ImageSection
    url="/immenstadt/images/ausflugsziele/mittag-gipfel.jpg"
    :position="{ y: 50 }"
  >
    <p class="title is-4">Panorama am Mittag</p>
    <p class="subtitle is-6">Immenstadt (oben am Berg)</p>

    <p>
      Oben angekommen wartet der Rundumblick über das Illertal, den Grünten und
      die Allgäuer Alpen – und der passende Bilderrahmen fürs Erinnerungsfoto
      steht auch schon bereit.
    </p>
  </ImageSection>

  <ImageSection
    url="/immenstadt/images/ausflugsziele/wasserfall.jpg"
    :position="{ y: 60 }"
  >
    <p class="title is-4">Wasserfälle im Tobel</p>
    <p class="subtitle is-6">Immenstadt (auf dem Weg nach oben)</p>

    <p>
      Wer den Weg zu Fuß nimmt, kommt an rauschenden Wasserfällen und kühlen
      Gumpen vorbei – perfekt für eine Pause im Schatten, an heißen Tagen auch
      für die Füße.
    </p>
  </ImageSection>
</template>

<style scoped></style>
