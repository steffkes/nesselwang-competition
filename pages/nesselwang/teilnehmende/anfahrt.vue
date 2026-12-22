<script setup>
definePageMeta({
  layout: "nesselwang",
});

useSeoMeta({
  title: "Anfahrt",
  description: "Wie ihr überhaupt hinkommt",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Wie du zu uns kommst">Wie, wo & was</PageIntro>

      <div class="content">
        <h3>Freitag</h3>

        <p>
          <strong>Abends</strong>: Pasta-Party & Startnummern<br />
          <a href="https://maps.app.goo.gl/7hoJtU971vW1Dr3v5">
            Gerätehaus Freiwillige Feuerwehr Nesselwang<br />
            An der Riese 27, 87484 Nesselwang
          </a>
        </p>

        <h3>Samstag</h3>

        <div class="columns">
          <div class="column is-narrow">
            <p>
              <strong>Morgens</strong>: Parken für den Wettkampf<br />
              <a href="https://maps.app.goo.gl/JRcaDuA2LbCFgN3e6">
                Parkplatz Firma Endress+Hauser<br />
                Obere Wank 1, 87484 Nesselwang
              </a>
            </p>
          </div>
          <div class="column">
            <div class="notification is-warning px-4 py-3">
              <p>
                <strong>Bitte nicht an der Alpspitzbahn parken.</strong>
                Die Plätze dort sind für zahlende Gäste, dafür fahrt ihr am
                Samstag kostenlos mit der Bahn.
              </p>
            </div>
          </div>
        </div>

        <p>
          <strong>Abends</strong>: Grill-Party<br />
          <a href="https://maps.app.goo.gl/7hoJtU971vW1Dr3v5">
            Gerätehaus Freiwillige Feuerwehr Nesselwang<br />
            An der Riese 27, 87484 Nesselwang
          </a>
        </p>
      </div>

      <figure class="image">
        <img
          src="/nesselwang/images/lageplan.svg"
          alt="Lageplan: Feuerwehr, Start am Explorer Hotel und Parkplatz Obere Wank mit Fußweg zum Start"
        />
      </figure>
      <p>
        <a
          href="https://www.openstreetmap.org/directions?engine=graphhopper_foot&route=47.617065%2C10.510209%3B47.617576%2C10.501962#map=17/47.616868/10.504802"
          >Komplette Route bei OpenStreetMap anschauen</a
        >
      </p>
    </div>
  </section>
</template>

<style scoped></style>
